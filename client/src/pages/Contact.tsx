import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Phone, Mail, MapPin, Clock, ExternalLink, Send, Plane, Building, Users, Camera, Fingerprint, PartyPopper, Car, Bike as BikeIcon } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const phoneContacts = [
  { label: "Non-Emergency", number: "(801) 799-3000", desc: "For situations requiring an officer but not an emergency. Keeps 911 lines open.", highlight: true },
  { label: "General Information", number: "(801) 799-3100", desc: "Directions, lobby hours, old case follow-up. Not for starting cases or complaints." },
  { label: "Records Service Desk", number: "(801) 799-3101", desc: "GRAMA records requests. Service Desk: Mon–Fri, 12–4 p.m." },
  { label: "Media Inquiries", number: "(801) 799-NEWS (6397)", desc: "Connects reporters with the on-duty public information officer." },
  { label: "Community Outreach", number: "(801) 799-3367", desc: "All community engagement inquiries." },
  { label: "Evidence / Property", number: "(801) 799-3041", desc: "Appointments required for property release." },
  { label: "Airport Police", number: "(801) 575-2401", desc: "Airport reports. Business: (801) 575-2470. Emergencies: (801) 575-2911." },
  { label: "Community Connection Center", number: "(801) 799-3533", desc: "Individualized care, support, and community resources. By appointment only." },
  { label: "Secondary Employment", number: "(801) 799-3620", desc: "Employers looking to hire off-duty officers." },
];

const emailContacts = [
  { label: "Media / Public Relations", email: "PolicePRUnit@slc.gov" },
  { label: "Community Outreach", email: "SLCPDOutreach@slc.gov" },
  { label: "LGBTQ+ Liaison", email: "Jacob.Benson@slc.gov" },
  { label: "Records Unit", email: "SLCPDRecords@slc.gov" },
  { label: "Traffic Enforcement", email: "slcpdmotor@slc.gov" },
  { label: "Ask the Chief", email: "askthechief@slc.gov" },
  { label: "Recruitment", email: "recruitment@slc.gov" },
];

const locations = [
  { name: "Public Safety Building", address: "475 South 300 East, SLC, UT 84111", phone: "(801) 799-3100", hours: "Lobby: Mon–Fri, 8 a.m. – 5 p.m. Service Desk: 12–4 p.m. Fingerprinting: 12–4 p.m. (arrive by 3:30)", details: "Service desk, public computer for online reports, on-duty desk officer, drug take-back receptacle." },
  { name: "Pioneer Precinct", address: "1040 West 700 South, SLC, UT 84114", phone: "(801) 799-4600", hours: "Lobby: Mon–Fri, 9 a.m. – 4 p.m.", details: "For fingerprints or police reports, visit the Public Safety Building." },
  { name: "Evidence and Crime Lab", address: "4710 W 1525 South, Unit G, SLC, UT 84114", phone: "(801) 799-3041", hours: "Property release: Mon, Wed, Fri, 10 a.m. – 2 p.m.", details: "Appointments required. Call to confirm availability and schedule." },
];

