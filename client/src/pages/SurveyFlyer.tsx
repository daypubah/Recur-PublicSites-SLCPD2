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

function drawBorder(doc: jsPDF, pageWidth: number, pageHeight: number) {
  doc.setFillColor(19, 27, 77);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  doc.setFillColor(242, 169, 0);
  doc.rect(10, 10, pageWidth - 20, 3, "F");
  doc.rect(10, pageHeight - 13, pageWidth - 20, 3, "F");
  doc.rect(10, 10, 3, pageHeight - 20, "F");
  doc.rect(pageWidth - 13, 10, 3, pageHeight - 20, "F");

  doc.rect(10, 10, 8, 8, "F");
  doc.rect(pageWidth - 18, 10, 8, 8, "F");
  doc.rect(10, pageHeight - 18, 8, 8, "F");
  doc.rect(pageWidth - 18, pageHeight - 18, 8, 8, "F");
}

function drawLogo(doc: jsPDF, logoImg: HTMLImageElement, pageWidth: number) {
  const logoSize = 32;
  const logoX = (pageWidth - logoSize) / 2;
  try {
    doc.addImage(logoImg, "PNG", logoX, 20, logoSize, logoSize);
  } catch {}
}

function drawMissionBar(doc: jsPDF, pageWidth: number, y: number) {
  doc.setFillColor(34, 130, 201);
  doc.roundedRect(25, y, pageWidth - 50, 20, 3, 3, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text('"Protecting Utah\'s Capital City by', pageWidth / 2, y + 8, { align: "center" });
  doc.text('Serving with Strength and Purpose"', pageWidth / 2, y + 15, { align: "center" });
}

async function generateInternalPDF() {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "letter" });
  const pageWidth = 215.9;
  const pageHeight = 279.4;

  const logoImg = await loadLogo();
  const qrDataUrl = await QRCode.toDataURL(INTERNAL_URL, {
    width: 600, margin: 0, color: { dark: "#131B4D", light: "#FFFFFF" }, errorCorrectionLevel: "H",
  });

  drawBorder(doc, pageWidth, pageHeight);
  drawLogo(doc, logoImg, pageWidth);

  let y = 56;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(242, 169, 0);
  doc.text("SALT LAKE CITY POLICE DEPARTMENT", pageWidth / 2, y, { align: "center" });
  y += 8;

  doc.setFillColor(242, 169, 0);
  doc.rect(pageWidth / 2 - 25, y, 50, 0.7, "F");
  y += 8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(255, 255, 255);
  doc.text("WE NEED TO", pageWidth / 2, y, { align: "center" });
  y += 10;
  doc.text("HEAR FROM YOU", pageWidth / 2, y, { align: "center" });
  y += 12;

  doc.setFontSize(13);
  doc.setTextColor(242, 169, 0);
  doc.text("EMPLOYEE STRATEGIC SURVEY 2026", pageWidth / 2, y, { align: "center" });
  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(200, 210, 230);
  const introLines = [
    "You are on the front lines every day. Your insights, experience,",
    "and honest feedback are essential to building SLCPD's strategic",
    "plan. This is YOUR chance to shape our department's future.",
  ];
  introLines.forEach((line) => {
    doc.text(line, pageWidth / 2, y, { align: "center" });
    y += 5.5;
  });
  y += 4;

  doc.setFillColor(255, 255, 255);
  const qrBoxSize = 52;
  const qrPadding = 5;
  const qrBoxX = (pageWidth - qrBoxSize - qrPadding * 2) / 2;
  doc.roundedRect(qrBoxX, y, qrBoxSize + qrPadding * 2, qrBoxSize + qrPadding * 2, 4, 4, "F");
  doc.addImage(qrDataUrl, "PNG", qrBoxX + qrPadding, y + qrPadding, qrBoxSize, qrBoxSize);
  y += qrBoxSize + qrPadding * 2 + 7;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(242, 169, 0);
  doc.text("SCAN WITH YOUR PHONE", pageWidth / 2, y, { align: "center" });
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(180, 190, 210);
  doc.text("or visit: slcpd2026.com/surveyInternal", pageWidth / 2, y, { align: "center" });
  y += 10;

  doc.setFillColor(242, 169, 0);
  doc.rect(pageWidth / 2 - 25, y, 50, 0.5, "F");
  y += 7;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text("WHY YOUR VOICE MATTERS", pageWidth / 2, y, { align: "center" });
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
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
    y += 6;
  });
  y += 4;

  drawMissionBar(doc, pageWidth, y);

  doc.save("SLCPD_Employee_Survey_Flyer.pdf");
}

