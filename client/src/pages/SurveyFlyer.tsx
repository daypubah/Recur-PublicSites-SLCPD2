import { useState } from "react";
import { jsPDF } from "jspdf";
import QRCode from "qrcode";
import { Download, FileText, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

const SURVEY_URL = "https://slcpd2026.com/surveyInternal";

export default function SurveyFlyer() {
  const [generating, setGenerating] = useState(false);

  const generatePDF = async () => {
    setGenerating(true);
    try {
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "letter" });
      const pageWidth = 215.9;
      const pageHeight = 279.4;

      const logoImg = new Image();
      logoImg.crossOrigin = "anonymous";
      logoImg.src = "/logo.png";
      await new Promise<void>((resolve, reject) => {
        logoImg.onload = () => resolve();
        logoImg.onerror = () => reject(new Error("Failed to load logo"));
        setTimeout(() => resolve(), 3000);
      });

      const qrDataUrl = await QRCode.toDataURL(SURVEY_URL, {
        width: 600,
        margin: 0,
        color: { dark: "#131B4D", light: "#FFFFFF" },
        errorCorrectionLevel: "H",
      });

      doc.setFillColor(19, 27, 77);
      doc.rect(0, 0, pageWidth, pageHeight, "F");

      doc.setFillColor(242, 169, 0);
      doc.rect(10, 10, pageWidth - 20, 3, "F");
      doc.rect(10, pageHeight - 13, pageWidth - 20, 3, "F");
      doc.rect(10, 10, 3, pageHeight - 20, "F");
      doc.rect(pageWidth - 13, 10, 3, pageHeight - 20, "F");

      doc.setFillColor(242, 169, 0);
      doc.rect(10, 10, 8, 8, "F");
      doc.rect(pageWidth - 18, 10, 8, 8, "F");
      doc.rect(10, pageHeight - 18, 8, 8, "F");
      doc.rect(pageWidth - 18, pageHeight - 18, 8, 8, "F");

      const logoSize = 38;
      const logoX = (pageWidth - logoSize) / 2;
      try {
        doc.addImage(logoImg, "PNG", logoX, 22, logoSize, logoSize);
      } catch {}

      let y = 66;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(242, 169, 0);
      doc.text("SALT LAKE CITY POLICE DEPARTMENT", pageWidth / 2, y, { align: "center" });
      y += 10;

      doc.setFillColor(242, 169, 0);
      doc.rect(pageWidth / 2 - 30, y, 60, 0.8, "F");
      y += 10;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(26);
      doc.setTextColor(255, 255, 255);
      doc.text("WE NEED TO", pageWidth / 2, y, { align: "center" });
      y += 11;
      doc.text("HEAR FROM YOU", pageWidth / 2, y, { align: "center" });
      y += 14;

      doc.setFontSize(14);
      doc.setTextColor(242, 169, 0);
      doc.text("EMPLOYEE STRATEGIC SURVEY 2026", pageWidth / 2, y, { align: "center" });
      y += 12;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.setTextColor(200, 210, 230);
      const introLines = [
        "You are on the front lines every day. Your insights,",
        "experience, and honest feedback are essential to building",
        "SLCPD's strategic plan. This is YOUR chance to shape",
        "the future of our department from the inside out.",
      ];
      introLines.forEach((line) => {
        doc.text(line, pageWidth / 2, y, { align: "center" });
        y += 6;
      });
      y += 5;

      doc.setFillColor(255, 255, 255);
      const qrBoxSize = 58;
      const qrPadding = 6;
      const qrBoxX = (pageWidth - qrBoxSize - qrPadding * 2) / 2;
      doc.roundedRect(qrBoxX, y, qrBoxSize + qrPadding * 2, qrBoxSize + qrPadding * 2, 4, 4, "F");
      doc.addImage(qrDataUrl, "PNG", qrBoxX + qrPadding, y + qrPadding, qrBoxSize, qrBoxSize);
      y += qrBoxSize + qrPadding * 2 + 8;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(242, 169, 0);
      doc.text("SCAN WITH YOUR PHONE", pageWidth / 2, y, { align: "center" });
      y += 7;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(180, 190, 210);
      doc.text("or visit: slcpd2026.com/surveyInternal", pageWidth / 2, y, { align: "center" });
      y += 12;

      doc.setFillColor(242, 169, 0);
      doc.rect(pageWidth / 2 - 30, y, 60, 0.5, "F");
      y += 8;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(255, 255, 255);
      doc.text("WHY YOUR VOICE MATTERS", pageWidth / 2, y, { align: "center" });
      y += 9;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(200, 210, 230);
      const reasons = [
        "\u2605  Leadership is listening \u2014 your answers drive real change",
        "\u2605  Identify what's working and what needs to improve",
        "\u2605  Shape training, resources, and department priorities",
        "\u2605  Takes less than 5 minutes on your phone",
        "\u2605  100% anonymous \u2014 speak freely, no names attached",
      ];
      reasons.forEach((r) => {
        doc.text(r, pageWidth / 2, y, { align: "center" });
        y += 7;
      });
      y += 4;

      doc.setFillColor(34, 130, 201);
      doc.roundedRect(25, y, pageWidth - 50, 24, 3, 3, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(255, 255, 255);
      doc.text('"Protecting Utah\'s Capital City by', pageWidth / 2, y + 9, { align: "center" });
      doc.text('Serving with Strength and Purpose"', pageWidth / 2, y + 17, { align: "center" });

      doc.save("SLCPD_Employee_Survey_Flyer.pdf");
    } catch (err) {
      console.error("PDF generation error:", err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slc-navy via-[#1a2557] to-slc-navy flex items-center justify-center p-6">
      <div className="max-w-lg w-full">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 text-center">
          <img src="/logo.png" alt="SLCPD Badge" className="h-24 w-auto mx-auto mb-6" />
          <h1 className="text-3xl font-serif font-bold text-white mb-2">Employee Survey Flyer</h1>
          <p className="text-blue-200 mb-6 text-sm leading-relaxed">
            Download a printable PDF flyer with a QR code linking to the Employee Strategic Survey.
            Post it in roll call rooms, break rooms, locker areas, and common spaces across every station.
          </p>

          <div className="bg-white/5 rounded-xl p-6 mb-6 border border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-slc-gold" />
              <div className="text-left">
                <p className="text-white font-semibold text-sm">SLCPD Employee Survey Flyer</p>
                <p className="text-blue-300 text-xs">Letter size (8.5" x 11") &bull; Full color</p>
              </div>
            </div>
            <ul className="text-left text-blue-200 text-xs space-y-1.5 mb-4">
              <li className="flex items-center gap-2"><span className="text-slc-gold">&#9733;</span> SLCPD badge and branding</li>
              <li className="flex items-center gap-2"><span className="text-slc-gold">&#9733;</span> QR code to slcpd2026.com/surveyInternal</li>
              <li className="flex items-center gap-2"><span className="text-slc-gold">&#9733;</span> Motivational messaging for employees</li>
              <li className="flex items-center gap-2"><span className="text-slc-gold">&#9733;</span> Department mission statement</li>
            </ul>
          </div>

          <Button
            onClick={generatePDF}
            disabled={generating}
            className="w-full bg-slc-gold hover:bg-yellow-500 text-slc-navy font-bold py-6 text-lg rounded-xl transition-all duration-200"
            data-testid="button-download-flyer"
          >
            {generating ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin rounded-full h-5 w-5 border-2 border-slc-navy border-t-transparent" />
                Generating...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Download className="w-5 h-5" />
                Download Flyer PDF
              </span>
            )}
          </Button>

          <div className="mt-4 flex items-center gap-2 justify-center text-blue-300 text-xs">
            <Printer className="w-4 h-4" />
            <span>Best printed in color on standard letter paper</span>
          </div>
        </div>
      </div>
    </div>
  );
}
