import { useState } from "react";
import { jsPDF } from "jspdf";
import QRCode from "qrcode";
import { Download, FileText, Printer, Users, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const INTERNAL_URL = "https://slcpd2026.com/surveyInternal";
const EXTERNAL_URL = "https://slcpd2026.com/surveyExternal";

async function loadLogo(): Promise<HTMLImageElement> {
  const logoImg = new Image();
  logoImg.crossOrigin = "anonymous";
  logoImg.src = "/logo.png";
  await new Promise<void>((resolve) => {
    logoImg.onload = () => resolve();
    logoImg.onerror = () => resolve();
    setTimeout(() => resolve(), 3000);
  });
  return logoImg;
}

function drawFrame(doc: jsPDF, pageWidth: number, pageHeight: number) {
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  doc.setDrawColor(0, 86, 149);
  doc.setLineWidth(1.5);
  doc.rect(8, 8, pageWidth - 16, pageHeight - 16, "S");

  doc.setDrawColor(242, 169, 0);
  doc.setLineWidth(0.8);
  doc.rect(11, 11, pageWidth - 22, pageHeight - 22, "S");

  doc.setFillColor(0, 86, 149);
  doc.rect(0, 0, pageWidth, 5, "F");
  doc.rect(0, pageHeight - 5, pageWidth, 5, "F");
}

function drawLogo(doc: jsPDF, logoImg: HTMLImageElement, pageWidth: number) {
  const logoSize = 30;
  const logoX = (pageWidth - logoSize) / 2;
  try {
    doc.addImage(logoImg, "PNG", logoX, 16, logoSize, logoSize);
  } catch {}
}

function drawMissionBar(doc: jsPDF, pageWidth: number, y: number) {
  doc.setFillColor(0, 86, 149);
  doc.roundedRect(30, y, pageWidth - 60, 18, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text('"Protecting Utah\'s Capital City by Serving with Strength and Purpose"', pageWidth / 2, y + 11, { align: "center" });
}

async function generateInternalPDF() {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "letter" });
  const pageWidth = 215.9;
  const pageHeight = 279.4;

  const logoImg = await loadLogo();
  const qrDataUrl = await QRCode.toDataURL(INTERNAL_URL, {
    width: 600, margin: 0, color: { dark: "#005695", light: "#FFFFFF" }, errorCorrectionLevel: "H",
  });

  drawFrame(doc, pageWidth, pageHeight);
  drawLogo(doc, logoImg, pageWidth);

  let y = 50;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(0, 156, 209);
  doc.text("SALT LAKE CITY POLICE DEPARTMENT", pageWidth / 2, y, { align: "center" });
  y += 6;

  doc.setFillColor(242, 169, 0);
  doc.rect(pageWidth / 2 - 20, y, 40, 1, "F");
  y += 9;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.setTextColor(0, 86, 149);
  doc.text("WE NEED TO", pageWidth / 2, y, { align: "center" });
  y += 10;
  doc.text("HEAR FROM YOU", pageWidth / 2, y, { align: "center" });
  y += 12;

  doc.setFillColor(242, 169, 0);
  doc.roundedRect(pageWidth / 2 - 55, y, 110, 9, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(0, 86, 149);
  doc.text("EMPLOYEE STRATEGIC SURVEY 2026", pageWidth / 2, y + 6.5, { align: "center" });
  y += 14;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(60, 60, 80);
  const introLines = [
    "You are on the front lines every day. Your insights, experience,",
    "and honest feedback are essential to building SLCPD's strategic",
    "plan. This is YOUR chance to shape our department's future.",
  ];
  introLines.forEach((line) => {
    doc.text(line, pageWidth / 2, y, { align: "center" });
    y += 5;
  });
  y += 4;

  const qrBoxSize = 45;
  const qrBorderPad = 3;
  const qrTotalSize = qrBoxSize + qrBorderPad * 2;
  const qrBoxX = (pageWidth - qrTotalSize) / 2;
  doc.setDrawColor(0, 86, 149);
  doc.setLineWidth(1);
  doc.roundedRect(qrBoxX, y, qrTotalSize, qrTotalSize, 3, 3, "S");
  doc.addImage(qrDataUrl, "PNG", qrBoxX + qrBorderPad, y + qrBorderPad, qrBoxSize, qrBoxSize);
  y += qrTotalSize + 6;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(0, 86, 149);
  doc.text("SCAN WITH YOUR PHONE", pageWidth / 2, y, { align: "center" });
  y += 5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(100, 100, 120);
  doc.text("or visit: slcpd2026.com/surveyInternal", pageWidth / 2, y, { align: "center" });
  y += 10;

  doc.setFillColor(242, 169, 0);
  doc.rect(pageWidth / 2 - 20, y, 40, 0.6, "F");
  y += 8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(0, 86, 149);
  doc.text("WHY YOUR VOICE MATTERS", pageWidth / 2, y, { align: "center" });
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(50, 50, 70);
  const reasons = [
    "Leadership is listening \u2014 your answers drive real change",
    "Identify what\u2019s working and what needs to improve",
    "Shape training, resources, and department priorities",
    "Takes less than 5 minutes on your phone",
    "100% anonymous \u2014 speak freely, no names attached",
  ];
  const bulletX = 40;
  reasons.forEach((r) => {
    doc.setFillColor(0, 156, 209);
    doc.circle(bulletX, y - 1, 1.2, "F");
    doc.text(r, bulletX + 5, y, { align: "left" });
    y += 6;
  });
  y += 5;

  drawMissionBar(doc, pageWidth, y);

  doc.save("SLCPD_Employee_Survey_Flyer.pdf");
}

async function generateExternalPDF() {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "letter" });
  const pageWidth = 215.9;
  const pageHeight = 279.4;

  const logoImg = await loadLogo();
  const qrDataUrl = await QRCode.toDataURL(EXTERNAL_URL, {
    width: 600, margin: 0, color: { dark: "#005695", light: "#FFFFFF" }, errorCorrectionLevel: "H",
  });

  drawFrame(doc, pageWidth, pageHeight);
  drawLogo(doc, logoImg, pageWidth);

  let y = 50;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(0, 156, 209);
  doc.text("SALT LAKE CITY POLICE DEPARTMENT", pageWidth / 2, y, { align: "center" });
  y += 6;

  doc.setFillColor(242, 169, 0);
  doc.rect(pageWidth / 2 - 20, y, 40, 1, "F");
  y += 9;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.setTextColor(0, 86, 149);
  doc.text("YOUR VOICE", pageWidth / 2, y, { align: "center" });
  y += 10;
  doc.text("MATTERS", pageWidth / 2, y, { align: "center" });
  y += 12;

  doc.setFillColor(242, 169, 0);
  doc.roundedRect(pageWidth / 2 - 45, y, 90, 9, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(0, 86, 149);
  doc.text("EXTERNAL SURVEY 2026", pageWidth / 2, y + 6.5, { align: "center" });
  y += 14;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(60, 60, 80);
  const introLines = [
    "Whether you're a resident, business owner, justice partner, or",
    "community organization — we want to hear from you. This survey",
    "tailors questions to your perspective. Your feedback directly",
    "shapes our department's 2026 strategic plan.",
  ];
  introLines.forEach((line) => {
    doc.text(line, pageWidth / 2, y, { align: "center" });
    y += 5;
  });
  y += 4;

  const qrBoxSize = 45;
  const qrBorderPad = 3;
  const qrTotalSize = qrBoxSize + qrBorderPad * 2;
  const qrBoxX = (pageWidth - qrTotalSize) / 2;
  doc.setDrawColor(0, 86, 149);
  doc.setLineWidth(1);
  doc.roundedRect(qrBoxX, y, qrTotalSize, qrTotalSize, 3, 3, "S");
  doc.addImage(qrDataUrl, "PNG", qrBoxX + qrBorderPad, y + qrBorderPad, qrBoxSize, qrBoxSize);
  y += qrTotalSize + 6;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(0, 86, 149);
  doc.text("SCAN TO TAKE THE SURVEY", pageWidth / 2, y, { align: "center" });
  y += 5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(100, 100, 120);
  doc.text("or visit: slcpd2026.com/surveyExternal", pageWidth / 2, y, { align: "center" });
  y += 10;

  doc.setFillColor(242, 169, 0);
  doc.rect(pageWidth / 2 - 20, y, 40, 0.6, "F");
  y += 8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(0, 86, 149);
  doc.text("WHY YOUR FEEDBACK IS CRITICAL", pageWidth / 2, y, { align: "center" });
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(50, 50, 70);
  const reasons = [
    "Directly shapes SLCPD\u2019s 2026 Strategic Plan",
    "Identifies your neighborhood\u2019s safety priorities",
    "Strengthens police-community partnerships",
    "Takes less than 5 minutes to complete",
    "100% anonymous \u2014 your honesty matters",
  ];
  const bulletX = 45;
  reasons.forEach((r) => {
    doc.setFillColor(0, 156, 209);
    doc.circle(bulletX, y - 1, 1.2, "F");
    doc.text(r, bulletX + 5, y, { align: "left" });
    y += 6;
  });
  y += 5;

  drawMissionBar(doc, pageWidth, y);

  doc.save("SLCPD_External_Survey_Flyer.pdf");
}

