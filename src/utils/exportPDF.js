/**
 * exportPDF.js
 * ────────────
 * Exports the live resume preview DOM node to a PDF file.
 *
 * Uses html2canvas to rasterise the preview, then jsPDF to
 * embed it into an A4 document. Preserves exact layout and
 * typography. Clickable links are preserved in the canvas render.
 *
 * Usage:
 *   await exportToPDF('resume-preview-sheet', 'John_Doe')
 */

export async function exportToPDF(elementId, candidateName = 'Resume') {
  const { default: html2canvas } = await import('html2canvas')
  const { jsPDF }                = await import('jspdf')

  const element = document.getElementById(elementId)
  if (!element) {
    console.error(`[exportPDF] Element #${elementId} not found.`)
    return
  }

  try {
    // ── 1. Capture the DOM node at 2× scale for crisp output ──────────────
    const canvas = await html2canvas(element, {
      scale:           2,
      useCORS:         true,
      backgroundColor: '#ffffff',
      logging:         false,
      // Scroll the element into view before capture
      scrollX: 0,
      scrollY: -window.scrollY,
      windowWidth:  element.scrollWidth,
      windowHeight: element.scrollHeight,
    })

    // ── 2. Build the PDF ───────────────────────────────────────────────────
    const pdf     = new jsPDF('portrait', 'mm', 'a4')
    const pageW   = pdf.internal.pageSize.getWidth()   // 210mm
    const pageH   = pdf.internal.pageSize.getHeight()  // 297mm

    const imgData = canvas.toDataURL('image/png')
    const imgW    = pageW
    const imgH    = (canvas.height * pageW) / canvas.width

    // If content fits on one page, just add it.
    // If it overflows, we tile across multiple pages.
    if (imgH <= pageH) {
      pdf.addImage(imgData, 'PNG', 0, 0, imgW, imgH)
    } else {
      let yOffset   = 0
      let remaining = imgH

      while (remaining > 0) {
        pdf.addImage(imgData, 'PNG', 0, -yOffset, imgW, imgH)
        remaining -= pageH
        yOffset   += pageH
        if (remaining > 0) pdf.addPage()
      }
    }

    // ── 3. Save the file ───────────────────────────────────────────────────
    const safeName = candidateName
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .trim()
      .replace(/\s+/g, '_')

    pdf.save(`${safeName}_Resume.pdf`)

  } catch (err) {
    console.error('[exportPDF] Export failed:', err)
    throw err
  }
}