const requestTypes = [
  { title: "Station Tour", desc: "Third Wednesday of each month, 4 p.m. and 5 p.m. Limit 21 per class. Email slcpdoutreach@slc.gov.", icon: Building },
  { title: "PSB Community Rooms", desc: "Reserve community rooms by emailing psbcommroomres@slc.gov.", icon: Users },
  { title: "Special Needs Registry", desc: "For caregivers of someone who may wander. Call (801) 799-3111 or use the online form.", icon: Users },
  { title: "Background Clearance Letter", desc: "Download form, bring photo ID. $10 fee. Mail or visit PSB.", icon: Fingerprint },
  { title: "Block Party Permit", desc: "Visit slc.gov/eventpermits for special event permit instructions.", icon: PartyPopper },
  { title: "Officers for Community Event", desc: "Email slcpdoutreach@slc.gov three weeks prior with event details.", icon: Users },
  { title: "Ride-Along", desc: "Anyone 18+ may request a 4-hour ride-along. Download request form and submit to Pioneer Precinct.", icon: Car },
  { title: "Traffic Enforcement", desc: "Email slcpdmotor@slc.gov with address, issue type, time, and contact info.", icon: Car },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const contactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    },
  });

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navigation />

      <section className="relative min-h-[400px] md:min-h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slc-navy via-[#1a2557] to-[#0d1233]"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>

        <div className="container mx-auto px-4 py-20 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-slc-gold/20 border border-slc-gold/50 text-slc-gold text-xs font-bold tracking-widest uppercase backdrop-blur-md">
            Get In Touch
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black mb-6 tracking-tight text-white max-w-4xl mx-auto leading-[1.15]" data-testid="text-contact-title">
            Contact Us
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Depending on your needs, there are a variety of ways to contact the <span className="font-bold text-white">Salt Lake City Police Department</span>. If your inquiry is an emergency, dial <span className="font-bold text-white">911</span>.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-6xl space-y-16">

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
          <p className="text-red-800 font-medium">For emergencies, call <strong>911</strong>. This website is not the proper forum to report crimes in progress.</p>
        </div>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 flex items-center gap-2"><Phone className="w-6 h-6 text-slc-blue" /> Call Us</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {phoneContacts.map((c, i) => (
              <div key={i} className={`rounded-xl p-4 border ${c.highlight ? "bg-slc-navy text-white border-slc-navy" : "bg-slate-50 border-slate-200"}`} data-testid={`card-phone-${i}`}>
                <p className={`text-xs font-medium uppercase tracking-wider mb-1 ${c.highlight ? "text-slc-gold" : "text-slate-400"}`}>{c.label}</p>
                <p className={`text-lg font-bold mb-1 ${c.highlight ? "text-white" : "text-slc-navy"}`}>{c.number}</p>
                <p className={`text-xs leading-relaxed ${c.highlight ? "text-white/70" : "text-slate-500"}`}>{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 flex items-center gap-2"><Mail className="w-6 h-6 text-slc-blue" /> Email Us</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {emailContacts.map((c, i) => (
              <div key={i} className="bg-slate-50 rounded-xl p-4 border border-slate-200" data-testid={`card-email-${i}`}>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-1">{c.label}</p>
                <a href={`mailto:${c.email}`} className="text-slc-blue hover:underline text-sm font-medium">{c.email}</a>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 flex items-center gap-2"><MapPin className="w-6 h-6 text-slc-blue" /> Visit a Location</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {locations.map((l, i) => (
              <div key={i} className="bg-slate-50 rounded-xl p-6 border border-slate-200" data-testid={`card-location-${i}`}>
                <h3 className="font-bold text-slc-navy mb-2">{l.name}</h3>
                <p className="text-sm text-slate-600 mb-1">{l.address}</p>
                <p className="text-sm text-slc-blue font-medium mb-2">{l.phone}</p>
                <div className="flex items-start gap-1.5 mb-2">
                  <Clock className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                  <p className="text-xs text-slate-500">{l.hours}</p>
                </div>
                <p className="text-xs text-slate-400">{l.details}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-500 mt-4"><strong>Mailing Address:</strong> Salt Lake City Police Department, PO Box 145497, SLC, UT 84114-5497</p>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6">Make a Request</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {requestTypes.map((r, i) => (
              <div key={i} className="bg-slate-50 rounded-xl p-4 border border-slate-200" data-testid={`card-request-${i}`}>
                <r.icon className="w-5 h-5 text-slc-blue mb-2" />
                <h3 className="font-bold text-slc-navy text-sm mb-1">{r.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 flex items-center gap-2"><Send className="w-6 h-6 text-slc-blue" /> Send Us a Message</h2>
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Send className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slc-navy mb-2">Message Sent</h3>
              <p className="text-slate-600">Thank you for contacting us. We will respond within 3–5 business days.</p>
              <button onClick={() => setSubmitted(false)} className="mt-4 text-slc-blue hover:underline text-sm" data-testid="button-new-message">Send another message</button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); contactMutation.mutate(formData); }} className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Name *</label>
                <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required data-testid="input-name" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Email *</label>
                <Input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required data-testid="input-email" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Phone</label>
                <Input value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} data-testid="input-phone" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Subject *</label>
                <Input value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} required data-testid="input-subject" />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-slate-700 mb-1 block">Message *</label>
                <Textarea rows={5} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required data-testid="input-message" />
              </div>
              <div className="md:col-span-2">
                <Button type="submit" className="bg-slc-blue hover:bg-slc-navy text-white px-8" disabled={contactMutation.isPending} data-testid="button-submit">
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </div>
            </form>
          )}
        </section>

        <section className="flex flex-wrap gap-4 items-center justify-center text-sm">
          <span className="text-slate-400 font-medium">Stay Connected:</span>
          <a href="https://www.facebook.com/slcpd" target="_blank" rel="noopener noreferrer" className="text-slc-blue hover:underline" data-testid="link-facebook">Facebook</a>
          <a href="https://x.com/slcpd" target="_blank" rel="noopener noreferrer" className="text-slc-blue hover:underline" data-testid="link-twitter">X (Twitter)</a>
          <a href="https://www.youtube.com/@SaltLakeCityPolice" target="_blank" rel="noopener noreferrer" className="text-slc-blue hover:underline" data-testid="link-youtube">YouTube</a>
          <a href="https://www.instagram.com/slcpd" target="_blank" rel="noopener noreferrer" className="text-slc-blue hover:underline" data-testid="link-instagram">Instagram</a>
        </section>
      </div>

      <Footer />
    </div>
  );
}
