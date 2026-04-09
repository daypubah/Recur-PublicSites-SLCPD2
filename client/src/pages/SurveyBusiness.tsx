import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { format } from "date-fns";
import type { StrategyNote } from "@shared/schema";
import {
  Lock, Eye, EyeOff, Building2, CheckCircle2, ClipboardList,
  ChevronRight, ChevronLeft, Send, AlertCircle, StickyNote, ChevronUp, ChevronDown, User,
} from "lucide-react";

const STRATEGY_PASSWORD = "SLCPD2026";

const translations = {
  en: {
    passwordTitle: "Business Community Survey 2026",
    passwordSubtitle: "Enter the access code to participate in this survey.",
    passwordPlaceholder: "Enter access code",
    passwordButton: "Access",
    passwordError: "Incorrect access code. Please try again.",

    surveyTitle: "Business Community Survey 2026",
    surveySubtitle: "Your business is vital to Salt Lake City. Help SLCPD understand how crime impacts local businesses and what we can do to better serve the business community.",
    anonymous: "100% anonymous — your honesty helps us serve you better",

    step1Title: "About Your Business",
    step1Subtitle: "Tell us about your business in Salt Lake City",
    step2Title: "Safety & Crime Impact",
    step2Subtitle: "How has crime affected your business and how safe do you feel?",
    step3Title: "SLCPD Effectiveness",
    step3Subtitle: "How well is SLCPD serving the business community?",
    step4Title: "Priorities & Needs",
    step4Subtitle: "What should SLCPD prioritize to better support local businesses?",
    step5Title: "Your Voice",
    step5Subtitle: "Share any additional feedback for SLCPD about serving the business community.",

    businessTypeLabel: "What type of business do you operate?",
    neighborhoodLabel: "Which neighborhood is your business located in?",
    businessSizeLabel: "How many employees does your business have?",
    yearsInBusinessLabel: "How long has your business been operating?",

    safetyLabel: "How safe do you feel at and around your business?",
    safetyLow: "Very Unsafe",
    safetyHigh: "Very Safe",
    policeVisibilityLabel: "How visible is SLCPD's presence near your business?",
    policeVisibilityLow: "Never See Officers",
    policeVisibilityHigh: "Very Visible",
    crimeImpactLabel: "How has crime impacted your business operations in the past year?",
    crimeImpactPlaceholder: "Consider theft, vandalism, employee safety concerns, customer deterrence, increased security costs, or any other impacts on your business.",
    crimeTypesLabel: "What types of crime have affected your business? (Select up to 4)",

    responsivenessLabel: "How responsive is SLCPD when your business reports a crime or concern?",
    responsivenessLow: "Not Responsive",
    responsivenessHigh: "Very Responsive",
    effectivenessLabel: "Where do you feel SLCPD is most effective for businesses? (Select up to 4)",

    prioritiesLabel: "What should be SLCPD's top priorities for businesses? (Select exactly 5)",
    additionalNeedsLabel: "What specific safety resources or services would most benefit your business?",
    additionalNeedsPlaceholder: "Think about security consultations, crime prevention programs, direct communication channels, business watch groups, or other services that would help.",

    additionalFeedbackLabel: "Any additional feedback for SLCPD about serving the business community?",
    additionalFeedbackPlaceholder: "Share what SLCPD is doing well, where they can improve, or ideas for better business-police partnerships.",

    selectUpTo: "Select up to",
    chosen: "chosen",

    back: "Back",
    next: "Next",
    submit: "Submit Survey",
    stepOf: "of",
    step: "Step",

    thankYouTitle: "Thank You for Your Feedback",
    thankYouMessage: "Your response has been recorded. Your feedback helps SLCPD understand how crime affects Salt Lake City businesses and develop targeted strategies to support the business community.",

    submitError: "There was an error submitting your response. Please try again.",

    footerNote: "\"Protecting Utah's Capital City by Serving with Strength and Purpose\"",

    neighborhoods: ["Avenues", "Capitol Hill", "Central City / Downtown", "East Bench", "East Central", "Fairpark", "Foothill / Sunnyside", "Glendale", "Jordan Meadows", "Liberty Wells", "Marmalade", "Poplar Grove", "Rose Park", "Sugar House", "Westpointe", "Yalecrest", "Other / Outside SLC"],

    businessTypes: [
      "Retail/Storefront",
      "Restaurant/Food Service",
      "Professional Services/Office",
      "Healthcare/Medical",
      "Hospitality/Hotel",
      "Construction/Trades",
      "Nonprofit/Community Organization",
      "Entertainment/Nightlife",
      "Auto/Transportation",
      "Other",
    ],

    businessSizes: ["1–5 employees", "6–25 employees", "26–100 employees", "100+ employees"],

    yearsOptions: ["Less than 1 year", "1–5 years", "6–15 years", "16+ years"],

    crimeTypes: [
      "Shoplifting and retail theft",
      "Vandalism and property damage",
      "Vehicle break-ins (customer/employee)",
      "Robbery or armed robbery",
      "Trespassing and loitering",
      "Drug activity near business",
      "Burglary (after hours break-in)",
      "Fraud and financial crimes",
      "Graffiti",
      "Employee theft",
      "Threats or harassment of staff",
      "Cybercrime or online fraud",
    ],

    effectivenessAreas: [
      "Responding quickly to business emergencies",
      "Investigating crimes against businesses",
      "Patrolling commercial areas regularly",
      "Connecting businesses with crime prevention resources",
      "Addressing homelessness impacts on businesses",
      "Enforcing traffic safety near businesses",
      "Providing safety assessments for businesses",
      "Communicating about local crime trends",
      "Holding repeat offenders accountable",
      "Supporting business district safety initiatives",
      "Building relationships with business owners",
      "Addressing organized retail crime",
    ],

    priorityOptions: [
      "Faster police response to business crimes",
      "More visible police presence in commercial areas",
      "Dedicated business liaison officers",
      "Property crime prevention programs",
      "Retail theft task force",
      "Better communication about crime trends",
      "Traffic safety around business districts",
      "Mental health and crisis response for incidents at businesses",
      "Organized retail crime enforcement",
      "Neighborhood-specific business safety plans",
      "After-hours patrol and security checks",
      "Business watch programs and partnerships",
      "Graffiti and vandalism prevention",
      "Youth employment and diversion programs",
    ],
  },
  es: {
    passwordTitle: "Encuesta de la Comunidad Empresarial 2026",
    passwordSubtitle: "Ingrese el código de acceso para participar en esta encuesta.",
    passwordPlaceholder: "Ingrese el código de acceso",
    passwordButton: "Acceder",
    passwordError: "Código de acceso incorrecto. Por favor, intente de nuevo.",

    surveyTitle: "Encuesta de la Comunidad Empresarial 2026",
    surveySubtitle: "Su negocio es vital para Salt Lake City. Ayude a SLCPD a comprender cómo el crimen afecta a los negocios locales y qué podemos hacer para servir mejor a la comunidad empresarial.",
    anonymous: "100% anónimo — su honestidad nos ayuda a servirle mejor",

    step1Title: "Sobre Su Negocio",
    step1Subtitle: "Cuéntenos sobre su negocio en Salt Lake City",
    step2Title: "Seguridad e Impacto del Crimen",
    step2Subtitle: "¿Cómo ha afectado el crimen a su negocio y qué tan seguro se siente?",
    step3Title: "Efectividad de SLCPD",
    step3Subtitle: "¿Qué tan bien está sirviendo SLCPD a la comunidad empresarial?",
    step4Title: "Prioridades y Necesidades",
    step4Subtitle: "¿Qué debería priorizar SLCPD para apoyar mejor a los negocios locales?",
    step5Title: "Su Voz",
    step5Subtitle: "Comparta cualquier comentario adicional para SLCPD sobre el servicio a la comunidad empresarial.",

    businessTypeLabel: "¿Qué tipo de negocio opera?",
    neighborhoodLabel: "¿En qué vecindario se encuentra su negocio?",
    businessSizeLabel: "¿Cuántos empleados tiene su negocio?",
    yearsInBusinessLabel: "¿Cuánto tiempo ha estado operando su negocio?",

    safetyLabel: "¿Qué tan seguro se siente en y alrededor de su negocio?",
    safetyLow: "Muy Inseguro",
    safetyHigh: "Muy Seguro",
    policeVisibilityLabel: "¿Qué tan visible es la presencia de SLCPD cerca de su negocio?",
    policeVisibilityLow: "Nunca Veo Oficiales",
    policeVisibilityHigh: "Muy Visible",
    crimeImpactLabel: "¿Cómo ha impactado el crimen las operaciones de su negocio en el último año?",
    crimeImpactPlaceholder: "Considere robos, vandalismo, preocupaciones de seguridad de empleados, disuasión de clientes, costos de seguridad aumentados u otros impactos en su negocio.",
    crimeTypesLabel: "¿Qué tipos de crimen han afectado su negocio? (Seleccione hasta 4)",

    responsivenessLabel: "¿Qué tan receptivo es SLCPD cuando su negocio reporta un crimen o preocupación?",
    responsivenessLow: "No Receptivo",
    responsivenessHigh: "Muy Receptivo",
    effectivenessLabel: "¿Dónde considera que SLCPD es más efectivo para los negocios? (Seleccione hasta 4)",

    prioritiesLabel: "¿Cuáles deberían ser las principales prioridades de SLCPD para los negocios? (Seleccione exactamente 5)",
    additionalNeedsLabel: "¿Qué recursos o servicios de seguridad específicos beneficiarían más a su negocio?",
    additionalNeedsPlaceholder: "Piense en consultas de seguridad, programas de prevención del crimen, canales de comunicación directa, grupos de vigilancia empresarial u otros servicios que ayudarían.",

    additionalFeedbackLabel: "¿Algún comentario adicional para SLCPD sobre el servicio a la comunidad empresarial?",
    additionalFeedbackPlaceholder: "Comparta lo que SLCPD está haciendo bien, dónde pueden mejorar o ideas para mejores asociaciones entre negocios y policía.",

    selectUpTo: "Seleccione hasta",
    chosen: "elegidos",

    back: "Atrás",
    next: "Siguiente",
    submit: "Enviar Encuesta",
    stepOf: "de",
    step: "Paso",

    thankYouTitle: "Gracias por Sus Comentarios",
    thankYouMessage: "Su respuesta ha sido registrada. Sus comentarios ayudan a SLCPD a comprender cómo el crimen afecta a los negocios de Salt Lake City y a desarrollar estrategias específicas para apoyar a la comunidad empresarial.",

    submitError: "Hubo un error al enviar su respuesta. Por favor, intente de nuevo.",

    footerNote: "\"Protegiendo la Capital de Utah Sirviendo con Fuerza y Propósito\"",

    neighborhoods: ["Avenues", "Capitol Hill", "Central City / Downtown", "East Bench", "East Central", "Fairpark", "Foothill / Sunnyside", "Glendale", "Jordan Meadows", "Liberty Wells", "Marmalade", "Poplar Grove", "Rose Park", "Sugar House", "Westpointe", "Yalecrest", "Otro / Fuera de SLC"],

    businessTypes: [
      "Venta al por menor/Tienda",
      "Restaurante/Servicio de comida",
      "Servicios profesionales/Oficina",
      "Salud/Médico",
      "Hospitalidad/Hotel",
      "Construcción/Oficios",
      "Organización sin fines de lucro/Comunitaria",
      "Entretenimiento/Vida nocturna",
      "Auto/Transporte",
      "Otro",
    ],

    businessSizes: ["1–5 empleados", "6–25 empleados", "26–100 empleados", "100+ empleados"],

    yearsOptions: ["Menos de 1 año", "1–5 años", "6–15 años", "16+ años"],

    crimeTypes: [
      "Hurto en tiendas y robo minorista",
      "Vandalismo y daños a la propiedad",
      "Robos de vehículos (clientes/empleados)",
      "Robo o robo a mano armada",
      "Invasión de propiedad y merodeo",
      "Actividad de drogas cerca del negocio",
      "Allanamiento (robo fuera de horario)",
      "Fraude y delitos financieros",
      "Grafiti",
      "Robo por empleados",
      "Amenazas o acoso al personal",
      "Cibercrimen o fraude en línea",
    ],

    effectivenessAreas: [
      "Responder rápidamente a emergencias empresariales",
      "Investigar crímenes contra negocios",
      "Patrullar áreas comerciales regularmente",
      "Conectar negocios con recursos de prevención del crimen",
      "Abordar impactos de la falta de vivienda en negocios",
      "Hacer cumplir la seguridad vial cerca de negocios",
      "Proporcionar evaluaciones de seguridad para negocios",
      "Comunicar sobre tendencias de crimen local",
      "Responsabilizar a infractores reincidentes",
      "Apoyar iniciativas de seguridad del distrito empresarial",
      "Construir relaciones con dueños de negocios",
      "Abordar el crimen minorista organizado",
    ],

    priorityOptions: [
      "Respuesta policial más rápida a crímenes contra negocios",
      "Mayor presencia policial visible en áreas comerciales",
      "Oficiales de enlace empresarial dedicados",
      "Programas de prevención de delitos contra la propiedad",
      "Fuerza de tarea contra el robo minorista",
      "Mejor comunicación sobre tendencias de crimen",
      "Seguridad vial alrededor de distritos empresariales",
      "Salud mental y respuesta a crisis para incidentes en negocios",
      "Aplicación de la ley contra el crimen minorista organizado",
      "Planes de seguridad empresarial específicos por vecindario",
      "Patrullaje fuera de horario y controles de seguridad",
      "Programas de vigilancia empresarial y asociaciones",
      "Prevención de grafiti y vandalismo",
      "Programas de empleo juvenil y desvío",
    ],
  },
};

