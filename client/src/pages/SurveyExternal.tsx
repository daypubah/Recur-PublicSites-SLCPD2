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
  Lock, Eye, EyeOff, Shield, CheckCircle2, ClipboardList,
  ChevronRight, ChevronLeft, Send, AlertCircle, Users, StickyNote, ChevronUp, ChevronDown, User,
} from "lucide-react";

const STRATEGY_PASSWORD = "SLCPD2026";

const translations = {
  en: {
    passwordTitle: "Community Survey 2026",
    passwordSubtitle: "Enter the access code to participate in this survey.",
    passwordPlaceholder: "Enter access code",
    passwordButton: "Access",
    passwordError: "Incorrect access code. Please try again.",

    surveyTitle: "Community Survey 2026",
    surveySubtitle: "Your voice matters. Help us build a safer Salt Lake City! This brief survey lets you share what matters most about public safety in your neighborhood. Your feedback directly shapes our department's strategy.",
    anonymous: "100% anonymous — your honesty matters",

    step1Title: "Your Neighborhood",
    step1Subtitle: "Help us understand which part of Salt Lake City you're from",
    step2Title: "Safety & Responsiveness",
    step2Subtitle: "How safe do you feel and how responsive is SLCPD in your area?",
    step3Title: "SLCPD Effectiveness",
    step3Subtitle: "Where is SLCPD doing well? Select the areas where you feel the department is most effective.",
    step4Title: "Crime Concerns & Priorities",
    step4Subtitle: "What are the biggest safety issues in your community?",
    step5Title: "Your Voice",
    step5Subtitle: "What else should SLCPD know to better serve your community?",

    neighborhoodLabel: "Which neighborhood do you live in or are most familiar with?",
    safetyLabel: "How safe do you feel in your neighborhood?",
    safetyLow: "Very Unsafe",
    safetyHigh: "Very Safe",
    safetyImprovedLabel: "Has your feeling of safety improved in the last 6 months?",
    safetyImprovedOptions: ["Yes, improved", "About the same", "No, gotten worse", "Not sure"],
    responsivenessLabel: "How responsive is SLCPD to crime in your neighborhood?",
    responsivenessLow: "Not Responsive",
    responsivenessHigh: "Very Responsive",
    staffingLabel: "Do you feel SLCPD staffing is adequate to meet your community's needs?",
    staffingOptions: ["Yes, adequate", "Somewhat", "No, not enough", "Not sure"],
    effectivenessLabel: "Where do you feel SLCPD is most effective? (Select up to 4)",
    crimeProblemsLabel: "What are the top crime problems in your community? (Select up to 3)",
    prioritiesLabel: "What should be SLCPD's top priorities going forward? (Select up to 5)",
    betterPreparedLabel: "What situations do you think SLCPD needs to be better prepared to handle?",
    betterPreparedPlaceholder: "Respondents have mentioned property crime prevention, visible neighborhood patrol, youth engagement, and mental health crises. What situations concern you most?",
    additionalLabel: "Any additional feedback for the department? (Optional)",
    additionalPlaceholder: "Your neighbors have told us they want more visible officers, better crime prevention, and stronger community partnerships. What else should we know?",

    selectUpTo: "Select up to",
    chosen: "chosen",

    back: "Back",
    next: "Next",
    submit: "Submit Survey",
    stepOf: "of",
    step: "Step",

    thankYouTitle: "Thank You for Your Feedback",
    thankYouMessage: "Your response has been recorded. Your feedback directly shapes SLCPD's 2026 Strategic Plan, identifies your neighborhood's safety priorities, and strengthens police-community partnerships.",
    thankYouNote: "Survey results will be reviewed by SLCPD leadership as part of the department's strategic planning process. All responses are anonymous and will be reported in aggregate only.",

    submitError: "There was an error submitting your response. Please try again.",

    footerNote: "\"Protecting Utah's Capital City by Serving with Strength and Purpose\"",

    neighborhoods: ["Avenues", "Capitol Hill", "Central City / Downtown", "East Bench", "East Central", "Fairpark", "Foothill / Sunnyside", "Glendale", "Jordan Meadows", "Liberty Wells", "Marmalade", "Poplar Grove", "Rose Park", "Sugar House", "Westpointe", "Yalecrest", "Other / Outside SLC"],

    effectivenessAreas: [
      "Responding quickly to emergencies",
      "Investigating and solving crimes",
      "Customer service and professionalism",
      "Meeting community needs",
      "Youth education and outreach",
      "Traffic safety enforcement",
      "Keeping neighborhoods informed",
      "Using technology to improve service",
      "Listening to community concerns",
      "Holding offenders accountable",
      "Supporting victims of crime",
      "Preventing crime, not just responding to it",
    ],

    crimeProblems: [
      "Property crime (theft, burglary, car break-ins)",
      "Violent crime (assault, robbery)",
      "Drug activity",
      "Gang-related activity",
      "Traffic safety (speeding, reckless driving)",
      "Domestic violence",
      "Vandalism and graffiti",
      "Public intoxication / substance abuse",
      "Homelessness-related safety concerns",
      "Fraud and financial crimes",
      "Porch piracy and package theft",
      "Juvenile crime",
    ],

    priorityOptions: [
      "Faster response times",
      "More visible police presence in neighborhoods",
      "Better community-police relationships",
      "Reducing violent crime",
      "Addressing property crime",
      "Traffic safety and enforcement",
      "Youth programs and prevention",
      "Mental health and crisis response",
      "Transparency and accountability",
      "Crime prevention and problem-solving",
      "Neighborhood-specific policing strategies",
      "Better communication and public updates",
      "Officer training and professionalism",
      "Support for victims and vulnerable populations",
    ],

    whatWeveHeardTitle: "What We've Heard So Far",
    whatWeveHeardSubtitle: "Based on early community survey responses, here are the themes emerging from your neighbors:",
    whatWeveHeardUpdatesTitle: "Updates Based on Your Feedback",
    whatWeveHeardUpdatesSubtitle: "Your input is shaping how SLCPD serves Salt Lake City:",
    heardThemes: [
      { theme: "Property Crime Is the Top Concern", detail: "Theft, burglary, and car break-ins are the most reported safety issues. Residents want proactive prevention, not just after-the-fact response." },
      { theme: "More Visible Police Presence", detail: "Community members want to see more officers patrolling their neighborhoods — visibility builds trust and deters crime." },
      { theme: "Traffic Safety Matters", detail: "Speeding and reckless driving are top concerns across neighborhoods. Residents want consistent traffic enforcement." },
      { theme: "Staffing Is Stretched Thin", detail: "Respondents consistently say there aren't enough officers to meet community needs. Adequate staffing is foundational." },
      { theme: "Youth Programs & Prevention", detail: "Investing in youth education and outreach is seen as a key long-term strategy for building safer communities." },
      { theme: "Transparency & Accountability", detail: "Community members want to understand how SLCPD operates and holds itself accountable. Open communication builds trust." },
    ],
    heardUpdates: [
      { update: "Survey refined based on feedback", detail: "We've added crime prevention focus and more specific property crime categories based on what you've told us matters most." },
      { update: "Neighborhood-specific strategies", detail: "SLCPD is developing tailored approaches for each neighborhood based on the specific concerns residents identify." },
      { update: "Community partnership expansion", detail: "Your feedback is helping SLCPD identify new ways to connect with residents and strengthen police-community relationships." },
    ],
  },
  es: {
    passwordTitle: "Encuesta Comunitaria 2026",
    passwordSubtitle: "Ingrese el código de acceso para participar en esta encuesta.",
    passwordPlaceholder: "Ingrese el código de acceso",
    passwordButton: "Acceder",
    passwordError: "Código de acceso incorrecto. Por favor, intente de nuevo.",

    surveyTitle: "Encuesta Comunitaria 2026",
    surveySubtitle: "Su voz importa. ¡Ayúdenos a construir una Salt Lake City más segura! Esta breve encuesta le permite compartir lo que más importa sobre la seguridad pública en su vecindario. Sus comentarios dan forma directa a la estrategia de nuestro departamento.",
    anonymous: "100% anónimo — su honestidad importa",

    step1Title: "Su Vecindario",
    step1Subtitle: "Ayúdenos a comprender de qué parte de Salt Lake City es usted",
    step2Title: "Seguridad y Capacidad de Respuesta",
    step2Subtitle: "¿Qué tan seguro se siente y qué tan receptivo es SLCPD en su área?",
    step3Title: "Efectividad de SLCPD",
    step3Subtitle: "¿Dónde está haciendo un buen trabajo SLCPD? Seleccione las áreas donde considera que el departamento es más efectivo.",
    step4Title: "Preocupaciones de Crimen y Prioridades",
    step4Subtitle: "¿Cuáles son los mayores problemas de seguridad en su comunidad?",
    step5Title: "Su Voz",
    step5Subtitle: "¿Qué más debería saber SLCPD para servir mejor a su comunidad?",

    neighborhoodLabel: "¿En qué vecindario vive o con cuál está más familiarizado?",
    safetyLabel: "¿Qué tan seguro se siente en su vecindario?",
    safetyLow: "Muy Inseguro",
    safetyHigh: "Muy Seguro",
    safetyImprovedLabel: "¿Ha mejorado su sensación de seguridad en los últimos 6 meses?",
    safetyImprovedOptions: ["Sí, ha mejorado", "Más o menos igual", "No, ha empeorado", "No estoy seguro"],
    responsivenessLabel: "¿Qué tan receptivo es SLCPD al crimen en su vecindario?",
    responsivenessLow: "No Receptivo",
    responsivenessHigh: "Muy Receptivo",
    staffingLabel: "¿Considera que el personal de SLCPD es adecuado para satisfacer las necesidades de su comunidad?",
    staffingOptions: ["Sí, adecuado", "Algo", "No, no es suficiente", "No estoy seguro"],
    effectivenessLabel: "¿Dónde considera que SLCPD es más efectivo? (Seleccione hasta 4)",
    crimeProblemsLabel: "¿Cuáles son los principales problemas de crimen en su comunidad? (Seleccione hasta 3)",
    prioritiesLabel: "¿Cuáles deberían ser las principales prioridades de SLCPD en el futuro? (Seleccione hasta 5)",
    betterPreparedLabel: "¿Qué situaciones cree que SLCPD necesita estar mejor preparado para manejar?",
    betterPreparedPlaceholder: "Los encuestados han mencionado prevención de delitos contra la propiedad, patrullaje visible en vecindarios, participación juvenil y crisis de salud mental. ¿Qué situaciones le preocupan más?",
    additionalLabel: "¿Algún comentario adicional para el departamento? (Opcional)",
    additionalPlaceholder: "Sus vecinos nos han dicho que quieren más oficiales visibles, mejor prevención del crimen y asociaciones comunitarias más fuertes. ¿Qué más deberíamos saber?",

    selectUpTo: "Seleccione hasta",
    chosen: "elegidos",

    back: "Atrás",
    next: "Siguiente",
    submit: "Enviar Encuesta",
    stepOf: "de",
    step: "Paso",

    thankYouTitle: "Gracias por Sus Comentarios",
    thankYouMessage: "Su respuesta ha sido registrada. Sus comentarios dan forma directa al Plan Estratégico 2026 de SLCPD, identifican las prioridades de seguridad de su vecindario y fortalecen las asociaciones entre la policía y la comunidad.",
    thankYouNote: "Los resultados de la encuesta serán revisados por el liderazgo de SLCPD como parte del proceso de planificación estratégica del departamento. Todas las respuestas son anónimas y se informarán solo de forma agregada.",

    submitError: "Hubo un error al enviar su respuesta. Por favor, intente de nuevo.",

    footerNote: "\"Protegiendo la Capital de Utah Sirviendo con Fuerza y Propósito\"",

    neighborhoods: ["Avenues", "Capitol Hill", "Central City / Downtown", "East Bench", "East Central", "Fairpark", "Foothill / Sunnyside", "Glendale", "Jordan Meadows", "Liberty Wells", "Marmalade", "Poplar Grove", "Rose Park", "Sugar House", "Westpointe", "Yalecrest", "Otro / Fuera de SLC"],

    effectivenessAreas: [
      "Responder rápidamente a emergencias",
      "Investigar y resolver crímenes",
      "Servicio al cliente y profesionalismo",
      "Satisfacer las necesidades de la comunidad",
      "Educación y alcance juvenil",
      "Aplicación de seguridad vial",
      "Mantener informados a los vecindarios",
      "Usar tecnología para mejorar el servicio",
      "Escuchar las preocupaciones de la comunidad",
      "Responsabilizar a los infractores",
      "Apoyar a las víctimas del crimen",
      "Prevenir el crimen, no solo responder a él",
    ],

    crimeProblems: [
      "Delitos contra la propiedad (robo, allanamiento, asalto a vehículos)",
      "Crimen violento (agresión, robo a mano armada)",
      "Actividad de drogas",
      "Actividad relacionada con pandillas",
      "Seguridad vial (exceso de velocidad, conducción imprudente)",
      "Violencia doméstica",
      "Vandalismo y grafiti",
      "Intoxicación pública / abuso de sustancias",
      "Preocupaciones de seguridad relacionadas con la falta de vivienda",
      "Fraude y delitos financieros",
      "Robo de paquetes y piratería de porches",
      "Crimen juvenil",
    ],

    priorityOptions: [
      "Tiempos de respuesta más rápidos",
      "Mayor presencia policial visible en los vecindarios",
      "Mejores relaciones comunidad-policía",
      "Reducir el crimen violento",
      "Abordar el crimen contra la propiedad",
      "Seguridad y aplicación del tráfico",
      "Programas juveniles y prevención",
      "Salud mental y respuesta a crisis",
      "Transparencia y rendición de cuentas",
      "Prevención del crimen y resolución de problemas",
      "Estrategias policiales específicas del vecindario",
      "Mejor comunicación y actualizaciones públicas",
      "Capacitación y profesionalismo de los oficiales",
      "Apoyo a víctimas y poblaciones vulnerables",
    ],

    whatWeveHeardTitle: "Lo que Hemos Escuchado Hasta Ahora",
    whatWeveHeardSubtitle: "Según las primeras respuestas de la encuesta comunitaria, estos son los temas que surgen de sus vecinos:",
    whatWeveHeardUpdatesTitle: "Actualizaciones Basadas en Sus Comentarios",
    whatWeveHeardUpdatesSubtitle: "Sus comentarios están dando forma a cómo SLCPD sirve a Salt Lake City:",
    heardThemes: [
      { theme: "El Crimen contra la Propiedad es la Principal Preocupación", detail: "Robo, allanamiento y asalto a vehículos son los problemas de seguridad más reportados. Los residentes quieren prevención proactiva, no solo respuesta después del hecho." },
      { theme: "Mayor Presencia Policial Visible", detail: "Los miembros de la comunidad quieren ver más oficiales patrullando sus vecindarios — la visibilidad genera confianza y disuade el crimen." },
      { theme: "La Seguridad Vial Importa", detail: "El exceso de velocidad y la conducción imprudente son las principales preocupaciones en todos los vecindarios. Los residentes quieren aplicación consistente del tráfico." },
      { theme: "El Personal Está Limitado", detail: "Los encuestados dicen consistentemente que no hay suficientes oficiales para satisfacer las necesidades de la comunidad. Un personal adecuado es fundamental." },
      { theme: "Programas Juveniles y Prevención", detail: "Invertir en educación y alcance juvenil se ve como una estrategia clave a largo plazo para construir comunidades más seguras." },
      { theme: "Transparencia y Rendición de Cuentas", detail: "Los miembros de la comunidad quieren entender cómo opera SLCPD y se responsabiliza. La comunicación abierta genera confianza." },
    ],
    heardUpdates: [
      { update: "Encuesta refinada según comentarios", detail: "Hemos agregado enfoque en prevención del crimen y categorías más específicas de delitos contra la propiedad basándonos en lo que nos han dicho que más importa." },
      { update: "Estrategias específicas por vecindario", detail: "SLCPD está desarrollando enfoques personalizados para cada vecindario basados en las preocupaciones específicas que identifican los residentes." },
      { update: "Expansión de asociaciones comunitarias", detail: "Sus comentarios están ayudando a SLCPD a identificar nuevas formas de conectar con los residentes y fortalecer las relaciones policía-comunidad." },
    ],
  },
};

