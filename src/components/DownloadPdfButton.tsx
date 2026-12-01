"use client";

import { useState } from "react";
import { ensurePrintFontLoaded, isPrintFontLoaded, switchToSystemFonts } from "@/lib/printFontClient";
import { renderPrintDocument } from "@/lib/pdfRender";
import { addPlannedPages, collectPagingHints, planPages } from "@/lib/pdfPaging";

/**
 * A real one-click PDF download, next to the existing "Print / PDF"
 * link (which only opens the print-styled page for the browser's own
 * print dialog — someone still has to pick "Save as PDF" there
 * themselves). This loads that exact same print page in a hidden
 * iframe (`?autoprint=0` so it doesn't also pop open a real print
 * dialog — see printStyles.ts), rasterizes it with html2canvas, and
 * saves it as an actual .pdf file via jsPDF. Both libraries are
 * dynamically imported so they never load for anyone who doesn't click
 * this button.
 *
 * Deliberately reuses the print page's own DOM/CSS rather than a
 * separate PDF-specific template — there is exactly one place that
 * defines what these documents look like (the print pages from the
 * earlier "Print letterhead redesign" phase), so the PDF can never
 * visually drift out of sync with what Print produces.
 */
export function DownloadPdfButton({ printPath, filename }: { printPath: string; filename: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function download() {
    setError(null);
    setBusy(true);

    const iframe = document.createElement("iframe");
    try {
      const { jsPDF } = await import("jspdf");

      iframe.style.position = "fixed";
      iframe.style.left = "-10000px";
      iframe.style.top = "0";
      iframe.style.width = "794px"; // ~210mm (A4 width) at 96dpi
      iframe.style.height = "1123px"; // ~297mm (A4 height) at 96dpi
      iframe.setAttribute("aria-hidden", "true");
      document.body.appendChild(iframe);

      const separator = printPath.includes("?") ? "&" : "?";
      await new Promise<void>((resolve, reject) => {
        iframe.onload = () => resolve();
        iframe.onerror = () => reject(new Error("Couldn't load the document."));
        iframe.src = `${printPath}${separator}autoprint=0`;
      });

      // Same short settle time the print page itself waits before
      // calling window.print() — lets fonts/layout finish first. A page
      // that ships its own web font (the GST invoice) must have it loaded
      // before it is redrawn, or the text lands in a fallback font.
      await iframe.contentDocument?.fonts?.ready;
      // html2canvas draws on a canvas made in THIS page, which cannot see the iframe's @font-face: load the
      // print font here too, or words run together in the PDF.
      await ensurePrintFontLoaded();
      // If the font still is not usable here, draw the document in plain system fonts instead (consistent
      // between page and PDF) rather than risk words running together.
      if (!isPrintFontLoaded() && iframe.contentDocument) switchToSystemFonts(iframe.contentDocument);
      await new Promise((resolve) => setTimeout(resolve, 400));

      // The browser draws the page itself (same engine as Print View), so text sits where the page puts it;
      // html2canvas is only the fallback — see pdfRender.ts.
      const { canvas } = await renderPrintDocument(iframe);

      const pdf = new jsPDF({ unit: "pt", format: "a4" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const pxToPt = imgWidth / canvas.width;
      // Whole pixels: a canvas height is truncated to an integer, so a
      // fractional page height left a sub-pixel last "page" that became a
      // 0-height canvas, whose empty data URL made jsPDF throw "wrong PNG
      // signature" — every one-page document failed to download.
      const pageHeightPx = Math.floor(pageHeight / pxToPt);

      // A print page that marks its table `data-pdf-rows` gets pages that end between rows, a repeated table header
      // and margins (see pdfPaging.ts); every other document is cut exactly as before.
      const doc = iframe.contentDocument;
      const hints = doc ? collectPagingHints(doc, canvas.width / (doc.body.scrollWidth || canvas.width)) : null;
      const margin = Math.round(22 / pxToPt);
      const plan = hints
        ? planPages({
            totalHeight: canvas.height,
            pageHeight: pageHeightPx,
            margin,
            headerHeight: hints.header ? hints.header.bottom - hints.header.top : 0,
            breaks: hints.breaks,
          })
        : null;

      let sy = 0;
      let pageIndex = 0;
      if (plan && hints) {
        addPlannedPages(pdf, canvas, plan, { pxToPt, margin, header: hints.header });
        sy = canvas.height; // done: skip the plain loop below
      }
      // Ignore a leftover of a pixel or two from rounding.
      while (canvas.height - sy >= 2) {
        const sliceHeightPx = Math.min(pageHeightPx, canvas.height - sy);
        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = canvas.width;
        pageCanvas.height = sliceHeightPx;
        const ctx = pageCanvas.getContext("2d");
        ctx?.drawImage(canvas, 0, sy, canvas.width, sliceHeightPx, 0, 0, canvas.width, sliceHeightPx);

        if (pageIndex > 0) pdf.addPage();
        // JPEG: jsPDF stores PNG data uncompressed, which made even a one-page
        // document ~10 MB — too heavy to email or send on WhatsApp.
        pdf.addImage(pageCanvas.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, imgWidth, sliceHeightPx * pxToPt);

        sy += sliceHeightPx;
        pageIndex++;
      }

      pdf.save(filename);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate the PDF.");
    } finally {
      document.body.removeChild(iframe);
      setBusy(false);
    }
  }

  return (
    <div className="inline-flex flex-col items-end">
      <button
        type="button"
        onClick={download}
        disabled={busy}
        className="rounded-md border border-line-strong bg-bg px-3 py-2 text-xs text-ink hover:bg-surface-2 transition whitespace-nowrap disabled:opacity-60"
      >
        {busy ? "Preparing…" : "Download PDF"}
      </button>
      {error && <p className="mt-1 text-xs text-bad">{error}</p>}
    </div>
  );
}