const en = translations.en;

function LanguageToggle({ lang, setLang }: { lang: 'en' | 'es'; setLang: (l: 'en' | 'es') => void }) {
  return (
    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full p-1.5 border border-white/30 shadow-lg">
      <button data-testid="biz-button-lang-en" onClick={() => setLang('en')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'en' ? 'bg-white text-slc-navy shadow-md' : 'text-white hover:text-white hover:bg-white/10'}`}>English</button>
      <button data-testid="biz-button-lang-es" onClick={() => setLang('es')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'es' ? 'bg-white text-slc-navy shadow-md' : 'text-white hover:text-white hover:bg-white/10'}`}>Español</button>
    </div>
  );
}

function PasswordGate({ onUnlock, lang, setLang }: { onUnlock: () => void; lang: 'en' | 'es'; setLang: (l: 'en' | 'es') => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const t = translations[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === STRATEGY_PASSWORD) {
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50">
      <Navigation />
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="flex justify-center mb-4">
            <div className="flex items-center gap-1 bg-slc-navy/10 rounded-full p-1.5 border border-slc-navy/20">
              <button data-testid="biz-button-lang-en" onClick={() => setLang('en')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'en' ? 'bg-slc-navy text-white shadow-md' : 'text-slc-navy/50 hover:text-slc-navy'}`}>English</button>
              <button data-testid="biz-button-lang-es" onClick={() => setLang('es')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'es' ? 'bg-slc-navy text-white shadow-md' : 'text-slc-navy/50 hover:text-slc-navy'}`}>Español</button>
            </div>
          </div>
          <div className="w-20 h-20 bg-slc-navy rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Lock className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-slc-navy mb-3" data-testid="text-biz-survey-locked">
            {t.passwordTitle}
          </h1>
          <p className="text-slate-500 mb-8">
            {t.passwordSubtitle}
          </p>
          <form onSubmit={handleSubmit} className="flex gap-3">
            <div className="relative grow">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder={t.passwordPlaceholder}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`h-12 text-lg pr-12 ${error ? "border-red-400 ring-2 ring-red-100" : ""}`}
                data-testid="input-biz-survey-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <Button type="submit" className="h-12 px-8 bg-slc-navy hover:bg-slc-navy/90 text-white font-bold" data-testid="button-biz-survey-unlock">
              {t.passwordButton}
            </Button>
          </form>
          {error && (
            <p className="text-red-500 text-sm mt-3 font-medium" data-testid="text-biz-survey-password-error">{t.passwordError}</p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

function CheckboxGroup({
  options,
  displayOptions,
  selected,
  onChange,
  maxSelections,
  label,
  selectUpToText,
  chosenText,
}: {
  options: string[];
  displayOptions: string[];
  selected: string[];
  onChange: (val: string[]) => void;
  maxSelections?: number;
  label?: string;
  selectUpToText?: string;
  chosenText?: string;
}) {
  const toggle = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((s) => s !== option));
    } else if (!maxSelections || selected.length < maxSelections) {
      onChange([...selected, option]);
    }
  };

  return (
    <div>
      {label && maxSelections && (
        <p className="text-sm text-slate-500 mb-3">{selectUpToText || "Select up to"} {maxSelections} — {selected.length}/{maxSelections} {chosenText || "chosen"}</p>
      )}
      <div className="grid sm:grid-cols-2 gap-2">
        {options.map((option, idx) => {
          const isSelected = selected.includes(option);
          const isDisabled = !isSelected && maxSelections !== undefined && selected.length >= maxSelections;
          return (
            <button
              key={option}
              type="button"
              onClick={() => toggle(option)}
              disabled={isDisabled}
              className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                isSelected
                  ? "bg-slc-blue/10 border-slc-blue text-slc-navy font-medium"
                  : isDisabled
                  ? "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-white border-slate-200 text-slate-700 hover:border-slc-blue/50 hover:bg-blue-50/30"
              }`}
              data-testid={`checkbox-biz-${option.substring(0, 20).replace(/\s+/g, "-").toLowerCase()}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${
                  isSelected ? "bg-slc-blue border-slc-blue" : "border-slate-300"
                }`}>
                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                </div>
                {displayOptions[idx]}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ScaleInput({
  value,
  onChange,
  lowLabel,
  highLabel,
}: {
  value: string;
  onChange: (val: string) => void;
  lowLabel: string;
  highLabel: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-400">{lowLabel}</span>
        <span className="text-xs text-slate-400">{highLabel}</span>
      </div>
      <div className="flex gap-2">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(String(n))}
            className={`flex-1 py-3 rounded-lg border text-sm font-bold transition-all ${
              value === String(n)
                ? "bg-slc-blue text-white border-slc-blue shadow-md scale-110"
                : "bg-white text-slate-600 border-slate-200 hover:border-slc-blue/50 hover:bg-blue-50"
            }`}
            data-testid={`biz-scale-${n}`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

function SectionNotes({ sectionId, sectionLabel }: { sectionId: string; sectionLabel: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();

  const { data: notes = [] } = useQuery<StrategyNote[]>({
    queryKey: ["/api/strategy-notes", `sectionId=${sectionId}`],
    queryFn: async () => {
      const res = await fetch(`/api/strategy-notes?sectionId=${sectionId}`);
      return res.json();
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: { sectionId: string; authorName: string; content: string }) => {
      await apiRequest("POST", "/api/strategy-notes", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/strategy-notes", `sectionId=${sectionId}`] });
      setContent("");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !content.trim()) return;
    mutation.mutate({ sectionId, authorName: authorName.trim(), content: content.trim() });
  };

  return (
    <div className="mt-6 border-t border-slate-200 pt-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slc-blue transition-colors"
        data-testid={`button-notes-toggle-${sectionId}`}
      >
        <StickyNote className="w-4 h-4" />
        <span>Feedback ({notes.length})</span>
        {isOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      </button>

      {isOpen && (
        <div className="mt-4 space-y-4">
          {notes.length > 0 && (
            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
              {notes.map((note) => (
                <div key={note.id} className={`rounded-lg p-4 ${note.implemented ? "bg-emerald-50 border border-emerald-200" : "bg-amber-50 border border-amber-100"}`} data-testid={`note-${note.id}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {note.implemented ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <User className="w-3.5 h-3.5 text-amber-600" />}
                    <span className={`text-sm font-semibold ${note.implemented ? "text-emerald-900" : "text-amber-900"}`}>{note.authorName}</span>
                    <span className={`text-xs ${note.implemented ? "text-emerald-600" : "text-amber-600"}`}>{format(new Date(note.createdAt), "MMM d, yyyy 'at' h:mm a")}</span>
                    {note.implemented && (
                      <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">Implemented</span>
                    )}
                  </div>
                  <p className={`text-sm leading-relaxed ${note.implemented ? "text-emerald-800" : "text-amber-800"}`}>{note.content}</p>
                  {note.implemented && note.implementationNote && (
                    <div className="mt-2 pt-2 border-t border-emerald-200">
                      <p className="text-xs font-semibold text-emerald-700 mb-0.5">What we did:</p>
                      <p className="text-sm text-emerald-700 leading-relaxed">{note.implementationNote}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-slate-50 rounded-lg p-4 border border-slate-200">
            <div className="flex gap-3 mb-3">
              <Input
                placeholder="Your name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="h-9 text-sm max-w-[200px]"
                data-testid={`input-note-author-${sectionId}`}
              />
            </div>
            <div className="flex gap-2">
              <Textarea
                placeholder={`Add feedback about "${sectionLabel}"...`}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="text-sm min-h-[60px] resize-none"
                data-testid={`input-note-content-${sectionId}`}
              />
              <Button
                type="submit"
                size="sm"
                className="bg-slc-blue hover:bg-slc-blue/90 text-white self-end shrink-0"
                disabled={mutation.isPending || !authorName.trim() || !content.trim()}
                data-testid={`button-note-submit-${sectionId}`}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function SurveyForm() {
  const [lang, setLang] = useState<'en' | 'es'>('en');
  const t = translations[lang];
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const [businessType, setBusinessType] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [businessSize, setBusinessSize] = useState("");
  const [yearsInBusiness, setYearsInBusiness] = useState("");
  const [safetyRating, setSafetyRating] = useState("");
  const [policeVisibilityRating, setPoliceVisibilityRating] = useState("");
  const [crimeImpact, setCrimeImpact] = useState("");
  const [crimeTypes, setCrimeTypes] = useState<string[]>([]);
  const [responsivenessRating, setResponsivenessRating] = useState("");
  const [effectivenessAreas, setEffectivenessAreas] = useState<string[]>([]);
  const [topPriorities, setTopPriorities] = useState<string[]>([]);
  const [additionalNeeds, setAdditionalNeeds] = useState("");
  const [additionalFeedback, setAdditionalFeedback] = useState("");

  const mutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      await apiRequest("POST", "/api/survey-business", data);
    },
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const steps = [
    {
      title: t.step1Title,
      subtitle: t.step1Subtitle,
      validate: () => businessType !== "" && neighborhood !== "" && businessSize !== "" && yearsInBusiness !== "",
    },
    {
      title: t.step2Title,
      subtitle: t.step2Subtitle,
      validate: () => safetyRating !== "" && policeVisibilityRating !== "" && crimeImpact.trim().length > 0 && crimeTypes.length > 0,
    },
    {
      title: t.step3Title,
      subtitle: t.step3Subtitle,
      validate: () => responsivenessRating !== "" && effectivenessAreas.length > 0,
    },
    {
      title: t.step4Title,
      subtitle: t.step4Subtitle,
      validate: () => topPriorities.length === 5,
    },
    {
      title: t.step5Title,
      subtitle: t.step5Subtitle,
      validate: () => true,
    },
  ];

  const handleSubmit = () => {
    mutation.mutate({
      businessType,
      neighborhood,
      businessSize,
      yearsInBusiness,
      safetyRating,
      crimeImpact,
      crimeTypes,
      responsivenessRating,
      policeVisibilityRating,
      effectivenessAreas,
      topPriorities,
      additionalNeeds: additionalNeeds.trim() || null,
      additionalFeedback: additionalFeedback.trim() || null,
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col font-sans bg-white">
        <Navigation />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="max-w-lg text-center">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-slc-navy mb-4" data-testid="text-biz-survey-submitted">
              {t.thankYouTitle}
            </h1>
            <p className="text-slate-600 leading-relaxed mb-8">
              {t.thankYouMessage}
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navigation />

      <section className="bg-slc-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-slc-blue rounded-full blur-3xl"></div>
          <div className="absolute left-1/4 bottom-0 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 py-12 md:py-16 relative z-10 text-center">
          <div className="flex items-center justify-end mb-4">
            <LanguageToggle lang={lang} setLang={setLang} />
          </div>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Building2 className="w-8 h-8 text-slc-gold" />
            <ClipboardList className="w-8 h-8 text-slc-gold" />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-black text-white mb-3" data-testid="text-biz-survey-title">
            {t.surveyTitle}
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            {t.surveySubtitle}
          </p>
          <p className="text-white/40 text-sm mt-3">{t.anonymous}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={i} className="flex-1 flex flex-col items-center min-w-0">
              <div className={`w-full h-2 rounded-full transition-all ${
                i < step ? "bg-slc-blue" : i === step ? "bg-slc-gold" : "bg-slate-200"
              }`}></div>
              <span className={`text-[10px] mt-2 font-medium text-center leading-tight min-h-[2.5em] flex items-center ${
                i <= step ? "text-slc-navy" : "text-slate-400"
              }`}>{s.title}</span>
            </div>
          ))}
        </div>

        <Card className="border-slate-200 shadow-lg">
          <CardContent className="p-8">
            <div className="mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slc-blue">{t.step} {step + 1} {t.stepOf} {steps.length}</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2">{steps[step].title}</h2>
            <p className="text-slate-500 mb-8">{steps[step].subtitle}</p>

            {step === 0 && (<>
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.businessTypeLabel}</label>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {en.businessTypes.map((bt, idx) => (
                      <button
                        key={bt}
                        type="button"
                        onClick={() => setBusinessType(bt)}
                        className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                          businessType === bt
                            ? "bg-slc-blue/10 border-slc-blue text-slc-navy font-medium"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`biz-button-type-${bt.substring(0, 15).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t.businessTypes[idx]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.neighborhoodLabel}</label>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {en.neighborhoods.map((n, idx) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setNeighborhood(n)}
                        className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                          neighborhood === n
                            ? "bg-slc-blue/10 border-slc-blue text-slc-navy font-medium"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`biz-button-neighborhood-${n.substring(0, 15).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t.neighborhoods[idx]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.businessSizeLabel}</label>
                  <div className="flex gap-3">
                    {en.businessSizes.map((sz, idx) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setBusinessSize(sz)}
                        className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all text-center ${
                          businessSize === sz
                            ? "bg-slc-blue text-white border-slc-blue"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`biz-button-size-${sz.substring(0, 10).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t.businessSizes[idx]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.yearsInBusinessLabel}</label>
                  <div className="flex gap-3">
                    {en.yearsOptions.map((yr, idx) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setYearsInBusiness(yr)}
                        className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all text-center ${
                          yearsInBusiness === yr
                            ? "bg-slc-blue text-white border-slc-blue"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`biz-button-years-${yr.substring(0, 10).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t.yearsOptions[idx]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>)}

            {step === 1 && (<>
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-4">{t.safetyLabel}</label>
                  <ScaleInput
                    value={safetyRating}
                    onChange={setSafetyRating}
                    lowLabel={t.safetyLow}
                    highLabel={t.safetyHigh}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-4">{t.policeVisibilityLabel}</label>
                  <ScaleInput
                    value={policeVisibilityRating}
                    onChange={setPoliceVisibilityRating}
                    lowLabel={t.policeVisibilityLow}
                    highLabel={t.policeVisibilityHigh}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.crimeImpactLabel}</label>
                  <Textarea
                    placeholder={t.crimeImpactPlaceholder}
                    value={crimeImpact}
                    onChange={(e) => setCrimeImpact(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-biz-crime-impact"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.crimeTypesLabel}</label>
                  <CheckboxGroup
                    options={en.crimeTypes}
                    displayOptions={t.crimeTypes}
                    selected={crimeTypes}
                    onChange={setCrimeTypes}
                    maxSelections={4}
                    label="crime types"
                    selectUpToText={t.selectUpTo}
                    chosenText={t.chosen}
                  />
                </div>
              </div>
            </>)}

            {step === 2 && (<>
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-4">{t.responsivenessLabel}</label>
                  <ScaleInput
                    value={responsivenessRating}
                    onChange={setResponsivenessRating}
                    lowLabel={t.responsivenessLow}
                    highLabel={t.responsivenessHigh}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.effectivenessLabel}</label>
                  <CheckboxGroup
                    options={en.effectivenessAreas}
                    displayOptions={t.effectivenessAreas}
                    selected={effectivenessAreas}
                    onChange={setEffectivenessAreas}
                    maxSelections={4}
                    label="effectiveness"
                    selectUpToText={t.selectUpTo}
                    chosenText={t.chosen}
                  />
                </div>
              </div>
              <SectionNotes sectionId="biz-survey-effectiveness" sectionLabel="SLCPD Effectiveness" />
            </>)}

            {step === 3 && (<>
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.prioritiesLabel}</label>
                  <CheckboxGroup
                    options={en.priorityOptions}
                    displayOptions={t.priorityOptions}
                    selected={topPriorities}
                    onChange={setTopPriorities}
                    maxSelections={5}
                    label="priorities"
                    selectUpToText={t.selectUpTo}
                    chosenText={t.chosen}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.additionalNeedsLabel}</label>
                  <Textarea
                    placeholder={t.additionalNeedsPlaceholder}
                    value={additionalNeeds}
                    onChange={(e) => setAdditionalNeeds(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-biz-additional-needs"
                  />
                </div>
              </div>
            </>)}

            {step === 4 && (<>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.additionalFeedbackLabel}</label>
                  <Textarea
                    placeholder={t.additionalFeedbackPlaceholder}
                    value={additionalFeedback}
                    onChange={(e) => setAdditionalFeedback(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-biz-additional-feedback"
                  />
                </div>
              </div>
              <SectionNotes sectionId="biz-survey-voice" sectionLabel="Your Voice" />
            </>)}

            {mutation.isError && (
              <div className="mt-6 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                {t.submitError}
              </div>
            )}

            <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-200">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(step - 1)}
                disabled={step === 0}
                className="gap-2"
                data-testid="button-biz-survey-prev"
              >
                <ChevronLeft className="w-4 h-4" /> {t.back}
              </Button>

              {step < steps.length - 1 ? (
                <Button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  disabled={!steps[step].validate()}
                  className="bg-slc-navy hover:bg-slc-navy/90 text-white gap-2"
                  data-testid="button-biz-survey-next"
                >
                  {t.next} <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!steps[step].validate() || mutation.isPending}
                  className="bg-slc-blue hover:bg-slc-blue/90 text-white gap-2"
                  data-testid="button-biz-survey-submit"
                >
                  <Send className="w-4 h-4" /> {t.submit}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-slate-400 mt-6">
          {t.footerNote}
        </p>
      </div>

      <Footer />
    </div>
  );
}

function BizSurveyPage() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem("slcpd_access") === "granted");
  const [lang, setLang] = useState<'en' | 'es'>('en');

  if (!unlocked) {
    return <PasswordGate onUnlock={() => { sessionStorage.setItem("slcpd_access", "granted"); setUnlocked(true); }} lang={lang} setLang={setLang} />;
  }

  return <SurveyForm />;
}

export default function SurveyBusiness() {
  return <BizSurveyPage />;
}
