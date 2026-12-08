function sanitizePdfText(str) {
  return String(str ?? "")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

/**
 * Builds a valid single-page PDF 1.4 binary for an invoice and triggers download.
 */
export function downloadInvoicePdf(tx) {
  const lines = [
    { text: "TRIPGATION - FRANCE TOURIST VISA INVOICE", size: 15, bold: true },
    { text: "Cyprus Schengen Short-Stay (Type C) Portal", size: 10, bold: false },
    { text: "------------------------------------------------------------", size: 10, bold: false },
    { text: `Transaction ID:   ${tx.txId}`, size: 11, bold: true },
    { text: `Application ID:   ${tx.applicationId}`, size: 11, bold: false },
    { text: `Applicant Name:   ${tx.applicantName}`, size: 11, bold: false },
    { text: `Stay Duration:    ${tx.durationTier}`, size: 11, bold: false },
    { text: `Payment Method:   ${tx.method}`, size: 11, bold: false },
    { text: `Payment Status:   ${tx.status}`, size: 11, bold: true },
    { text: `Transaction Date: ${tx.date}`, size: 11, bold: false },
    { text: "------------------------------------------------------------", size: 10, bold: false },
    { text: `Official Schengen Fee: EUR ${Number(tx.officialFee ?? 90)}`, size: 11, bold: false },
    { text: `Service & Add-On Fee:  EUR ${Number(tx.serviceFee ?? 0)}`, size: 11, bold: false },
    { text: `Total Paid:            EUR ${Number(tx.amount ?? 0)}`, size: 13, bold: true },
    { text: "------------------------------------------------------------", size: 10, bold: false },
    { text: "Issued by Tripgation Cyprus Visa Desk (france-desk@tripgation.com)", size: 9, bold: false },
  ];

  let y = 760;
  const ops = ["BT"];
  for (const line of lines) {
    const fontRef = line.bold ? "/F2" : "/F1";
    ops.push(`${fontRef} ${line.size} Tf`);
    ops.push(`1 0 0 1 54 ${y} Tm`);
    ops.push(`(${sanitizePdfText(line.text)}) Tj`);
    y -= line.size + 10;
  }
  ops.push("ET");
  const streamContent = ops.join("\n");

  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(streamContent).length;

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${streamBytes} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  ];

  const header = "%PDF-1.4\n";
  let body = "";
  const offsets = [0];
  let currentOffset = encoder.encode(header).length;

  for (const obj of objects) {
    offsets.push(currentOffset);
    body += obj;
    currentOffset += encoder.encode(obj).length;
  }

  const xrefOffset = currentOffset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i += 1) {
    xref += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  const pdfBytes = encoder.encode(header + body + xref + trailer);
  const blob = new Blob([pdfBytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${tx.txId}_invoice.pdf`;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
