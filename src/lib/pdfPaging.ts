// Page breaks for a downloaded PDF whose print page opts in with `data-pdf-rows` on its main table.
//
// DownloadPdfButton draws the print page as one tall picture and cuts it into A4 pages. For most documents a fixed
// cut is fine, but a long table gets a row sliced through. A page that marks its table `data-pdf-rows` asks for
// better: pages end between rows (or between the blocks that follow the table, such as totals and sign-off), every
// later page starts with the table's header row, and pages keep a margin. Pages without the mark are untouched.

export type PageSlice = { start: number; end: number; header: boolean };

export type PagingHints = { breaks: number[]; header: { top: number; bottom: number } | null };

/**
 * Where a page may end, in canvas pixels, plus the table header's position. Null when the page did not opt in.
 * `scale` is canvas pixels per CSS pixel.
 */
export function collectPagingHints(doc: Document, scale: number): PagingHints | null {
  const table = doc.querySelector("[data-pdf-rows]");
  if (!table) return null;
  const view = doc.defaultView;
  const scrollY = view ? view.scrollY : 0;
  const bottoms: number[] = [];
  const add = (el: Element) => bottoms.push(Math.round((el.getBoundingClientRect().bottom + scrollY) * scale));
  table.querySelectorAll("tr").forEach((tr) => {
    if (!tr.closest("thead")) add(tr);
  });
  // blocks after the table (totals line, sign-off, footer): a page may end before or after them, never inside
  let sib = table.nextElementSibling;
  while (sib) {
    add(sib);
    sib = sib.nextElementSibling;
  }
  const head = table.querySelector("thead");
  let header: PagingHints["header"] = null;
  if (head) {
    const r = head.getBoundingClientRect();
    header = { top: Math.round((r.top + scrollY) * scale), bottom: Math.round((r.bottom + scrollY) * scale) };
  }
  return { breaks: [...new Set(bottoms)].filter((b) => b > 0).sort((a, b) => a - b), header };
}

/**
 * Cuts `totalHeight` canvas pixels into pages. Every page ends at the last break that still fits (and fills at
 * least `minFill` of the page); with no suitable break it is cut at the page height, so it always advances.
 * Pages after the first lose `margin` at the top and (when `headerHeight` > 0) room for the repeated header.
 */
export function planPages(args: {
  totalHeight: number;
  pageHeight: number;
  margin: number;
  headerHeight: number;
  breaks: number[];
  minFill?: number;
}): PageSlice[] {
  const { totalHeight, pageHeight, margin, headerHeight, breaks } = args;
  const minFill = args.minFill ?? 0.5;
  const slices: PageSlice[] = [];
  let start = 0;
  let guard = 0;
  while (totalHeight - start >= 2 && guard++ < 1000) {
    const first = slices.length === 0;
    const capacity = first ? pageHeight - margin : pageHeight - 2 * margin - headerHeight;
    if (capacity <= 0) {
      slices.push({ start, end: totalHeight, header: !first && headerHeight > 0 });
      break;
    }
    let end: number;
    if (totalHeight - start <= capacity) {
      end = totalHeight;
    } else {
      const limit = start + capacity;
      const floor = start + capacity * minFill;
      let best = -1;
      for (const b of breaks) {
        if (b > limit) break;
        if (b > floor) best = b;
      }
      end = best > 0 ? best : limit;
    }
    slices.push({ start, end, header: !first && headerHeight > 0 });
    start = end;
  }
  return slices;
}

type PdfLike = {
  addPage: () => unknown;
  addImage: (data: string, format: string, x: number, y: number, w: number, h: number) => unknown;
};

/** Draws the planned pages into `pdf` (a jsPDF document with unit "pt"); mirrors the plain loop's JPEG settings. */
export function addPlannedPages(
  pdf: PdfLike,
  canvas: HTMLCanvasElement,
  slices: PageSlice[],
  opts: { pxToPt: number; margin: number; header: PagingHints["header"] }
): void {
  const { pxToPt, margin, header } = opts;
  const headerHeight = header ? header.bottom - header.top : 0;
  slices.forEach((s, i) => {
    const page = document.createElement("canvas");
    const showHeader = s.header && header !== null;
    const top = i === 0 ? 0 : margin + (showHeader ? headerHeight : 0);
    const h = s.end - s.start;
    page.width = canvas.width;
    page.height = Math.max(1, Math.ceil(top + h));
    const ctx = page.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, page.width, page.height);
      if (showHeader && header) ctx.drawImage(canvas, 0, header.top, canvas.width, headerHeight, 0, margin, canvas.width, headerHeight);
      ctx.drawImage(canvas, 0, s.start, canvas.width, h, 0, top, canvas.width, h);
    }
    if (i > 0) pdf.addPage();
    pdf.addImage(page.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, canvas.width * pxToPt, page.height * pxToPt);
  });
}