async function generateExternalPDF() {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "letter" });
  const pageWidth = 215.9;
  const pageHeight = 279.4;

  const logoImg = await loadLogo();
  const qrDataUrl = await QRCode.toDataURL(EXTERNAL_URL, {
    width: 600, margin: 0, color: { dark: "#131B4D", light: "#FFFFFF" }, errorCorrectionLevel: "H",
  });

  drawBorder(doc, pageWidth, pageHeight);
  drawLogo(doc, logoImg, pageWidth);

  let y = 56;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(242, 169, 0);
  doc.text("SALT LAKE CITY POLICE DEPARTMENT", pageWidth / 2, y, { align: "center" });
  y += 8;

  doc.setFillColor(242, 169, 0);
  doc.rect(pageWidth / 2 - 25, y, 50, 0.7, "F");
  y += 8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(255, 255, 255);
  doc.text("YOUR VOICE", pageWidth / 2, y, { align: "center" });
  y += 10;
  doc.text("MATTERS", pageWidth / 2, y, { align: "center" });
  y += 12;

  doc.setFontSize(13);
  doc.setTextColor(242, 169, 0);
  doc.text("COMMUNITY SURVEY 2026", pageWidth / 2, y, { align: "center" });
  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(200, 210, 230);
  const introLines = [
    "Help us build a safer Salt Lake City! This brief survey lets",
    "you share what matters most about public safety in your",
    "neighborhood. Your feedback directly shapes our strategy.",
  ];
  introLines.forEach((line) => {
    doc.text(line, pageWidth / 2, y, { align: "center" });
    y += 5.5;
  });
  y += 4;

  doc.setFillColor(255, 255, 255);
  const qrBoxSize = 52;
  const qrPadding = 5;
  const qrBoxX = (pageWidth - qrBoxSize - qrPadding * 2) / 2;
  doc.roundedRect(qrBoxX, y, qrBoxSize + qrPadding * 2, qrBoxSize + qrPadding * 2, 4, 4, "F");
  doc.addImage(qrDataUrl, "PNG", qrBoxX + qrPadding, y + qrPadding, qrBoxSize, qrBoxSize);
  y += qrBoxSize + qrPadding * 2 + 7;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(242, 169, 0);
  doc.text("SCAN TO TAKE THE SURVEY", pageWidth / 2, y, { align: "center" });
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(180, 190, 210);
  doc.text("or visit: slcpd2026.com/surveyExternal", pageWidth / 2, y, { align: "center" });
  y += 10;

  doc.setFillColor(242, 169, 0);
  doc.rect(pageWidth / 2 - 25, y, 50, 0.5, "F");
  y += 7;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text("WHY YOUR FEEDBACK IS CRITICAL", pageWidth / 2, y, { align: "center" });
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(200, 210, 230);
  const reasons = [
    "\u2605  Directly shapes SLCPD's 2026 Strategic Plan",
    "\u2605  Identifies your neighborhood's safety priorities",
    "\u2605  Strengthens police-community partnerships",
    "\u2605  Takes less than 5 minutes to complete",
    "\u2605  100% anonymous \u2014 your honesty matters",
  ];
  reasons.forEach((r) => {
    doc.text(r, pageWidth / 2, y, { align: "center" });
    y += 6;
  });
  y += 4;

  drawMissionBar(doc, pageWidth, y);

  doc.save("SLCPD_Community_Survey_Flyer.pdf");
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
                  <p className="text-blue-300 text-[10px]">8.5" x 11" &bull; Full color</p>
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
            <h2 className="text-xl font-bold text-white mb-1">Community Survey</h2>
            <p className="text-blue-300 text-xs mb-4">For public outreach — events, community centers, meetings</p>

            <div className="bg-white/5 rounded-xl p-4 mb-4 border border-white/10 text-left">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-slc-gold" />
                <div>
                  <p className="text-white font-semibold text-xs">SLCPD Community Survey Flyer</p>
                  <p className="text-blue-300 text-[10px]">8.5" x 11" &bull; Full color</p>
                </div>
              </div>
              <ul className="text-blue-200 text-[10px] space-y-1">
                <li className="flex items-center gap-1.5"><span className="text-slc-gold">&#9733;</span> QR code to surveyExternal</li>
                <li className="flex items-center gap-1.5"><span className="text-slc-gold">&#9733;</span> Community-focused messaging</li>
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
                  Download Community Flyer
                </span>
              )}
            </Button>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 justify-center text-blue-300 text-xs">
          <Printer className="w-4 h-4" />
          <span>Best printed in color on standard letter paper</span>
        </div>
      </div>
    </div>
  );
}