export default function SurveyFlyer() {
  const [generatingInternal, setGeneratingInternal] = useState(false);
  const [generatingExternal, setGeneratingExternal] = useState(false);

  const handleInternal = async () => {
    setGeneratingInternal(true);
    try { await generateInternalPDF(); } catch (err) { console.error(err); }
    finally { setGeneratingInternal(false); }
  };

  const handleExternal = async () => {
    setGeneratingExternal(true);
    try { await generateExternalPDF(); } catch (err) { console.error(err); }
    finally { setGeneratingExternal(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slc-navy via-[#1a2557] to-slc-navy flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <img src="/logo.png" alt="SLCPD Badge" className="h-20 w-auto mx-auto mb-4" />
          <h1 className="text-3xl font-serif font-bold text-white mb-2">Survey Flyers</h1>
          <p className="text-blue-200 text-sm">Download printable PDF flyers with QR codes for our surveys.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 text-center">
            <div className="w-12 h-12 bg-slc-blue/30 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-6 h-6 text-blue-300" />
            </div>
            <h2 className="text-xl font-bold text-white mb-1">Employee Survey</h2>
            <p className="text-blue-300 text-xs mb-4">For internal use — stations, roll call rooms, break rooms</p>

            <div className="bg-white/5 rounded-xl p-4 mb-4 border border-white/10 text-left">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-slc-gold" />
                <div>
                  <p className="text-white font-semibold text-xs">SLCPD Employee Survey Flyer</p>
                  <p className="text-blue-300 text-[10px]">8.5" x 11" &bull; Ink-friendly white design</p>
                </div>
              </div>
              <ul className="text-blue-200 text-[10px] space-y-1">
                <li className="flex items-center gap-1.5"><span className="text-slc-gold">&#9733;</span> QR code to surveyInternal</li>
                <li className="flex items-center gap-1.5"><span className="text-slc-gold">&#9733;</span> Motivational employee messaging</li>
                <li className="flex items-center gap-1.5"><span className="text-slc-gold">&#9733;</span> SLCPD badge and branding</li>
              </ul>
            </div>

            <Button
              onClick={handleInternal}
              disabled={generatingInternal}
              className="w-full bg-slc-gold hover:bg-yellow-500 text-slc-navy font-bold py-5 text-sm rounded-xl"
              data-testid="button-download-internal-flyer"
            >
              {generatingInternal ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-slc-navy border-t-transparent" />
                  Generating...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download Employee Flyer
                </span>
              )}
            </Button>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 text-center">
            <div className="w-12 h-12 bg-slc-gold/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-slc-gold" />
            </div>
            <h2 className="text-xl font-bold text-white mb-1">External Survey</h2>
            <p className="text-blue-300 text-xs mb-4">For community, business, justice partners, and organizations</p>

            <div className="bg-white/5 rounded-xl p-4 mb-4 border border-white/10 text-left">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-slc-gold" />
                <div>
                  <p className="text-white font-semibold text-xs">SLCPD External Survey Flyer</p>
                  <p className="text-blue-300 text-[10px]">8.5" x 11" &bull; Ink-friendly white design</p>
                </div>
              </div>
              <ul className="text-blue-200 text-[10px] space-y-1">
                <li className="flex items-center gap-1.5"><span className="text-slc-gold">&#9733;</span> QR code to surveyExternal</li>
                <li className="flex items-center gap-1.5"><span className="text-slc-gold">&#9733;</span> Tailored for all external audiences</li>
                <li className="flex items-center gap-1.5"><span className="text-slc-gold">&#9733;</span> SLCPD badge and branding</li>
              </ul>
            </div>

            <Button
              onClick={handleExternal}
              disabled={generatingExternal}
              className="w-full bg-slc-gold hover:bg-yellow-500 text-slc-navy font-bold py-5 text-sm rounded-xl"
              data-testid="button-download-external-flyer"
            >
              {generatingExternal ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-slc-navy border-t-transparent" />
                  Generating...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download External Flyer
                </span>
              )}
            </Button>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 justify-center text-blue-300 text-xs">
          <Printer className="w-4 h-4" />
          <span>Ink-friendly design — prints great in color or black & white</span>
        </div>
      </div>
    </div>
  );
}
