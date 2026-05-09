export async function downloadAsPDF(element, filename = "resume") {
  if (!element) {
    throw new Error("Resume not ready. Please wait and try again.");
  }

  const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);
  const linkRects = collectLinkRects(element);

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
    logging: false,
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const imgH = (canvas.height * pageW) / canvas.width;

  if (imgH <= pageH) {
    pdf.addImage(imgData, "PNG", 0, 0, pageW, imgH);
  } else {
    let yPos = 0;
    while (yPos < imgH) {
      pdf.addImage(imgData, "PNG", 0, -yPos, pageW, imgH);
      yPos += pageH;
      if (yPos < imgH) pdf.addPage();
    }
  }

  addPdfLinks(pdf, linkRects, {
    sourceWidth: element.scrollWidth,
    pageWidth: pageW,
    pageHeight: pageH,
  });

  pdf.save(`${sanitizeFilename(filename)}.pdf`);
}

function collectLinkRects(element) {
  const rootRect = element.getBoundingClientRect();

  return Array.from(element.querySelectorAll("a[href]"))
    .map(link => {
      const rect = link.getBoundingClientRect();
      const href = link.getAttribute("data-link-url") || link.getAttribute("href");

      if (!href || rect.width <= 0 || rect.height <= 0) return null;

      return {
        href,
        left: rect.left - rootRect.left + element.scrollLeft,
        top: rect.top - rootRect.top + element.scrollTop,
        width: rect.width,
        height: rect.height,
      };
    })
    .filter(Boolean);
}

function addPdfLinks(pdf, links, { sourceWidth, pageWidth, pageHeight }) {
  if (!links.length || !sourceWidth) return;

  const scale = pageWidth / sourceWidth;

  links.forEach(link => {
    const x = link.left * scale;
    const y = link.top * scale;
    const width = Math.max(link.width * scale, 2);
    const height = Math.max(link.height * scale, 2);
    const pageIndex = Math.floor(y / pageHeight);
    const localY = y - pageIndex * pageHeight;

    if (pageIndex >= pdf.getNumberOfPages()) return;

    pdf.setPage(pageIndex + 1);
    pdf.link(x, localY, width, height, { url: link.href });
  });
}

function sanitizeFilename(value) {
  return String(value || "resume")
    .trim()
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "-")
    .replace(/\s+/g, "-")
    .slice(0, 80) || "resume";
}