const en = translations.en;

function LanguageToggle({ lang, setLang }: { lang: 'en' | 'es'; setLang: (l: 'en' | 'es') => void }) {
  return (
    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full p-1.5 border border-white/30 shadow-lg">
      <button data-testid="button-lang-en" onClick={() => setLang('en')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'en' ? 'bg-white text-slc-navy shadow-md' : 'text-white hover:text-white hover:bg-white/10'}`}>English</button>
      <button data-testid="button-lang-es" onClick={() => setLang('es')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'es' ? 'bg-white text-slc-navy shadow-md' : 'text-white hover:text-white hover:bg-white/10'}`}>Español</button>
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
              <button data-testid="button-lang-en" onClick={() => setLang('en')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'en' ? 'bg-slc-navy text-white shadow-md' : 'text-slc-navy/50 hover:text-slc-navy'}`}>English</button>
              <button data-testid="button-lang-es" onClick={() => setLang('es')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'es' ? 'bg-slc-navy text-white shadow-md' : 'text-slc-navy/50 hover:text-slc-navy'}`}>Español</button>
            </div>
          </div>
          <div className="w-20 h-20 bg-slc-navy rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Lock className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-slc-navy mb-3" data-testid="text-ext-survey-locked">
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
                data-testid="input-ext-survey-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <Button type="submit" className="h-12 px-8 bg-slc-navy hover:bg-slc-navy/90 text-white font-bold" data-testid="button-ext-survey-unlock">
              {t.passwordButton}
            </Button>
          </form>
          {error && (
            <p className="text-red-500 text-sm mt-3 font-medium" data-testid="text-ext-survey-password-error">{t.passwordError}</p>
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
              data-testid={`checkbox-ext-${option.substring(0, 20).replace(/\s+/g, "-").toLowerCase()}`}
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
            data-testid={`ext-scale-${n}`}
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
                <div key={note.id} className="bg-amber-50 border border-amber-100 rounded-lg p-4" data-testid={`note-${note.id}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <User className="w-3.5 h-3.5 text-amber-600" />
                    <span className="text-sm font-semibold text-amber-900">{note.authorName}</span>
                    <span className="text-xs text-amber-600">{format(new Date(note.createdAt), "MMM d, yyyy 'at' h:mm a")}</span>
                  </div>
                  <p className="text-sm text-amber-800 leading-relaxed">{note.content}</p>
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

  const [neighborhood, setNeighborhood] = useState("");
  const [safetyRating, setSafetyRating] = useState("");
  const [safetyImproved, setSafetyImproved] = useState("");
  const [responsivenessRating, setResponsivenessRating] = useState("");
  const [staffingAdequacy, setStaffingAdequacy] = useState("");
  const [effectivenessAreas, setEffectivenessAreas] = useState<string[]>([]);
  const [topCrimeProblems, setTopCrimeProblems] = useState<string[]>([]);
  const [topPriorities, setTopPriorities] = useState<string[]>([]);
  const [betterPrepared, setBetterPrepared] = useState("");
  const [additionalFeedback, setAdditionalFeedback] = useState("");

  const mutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      await apiRequest("POST", "/api/survey-external", data);
    },
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const steps = [
    {
      title: t.step1Title,
      subtitle: t.step1Subtitle,
      validate: () => neighborhood !== "",
    },
    {
      title: t.step2Title,
      subtitle: t.step2Subtitle,
      validate: () => safetyRating !== "" && safetyImproved !== "" && responsivenessRating !== "" && staffingAdequacy !== "",
    },
    {
      title: t.step3Title,
      subtitle: t.step3Subtitle,
      validate: () => effectivenessAreas.length > 0,
    },
    {
      title: t.step4Title,
      subtitle: t.step4Subtitle,
      validate: () => topCrimeProblems.length > 0 && topPriorities.length > 0,
    },
    {
      title: t.step5Title,
      subtitle: t.step5Subtitle,
      validate: () => betterPrepared.trim().length > 0,
    },
  ];

  const handleSubmit = () => {
    mutation.mutate({
      neighborhood,
      safetyRating,
      safetyImproved,
      responsivenessRating,
      staffingAdequacy,
      effectivenessAreas,
      topCrimeProblems,
      topPriorities,
      betterPrepared,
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
            <h1 className="text-3xl font-serif font-bold text-slc-navy mb-4" data-testid="text-ext-survey-submitted">
              {t.thankYouTitle}
            </h1>
            <p className="text-slate-600 leading-relaxed mb-8">
              {t.thankYouMessage}
            </p>
            <div className="bg-slc-navy/5 rounded-xl p-6 text-left">
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.thankYouNote}
              </p>
            </div>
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
            <Users className="w-8 h-8 text-slc-gold" />
            <ClipboardList className="w-8 h-8 text-slc-gold" />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-black text-white mb-3" data-testid="text-ext-survey-title">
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
              <div className="space-y-6">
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
                        data-testid={`button-neighborhood-${n.substring(0, 15).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t.neighborhoods[idx]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <SectionNotes sectionId="ext-survey-neighborhood" sectionLabel="Your Neighborhood" />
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
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.safetyImprovedLabel}</label>
                  <div className="flex gap-3">
                    {en.safetyImprovedOptions.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSafetyImproved(opt)}
                        className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all text-center ${
                          safetyImproved === opt
                            ? "bg-slc-blue text-white border-slc-blue"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-safety-${opt.substring(0, 10).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t.safetyImprovedOptions[idx]}
                      </button>
                    ))}
                  </div>
                </div>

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
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.staffingLabel}</label>
                  <div className="flex gap-3">
                    {en.staffingOptions.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setStaffingAdequacy(opt)}
                        className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all text-center ${
                          staffingAdequacy === opt
                            ? "bg-slc-blue text-white border-slc-blue"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-staffing-${opt.substring(0, 10).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t.staffingOptions[idx]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <SectionNotes sectionId="ext-survey-safety-responsiveness" sectionLabel="Safety & Responsiveness" />
            </>)}

            {step === 2 && (<>
              <div className="space-y-6">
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
              <SectionNotes sectionId="ext-survey-effectiveness" sectionLabel="SLCPD Effectiveness" />
            </>)}

            {step === 3 && (<>
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.crimeProblemsLabel}</label>
                  <CheckboxGroup
                    options={en.crimeProblems}
                    displayOptions={t.crimeProblems}
                    selected={topCrimeProblems}
                    onChange={setTopCrimeProblems}
                    maxSelections={3}
                    label="crime problems"
                    selectUpToText={t.selectUpTo}
                    chosenText={t.chosen}
                  />
                </div>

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
              </div>
              <SectionNotes sectionId="ext-survey-crime-priorities" sectionLabel="Crime Concerns & Priorities" />
            </>)}

            {step === 4 && (<>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.betterPreparedLabel}</label>
                  <Textarea
                    placeholder={t.betterPreparedPlaceholder}
                    value={betterPrepared}
                    onChange={(e) => setBetterPrepared(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-ext-better-prepared"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">{t.additionalLabel}</label>
                  <Textarea
                    placeholder={t.additionalPlaceholder}
                    value={additionalFeedback}
                    onChange={(e) => setAdditionalFeedback(e.target.value)}
                    className="min-h-[100px] resize-none"
                    data-testid="input-ext-additional-feedback"
                  />
                </div>
              </div>
              <SectionNotes sectionId="ext-survey-your-voice" sectionLabel="Your Voice" />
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
                data-testid="button-ext-survey-prev"
              >
                <ChevronLeft className="w-4 h-4" /> {t.back}
              </Button>

              {step < steps.length - 1 ? (
                <Button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  disabled={!steps[step].validate()}
                  className="bg-slc-navy hover:bg-slc-navy/90 text-white gap-2"
                  data-testid="button-ext-survey-next"
                >
                  {t.next} <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!steps[step].validate() || mutation.isPending}
                  className="bg-slc-blue hover:bg-slc-blue/90 text-white gap-2"
                  data-testid="button-ext-survey-submit"
                >
                  <Send className="w-4 h-4" /> {t.submit}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-6">
          <h3 className="text-lg font-serif font-bold text-slc-navy mb-2">Overall Survey Feedback</h3>
          <p className="text-sm text-slate-500 mb-4">Share your overall thoughts about this survey — questions we should add, remove, or reword.</p>
          <SectionNotes sectionId="ext-survey-overall" sectionLabel="Overall Community Survey" />
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          {t.footerNote}
        </p>
      </div>

      <section className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="border-t-2 border-slc-gold pt-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2">{t.whatWeveHeardTitle}</h2>
            <p className="text-slate-500">{t.whatWeveHeardSubtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-12">
            {t.heardThemes.map((item: {theme: string; detail: string}, i: number) => (
              <div key={i} className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                <h3 className="font-bold text-slc-navy text-sm mb-1">{item.theme}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="text-center mb-6">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2">{t.whatWeveHeardUpdatesTitle}</h2>
            <p className="text-slate-500">{t.whatWeveHeardUpdatesSubtitle}</p>
          </div>
          <div className="space-y-4">
            {t.heardUpdates.map((item: {update: string; detail: string}, i: number) => (
              <div key={i} className="bg-emerald-50 rounded-xl p-5 border border-emerald-100 flex gap-4 items-start">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-emerald-900 text-sm mb-1">{item.update}</h3>
                  <p className="text-sm text-emerald-800 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function SurveyExternal() {
  return <SurveyForm />;
}
