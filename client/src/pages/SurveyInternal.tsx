import { useState, useEffect } from "react";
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
  ChevronRight, ChevronLeft, Send, AlertCircle, StickyNote, ChevronUp, ChevronDown, User,
} from "lucide-react";

const STRATEGY_PASSWORD = "SLCPD2026";

const translations = {
  en: {
    passwordTitle: "Employee Strategic Survey 2026",
    passwordSubtitle: "This survey is for SLCPD employees only. Enter the access code to continue.",
    passwordPlaceholder: "Enter access code",
    passwordButton: "Access",
    passwordError: "Incorrect access code. Please try again.",

    surveyTitle: "Employee Strategic Survey 2026",
    surveySubtitle: "We need to hear from you. You are on the front lines every day — your insights, experience, and honest feedback are essential to building SLCPD's strategic plan. This is your chance to shape our department's future.",
    anonymous: "100% anonymous — speak freely, no names attached",

    step1Title: "About You",
    step1Subtitle: "Tell us a bit about your role (all responses are anonymous)",
    step2Title: "Morale & Culture",
    step2Subtitle: "Help us understand how you're feeling about the department — and what's changed",
    step3Title: "Operations & Reality",
    step3Subtitle: "Where do things break down between policy and practice?",
    step4Title: "Specialty Squads & Investments",
    step4Subtitle: "How well are our specialized units performing, and where should we invest?",
    step5Title: "Future of the Department",
    step5Subtitle: "Help us think ahead — where are we headed and what do we need?",
    step6Title: "Hard Questions",
    step6Subtitle: "These questions are meant to challenge assumptions. Be as honest as you can.",
    step7Title: "Top Priorities",
    step7Subtitle: "Choose the 5 priorities that would have the greatest impact on your job satisfaction and make you feel valued by the department.",

    decisionHesitancyLabel: "How has your decision-making changed over the last five years? Are there decisions you feel more confident about, and are there areas where you feel more hesitation?",
    decisionHesitancyPlaceholder: "Think about how the job has evolved — what's gotten better in terms of your confidence, and where do new barriers or uncertainties exist?",
    workaroundsLabel: "If you could fix one operational challenge that the department currently works around, what would it be and why?",
    workaroundsPlaceholder: "Think about informal fixes, recurring frustrations, or known issues — what would you solve first if you had the chance?",
    policyGapsLabel: "If you could rewrite one department policy or procedure, which would it be and why?",
    policyGapsPlaceholder: "Think about a policy that creates confusion, slows you down, or doesn't match how the work actually gets done.",
    fiveYearStrugglesLabel: "If we changed nothing over the next five years, where would the department struggle most — and what solutions do you see?",
    fiveYearStrugglesPlaceholder: "Your colleagues have highlighted technology gaps, staffing, retirement equity, and community trust. What concerns you, and what ideas do you have to address it?",
    futureCapabilitiesLabel: "What capabilities does this department need more of in five years than it does today? What capabilities matter less?",
    futureCapabilitiesPlaceholder: "Colleagues have mentioned AI, drones, robotics, civilian specialists, and advanced training. What capabilities should we build — and what matters less going forward?",
    resourceReallocationLabel: "If resources stayed flat, where should the department reallocate time, attention, or effort to have the biggest impact?",
    resourceReallocationPlaceholder: "We can't do everything. Where should we focus, and what should we deprioritize?",
    unrealisticExpectationsLabel: "What expectations placed on officers today are no longer realistic for the future of policing?",
    unrealisticExpectationsPlaceholder: "Think about response times, caseloads, duties, public expectations, or mandates that may no longer make sense.",
    unproductiveActivitiesLabel: "What are we doing that looks productive but doesn't meaningfully improve outcomes?",
    unproductiveActivitiesPlaceholder: "Think about reports, meetings, processes, or activities that take time but don't create real results.",
    uncomfortableConversationsLabel: "What uncomfortable conversations does this department need to have if it wants to be successful in five years?",
    uncomfortableConversationsPlaceholder: "No wrong answers — what topics do we avoid that we shouldn't?",

    roleLabel: "What is your role type?",
    roleOptions: ["Sworn Officer", "Professional Staff"],
    divisionLabel: "Which division are you assigned to?",
    divisions: [
      "Pioneer Division",
      "Liberty Division",
      "Central Division (Headquarters)",
      "Airport Division",
      "Special Operations",
      "Investigations / Detective Bureau",
      "Training Division",
      "Professional Standards / Internal Affairs",
      "Administrative Services",
      "Community Intelligence / RTCC",
      "Chief of Staff / Executive",
      "Other",
    ],
    yearsLabel: "How many years have you been with the department?",
    yearsOptions: ["0–5 years", "6–10 years", "11–20 years", "21+ years"],

    moraleLabel: "How would you rate your current morale within the department?",
    moraleLow: "Very Low",
    moraleHigh: "Excellent",
    retentionLabel: "What would make you want to stay with SLCPD longer?",
    retentionPlaceholder: "Think about pay, benefits, culture, leadership, work-life balance, retirement, technology — what would make the biggest difference?",

    improvementLabel: "What is the one thing you'd most like to see improved in the department?",
    improvementPlaceholder: "Consider technology, policy clarity, staffing, change management, training, facilities, leadership communication — what needs the most attention?",
    trainingLabel: "What are your top training needs? (Select up to 3)",
    trainingOptions: [
      "De-escalation & Crisis Intervention",
      "Use of Force / Legal Updates",
      "Leadership & Supervisory Skills",
      "Technology & Digital Systems",
      "Community-Oriented Policing",
      "Mental Health & Behavioral Response",
      "Traffic Safety & DUI Enforcement",
      "Investigative Techniques",
      "Firearms & Tactical Training",
      "Wellness & Resilience",
      "AI & Emerging Technology",
      "Peer Support & Officer Wellness",
    ],

    specialtyLabel: "Which specialty areas do you feel are most essential to the department? (Select up to 3)",
    specialtyOptions: [
      "SWAT / Tactical",
      "K9 Unit",
      "Gang Unit",
      "Traffic / DUI Enforcement",
      "Bike Squad",
      "Homeless Outreach Team",
      "Victim Advocates",
      "Community Policing / Liaison",
      "Park Rangers",
      "Problem-Oriented Policing",
      "Digital Forensics / Cyber",
    ],
    civilianizationLabel: "Are there tasks currently performed by sworn officers that could be handled by professional staff specialists?",
    civilianizationPlaceholder: "Respondents have suggested professional staff specialists for report taking, non-emergency calls, training instruction (fitness, firearms, tactics), data entry, evidence processing, and administrative duties. What else could be reassigned?",
    systemCoordinationLabel: "How well does SLCPD coordinate with other parts of the system (courts, jail, re-entry services, outreach teams)?",
    systemCoordinationLow: "Very Poorly",
    systemCoordinationHigh: "Very Well",
    diversifiedResponseLabel: "How effective are our diversified response teams (social workers, community responders, park rangers) at handling calls that don't require sworn officers?",
    diversifiedResponseOptions: ["Not Effective", "Somewhat Effective", "Effective", "Highly Effective", "Unsure / No Interaction"],
    investmentLabel: "What are the 3 most important investments the department could make to support our people?",
    investmentOptions: [
      "Better equipment and technology",
      "Competitive pay and benefits",
      "Mental health and wellness programs",
      "Career development and promotion pathways",
      "Improved facilities and workspaces",
      "More staffing to reduce workload",
      "Training and professional development",
      "Flexible scheduling and work-life balance",
      "Retirement and benefits equity",
      "Peer support and mentorship programs",
    ],

    priorityOptions: [
      "Staffing levels — so officers can take time off and avoid burnout",
      "Competitive pay, benefits, and retirement equity",
      "Career growth — promotions, specialization, and development opportunities",
      "Leadership that listens, trusts, and respects employees",
      "Technology and tools that make the job easier",
      "Training that keeps pace with the job's demands",
      "Officer safety and wellness support",
      "Community trust and positive engagement",
      "Clear, practical policies that work in the field",
      "Major event preparedness (Temple, Olympics)",
      "Behavioral health response capabilities",
      "Data-driven decision making and transparency",
      "Change management — time for changes to settle before adding more",
    ],

    selectUpTo: "Select up to",
    chosen: "chosen",

    back: "Back",
    next: "Next",
    submit: "Submit Survey",
    stepOf: "of",
    step: "Step",

    thankYouTitle: "Thank You for Your Input",
    thankYouMessage: "Your response has been recorded anonymously. Leadership is listening — your answers drive real change. Together, we'll shape training, resources, and department priorities.",
    thankYouNote: "Your responses will be reviewed by the Strategy Committee as part of the Adaptive Public Safety Strategy development process. Results will be shared in aggregate — no individual responses will be identifiable.",

    submitError: "There was an error submitting your response. Please try again.",

    footerNote: "\"Protecting Utah's Capital City by Serving with Strength and Purpose\"",

    whatWeveHeardTitle: "What We've Heard So Far",
    whatWeveHeardSubtitle: "Based on early survey responses, here are the key themes emerging from our employees:",
    whatWeveHeardUpdatesTitle: "Updates Based on Your Feedback",
    whatWeveHeardUpdatesSubtitle: "We're listening. Here's what we're doing with what you've told us:",
    heardThemes: [
      { theme: "Technology & Innovation", detail: "Strong interest in AI, drones, robotics, and keeping pace with rapidly advancing technology. Officers want investment in tools that multiply their effectiveness." },
      { theme: "Staffing & Recruitment", detail: "Consistently the #1 priority. Workload concerns tied directly to staffing levels, burnout, and the need for sustainable scheduling." },
      { theme: "Professional Staff Specialists", detail: "Creative ideas for using professional staff experts — from fitness and firearms training instructors to data analysis and evidence processing — to build institutional knowledge." },
      { theme: "Retirement & Benefits Equity", detail: "The Tier 2 retirement gap (2011–2020 hires) is a growing concern as those officers advance in their careers." },
      { theme: "Change Management", detail: "Employees want continuous improvement but need time for changes to settle. Too many changes at once creates uncertainty." },
      { theme: "Realistic Expectations", detail: "Officers are expected to fill too many roles — tactician, counselor, social worker, leader — and the department needs to acknowledge these limitations while striving for excellence." },
      { theme: "Policy Clarity", detail: "Overly complex policies create confusion and misinterpretation. Simpler, clearer guidance is needed." },
    ],
    heardUpdates: [
      { update: "Survey questions refined", detail: "We've reworded questions based on your feedback — reframing negatively-biased questions for balance, adding specialty squad and diversified response options, updating priority lists to match workplace satisfaction themes, and reducing redundancy to respect your time." },
      { update: "Professional staff specialist exploration", detail: "The Strategy Committee is evaluating specific roles where professional staff specialists could build lasting institutional expertise." },
      { update: "Technology roadmap in development", detail: "Your feedback on AI, drones, and emerging tech is being incorporated into the department's five-year technology strategy." },
    ],
  },
  es: {
    passwordTitle: "Encuesta Estratégica para Empleados 2026",
    passwordSubtitle: "Esta encuesta es solo para empleados de SLCPD. Ingrese el código de acceso para continuar.",
    passwordPlaceholder: "Ingrese el código de acceso",
    passwordButton: "Acceder",
    passwordError: "Código de acceso incorrecto. Por favor, intente de nuevo.",

    surveyTitle: "Encuesta Estratégica para Empleados 2026",
    surveySubtitle: "Necesitamos escucharlo. Usted está en la primera línea todos los días — sus conocimientos, experiencia y comentarios honestos son esenciales para construir el plan estratégico de SLCPD. Esta es su oportunidad de dar forma al futuro de nuestro departamento.",
    anonymous: "100% anónimo — hable libremente, sin nombres adjuntos",

    step1Title: "Acerca de Usted",
    step1Subtitle: "Cuéntenos un poco sobre su rol (todas las respuestas son anónimas)",
    step2Title: "Moral y Cultura",
    step2Subtitle: "Ayúdenos a comprender cómo se siente acerca del departamento — y qué ha cambiado",
    step3Title: "Operaciones y Realidad",
    step3Subtitle: "¿Dónde fallan las cosas entre la política y la práctica?",
    step4Title: "Escuadrones Especializados e Inversiones",
    step4Subtitle: "¿Qué tan bien están funcionando nuestras unidades especializadas y dónde deberíamos invertir?",
    step5Title: "Futuro del Departamento",
    step5Subtitle: "Ayúdenos a pensar en el futuro — ¿hacia dónde vamos y qué necesitamos?",
    step6Title: "Preguntas Difíciles",
    step6Subtitle: "Estas preguntas están diseñadas para cuestionar suposiciones. Sea lo más honesto posible.",
    step7Title: "Principales Prioridades",
    step7Subtitle: "Elija las 5 prioridades que tendrían el mayor impacto en su satisfacción laboral y le harían sentir valorado por el departamento.",

    decisionHesitancyLabel: "¿Cómo ha cambiado su toma de decisiones en los últimos cinco años? ¿Hay decisiones en las que se siente más seguro y áreas donde siente más vacilación?",
    decisionHesitancyPlaceholder: "Piense en cómo ha evolucionado el trabajo — ¿qué ha mejorado en términos de su confianza, y dónde existen nuevas barreras o incertidumbres?",
    workaroundsLabel: "Si pudiera solucionar un desafío operativo que el departamento actualmente evita resolver, ¿cuál sería y por qué?",
    workaroundsPlaceholder: "Piense en soluciones informales, frustraciones recurrentes o problemas conocidos — ¿qué solucionaría primero si tuviera la oportunidad?",
    policyGapsLabel: "Si pudiera reescribir una política o procedimiento del departamento, ¿cuál sería y por qué?",
    policyGapsPlaceholder: "Piense en una política que crea confusión, lo frena o no coincide con cómo se realiza realmente el trabajo.",
    fiveYearStrugglesLabel: "Si no cambiáramos nada en los próximos cinco años, ¿dónde tendría más dificultades el departamento — y qué soluciones ve?",
    fiveYearStrugglesPlaceholder: "Sus colegas han destacado brechas tecnológicas, personal, equidad en jubilación y confianza comunitaria. ¿Qué le preocupa y qué ideas tiene para abordarlo?",
    futureCapabilitiesLabel: "¿Qué capacidades necesita más este departamento en cinco años que hoy? ¿Qué capacidades importan menos?",
    futureCapabilitiesPlaceholder: "Los colegas han mencionado IA, drones, robótica, especialistas civiles y capacitación avanzada. ¿Qué capacidades deberíamos desarrollar — y qué importa menos en el futuro?",
    resourceReallocationLabel: "Si los recursos se mantuvieran igual, ¿dónde debería el departamento reasignar tiempo, atención o esfuerzo para tener el mayor impacto?",
    resourceReallocationPlaceholder: "No podemos hacer todo. ¿Dónde deberíamos enfocarnos y qué deberíamos despriorizar?",
    unrealisticExpectationsLabel: "¿Qué expectativas impuestas a los oficiales hoy ya no son realistas para el futuro de la policía?",
    unrealisticExpectationsPlaceholder: "Piense en tiempos de respuesta, cargas de casos, deberes, expectativas públicas o mandatos que ya no tienen sentido.",
    unproductiveActivitiesLabel: "¿Qué estamos haciendo que parece productivo pero no mejora significativamente los resultados?",
    unproductiveActivitiesPlaceholder: "Piense en informes, reuniones, procesos o actividades que toman tiempo pero no crean resultados reales.",
    uncomfortableConversationsLabel: "¿Qué conversaciones incómodas necesita tener este departamento si quiere tener éxito en cinco años?",
    uncomfortableConversationsPlaceholder: "No hay respuestas incorrectas — ¿qué temas evitamos que no deberíamos?",

    roleLabel: "¿Cuál es su tipo de rol?",
    roleOptions: ["Oficial Juramentado", "Personal Profesional"],
    divisionLabel: "¿A qué división está asignado?",
    divisions: [
      "División Pioneer",
      "División Liberty",
      "División Central (Sede)",
      "División del Aeropuerto",
      "Operaciones Especiales",
      "Investigaciones / Oficina de Detectives",
      "División de Capacitación",
      "Estándares Profesionales / Asuntos Internos",
      "Servicios Administrativos",
      "Inteligencia Comunitaria / RTCC",
      "Jefe de Personal / Ejecutivo",
      "Otro",
    ],
    yearsLabel: "¿Cuántos años lleva en el departamento?",
    yearsOptions: ["0–5 años", "6–10 años", "11–20 años", "21+ años"],

    moraleLabel: "¿Cómo calificaría su moral actual dentro del departamento?",
    moraleLow: "Muy Baja",
    moraleHigh: "Excelente",
    retentionLabel: "¿Qué le haría querer quedarse más tiempo en SLCPD?",
    retentionPlaceholder: "Piense en pago, beneficios, cultura, liderazgo, equilibrio trabajo-vida, jubilación, tecnología — ¿qué haría la mayor diferencia?",

    improvementLabel: "¿Qué es lo que más le gustaría ver mejorado en el departamento?",
    improvementPlaceholder: "Considere tecnología, claridad de políticas, personal, gestión del cambio, capacitación, instalaciones, comunicación de liderazgo — ¿qué necesita más atención?",
    trainingLabel: "¿Cuáles son sus principales necesidades de capacitación? (Seleccione hasta 3)",
    trainingOptions: [
      "Desescalada e Intervención en Crisis",
      "Uso de la Fuerza / Actualizaciones Legales",
      "Habilidades de Liderazgo y Supervisión",
      "Tecnología y Sistemas Digitales",
      "Policía Orientada a la Comunidad",
      "Salud Mental y Respuesta Conductual",
      "Seguridad Vial y Aplicación de DUI",
      "Técnicas de Investigación",
      "Capacitación en Armas de Fuego y Táctica",
      "Bienestar y Resiliencia",
      "IA y Tecnología Emergente",
      "Apoyo entre Pares y Bienestar del Oficial",
    ],

    specialtyLabel: "¿Qué áreas especializadas considera más esenciales para el departamento? (Seleccione hasta 3)",
    specialtyOptions: [
      "SWAT / Táctico",
      "Unidad K9",
      "Unidad de Pandillas",
      "Tráfico / Aplicación de DUI",
      "Escuadrón de Bicicletas",
      "Equipo de Alcance a Personas sin Hogar",
      "Defensores de Víctimas",
      "Policía Comunitaria / Enlace",
      "Guardaparques",
      "Policía Orientada a Problemas",
      "Forensics Digital / Ciber",
    ],
    civilianizationLabel: "¿Hay tareas actualmente realizadas por oficiales juramentados que podrían ser manejadas por especialistas de personal profesional?",
    civilianizationPlaceholder: "Los encuestados han sugerido especialistas de personal profesional para toma de reportes, llamadas no urgentes, instrucción de capacitación (fitness, armas, tácticas), entrada de datos, procesamiento de evidencia y tareas administrativas. ¿Qué más podría reasignarse?",
    systemCoordinationLabel: "¿Qué tan bien se coordina SLCPD con otras partes del sistema (tribunales, cárcel, servicios de reintegración, equipos de alcance comunitario)?",
    systemCoordinationLow: "Muy Mal",
    systemCoordinationHigh: "Muy Bien",
    diversifiedResponseLabel: "¿Qué tan efectivos son nuestros equipos de respuesta diversificada (trabajadores sociales, respondedores comunitarios, guardaparques) para manejar llamadas que no requieren oficiales juramentados?",
    diversifiedResponseOptions: ["No Efectivo", "Algo Efectivo", "Efectivo", "Muy Efectivo", "No Sé / Sin Interacción"],
    investmentLabel: "¿Cuáles son las 3 inversiones más importantes que el departamento podría hacer para apoyar a nuestro personal?",
    investmentOptions: [
      "Mejor equipo y tecnología",
      "Pago y beneficios competitivos",
      "Programas de salud mental y bienestar",
      "Desarrollo profesional y caminos de promoción",
      "Instalaciones y espacios de trabajo mejorados",
      "Más personal para reducir la carga de trabajo",
      "Capacitación y desarrollo profesional",
      "Horarios flexibles y equilibrio trabajo-vida",
      "Equidad en jubilación y beneficios",
      "Programas de apoyo entre pares y mentoría",
    ],

    priorityOptions: [
      "Niveles de personal — para que los oficiales puedan descansar y evitar el agotamiento",
      "Pago competitivo, beneficios y equidad en jubilación",
      "Crecimiento profesional — promociones, especialización y oportunidades de desarrollo",
      "Liderazgo que escucha, confía y respeta a los empleados",
      "Tecnología y herramientas que faciliten el trabajo",
      "Capacitación que esté al ritmo de las demandas del trabajo",
      "Seguridad y bienestar de los oficiales",
      "Confianza comunitaria y participación positiva",
      "Políticas claras y prácticas que funcionen en el campo",
      "Preparación para eventos importantes (Templo, Olimpiadas)",
      "Capacidades de respuesta de salud conductual",
      "Toma de decisiones basada en datos y transparencia",
      "Gestión del cambio — tiempo para que los cambios se asienten antes de agregar más",
    ],

    selectUpTo: "Seleccione hasta",
    chosen: "elegidos",

    back: "Atrás",
    next: "Siguiente",
    submit: "Enviar Encuesta",
    stepOf: "de",
    step: "Paso",

    thankYouTitle: "Gracias por Su Contribución",
    thankYouMessage: "Su respuesta ha sido registrada de forma anónima. El liderazgo está escuchando — sus respuestas impulsan cambios reales. Juntos, daremos forma a la capacitación, los recursos y las prioridades del departamento.",
    thankYouNote: "Sus respuestas serán revisadas por el Comité de Estrategia como parte del proceso de desarrollo de la Estrategia Adaptiva de Seguridad Pública. Los resultados se compartirán de forma agregada — ninguna respuesta individual será identificable.",

    submitError: "Hubo un error al enviar su respuesta. Por favor, intente de nuevo.",

    footerNote: "\"Protegiendo la Capital de Utah Sirviendo con Fuerza y Propósito\"",

    whatWeveHeardTitle: "Lo Que Hemos Escuchado Hasta Ahora",
    whatWeveHeardSubtitle: "Basándonos en las primeras respuestas de la encuesta, estos son los temas clave que están surgiendo de nuestros empleados:",
    whatWeveHeardUpdatesTitle: "Actualizaciones Basadas en Sus Comentarios",
    whatWeveHeardUpdatesSubtitle: "Estamos escuchando. Esto es lo que estamos haciendo con lo que nos han dicho:",
    heardThemes: [
      { theme: "Tecnología e Innovación", detail: "Fuerte interés en IA, drones, robótica y mantenerse al día con la tecnología que avanza rápidamente. Los oficiales quieren inversión en herramientas que multipliquen su efectividad." },
      { theme: "Personal y Reclutamiento", detail: "Consistentemente la prioridad #1. Las preocupaciones sobre la carga de trabajo están directamente vinculadas a los niveles de personal, el agotamiento y la necesidad de horarios sostenibles." },
      { theme: "Especialistas de Personal Profesional", detail: "Ideas creativas para usar expertos de personal profesional — desde instructores de fitness y armas hasta análisis de datos y procesamiento de evidencia — para construir conocimiento institucional." },
      { theme: "Equidad en Jubilación y Beneficios", detail: "La brecha de jubilación Tier 2 (contratados 2011–2020) es una preocupación creciente a medida que esos oficiales avanzan en sus carreras." },
      { theme: "Gestión del Cambio", detail: "Los empleados quieren mejora continua pero necesitan tiempo para que los cambios se asienten. Demasiados cambios a la vez crean incertidumbre." },
      { theme: "Expectativas Realistas", detail: "Se espera que los oficiales cumplan demasiados roles — táctico, consejero, trabajador social, líder — y el departamento necesita reconocer estas limitaciones mientras se esfuerza por la excelencia." },
      { theme: "Claridad de Políticas", detail: "Las políticas demasiado complejas crean confusión y mala interpretación. Se necesita orientación más simple y clara." },
    ],
    heardUpdates: [
      { update: "Preguntas de encuesta refinadas", detail: "Hemos reformulado preguntas basándonos en sus comentarios — reenmarcando preguntas sesgadas negativamente para equilibrio, agregando opciones de escuadrones especializados y respuesta diversificada, actualizando listas de prioridades para coincidir con temas de satisfacción laboral, y reduciendo redundancia para respetar su tiempo." },
      { update: "Exploración de especialistas de personal profesional", detail: "El Comité de Estrategia está evaluando roles específicos donde especialistas de personal profesional podrían construir experiencia institucional duradera." },
      { update: "Hoja de ruta tecnológica en desarrollo", detail: "Sus comentarios sobre IA, drones y tecnología emergente se están incorporando en la estrategia tecnológica de cinco años del departamento." },
    ],
  },
};

const en = translations.en;

function LanguageToggle({ lang, setLang }: { lang: 'en' | 'es'; setLang: (l: 'en' | 'es') => void }) {
  return (
    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full p-1.5 border border-white/30 shadow-lg">
      <button data-testid="button-lang-en" onClick={() => setLang('en')} aria-label="Switch to English" className={`px-4 py-2 rounded-full text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${lang === 'en' ? 'bg-white text-slc-navy shadow-md' : 'text-white hover:text-white hover:bg-white/10'}`}>English</button>
      <button data-testid="button-lang-es" onClick={() => setLang('es')} aria-label="Switch to Spanish" className={`px-4 py-2 rounded-full text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${lang === 'es' ? 'bg-white text-slc-navy shadow-md' : 'text-white hover:text-white hover:bg-white/10'}`}>Español</button>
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
              <button data-testid="button-lang-en" onClick={() => setLang('en')} aria-label="Switch to English" className={`px-4 py-2 rounded-full text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${lang === 'en' ? 'bg-slc-navy text-white shadow-md' : 'text-slc-navy/50 hover:text-slc-navy'}`}>English</button>
              <button data-testid="button-lang-es" onClick={() => setLang('es')} aria-label="Switch to Spanish" className={`px-4 py-2 rounded-full text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${lang === 'es' ? 'bg-slc-navy text-white shadow-md' : 'text-slc-navy/50 hover:text-slc-navy'}`}>Español</button>
            </div>
          </div>
          <div className="w-20 h-20 bg-slc-navy rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Lock className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-slc-navy mb-3" data-testid="text-survey-locked">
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
                data-testid="input-survey-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <Button type="submit" className="h-12 px-8 bg-slc-navy hover:bg-slc-navy/90 text-white font-bold" data-testid="button-survey-unlock">
              {t.passwordButton}
            </Button>
          </form>
          {error && (
            <p role="alert" className="text-red-500 text-sm mt-3 font-medium" data-testid="text-survey-password-error">{t.passwordError}</p>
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
  groupId,
  selectUpToText,
  chosenText,
}: {
  options: string[];
  displayOptions: string[];
  selected: string[];
  onChange: (val: string[]) => void;
  maxSelections?: number;
  label?: string;
  groupId?: string;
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
      <div className="grid sm:grid-cols-2 gap-2" role="group" aria-labelledby={groupId}>
        {options.map((option, idx) => {
          const isSelected = selected.includes(option);
          const isDisabled = !isSelected && maxSelections !== undefined && selected.length >= maxSelections;
          return (
            <button
              key={option}
              type="button"
              role="checkbox"
              aria-checked={isSelected}
              aria-disabled={isDisabled}
              onClick={() => toggle(option)}
              disabled={isDisabled}
              className={`text-left px-4 py-3 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                isSelected
                  ? "bg-slc-blue/10 border-slc-blue text-slc-navy font-medium"
                  : isDisabled
                  ? "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-white border-slate-200 text-slate-700 hover:border-slc-blue/50 hover:bg-blue-50/30"
              }`}
              data-testid={`checkbox-${option.substring(0, 20).replace(/\s+/g, "-").toLowerCase()}`}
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
  name = "default",
  label,
}: {
  value: string;
  onChange: (val: string) => void;
  lowLabel: string;
  highLabel: string;
  name?: string;
  label?: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-400">{lowLabel}</span>
        <span className="text-xs text-slate-400">{highLabel}</span>
      </div>
      <div className="flex gap-2" role="radiogroup" aria-label={label}>
        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === String(n)}
            aria-label={`${n} out of 10, ${lowLabel} to ${highLabel}`}
            onClick={() => onChange(String(n))}
            className={`flex-1 py-3 rounded-lg border text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
              value === String(n)
                ? "bg-slc-blue text-white border-slc-blue shadow-md scale-110"
                : "bg-white text-slate-600 border-slate-200 hover:border-slc-blue/50 hover:bg-blue-50"
            }`}
            data-testid={`scale-${name}-${n}`}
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
        aria-expanded={isOpen}
        aria-controls={`notes-panel-${sectionId}`}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slc-blue transition-colors focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2"
        data-testid={`button-notes-toggle-${sectionId}`}
      >
        <StickyNote className="w-4 h-4" />
        <span>Feedback ({notes.length})</span>
        {isOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      </button>

      {isOpen && (
        <div id={`notes-panel-${sectionId}`} className="mt-4 space-y-4">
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

  const [roleType, setRoleType] = useState("");
  const [division, setDivision] = useState("");
  const [yearsOfService, setYearsOfService] = useState("");
  const [moraleRating, setMoraleRating] = useState("");
  const [retention, setRetention] = useState("");
  const [decisionHesitancy, setDecisionHesitancy] = useState("");
  const [improvement, setImprovement] = useState("");
  const [workarounds, setWorkarounds] = useState("");
  const [policyGaps, setPolicyGaps] = useState("");
  const [trainingNeeds, setTrainingNeeds] = useState<string[]>([]);
  const [specialtySquads, setSpecialtySquads] = useState<string[]>([]);
  const [civilianization, setCivilianization] = useState("");
  const [systemCoordination, setSystemCoordination] = useState("");
  const [diversifiedResponse, setDiversifiedResponse] = useState("");
  const [investmentsInPeople, setInvestmentsInPeople] = useState<string[]>([]);
  const [fiveYearStruggles, setFiveYearStruggles] = useState("");
  const [futureCapabilities, setFutureCapabilities] = useState("");
  const [resourceReallocation, setResourceReallocation] = useState("");
  const [unrealisticExpectations, setUnrealisticExpectations] = useState("");
  const [unproductiveActivities, setUnproductiveActivities] = useState("");
  const [uncomfortableConversations, setUncomfortableConversations] = useState("");
  const [topPriorities, setTopPriorities] = useState<string[]>([]);

  useEffect(() => {
    document.title = "Employee Strategic Survey 2026 — SLCPD";
  }, []);

  const mutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      await apiRequest("POST", "/api/survey", data);
    },
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const steps = [
    {
      title: t.step1Title,
      subtitle: t.step1Subtitle,
      validate: () => roleType !== "" && division !== "" && yearsOfService !== "",
    },
    {
      title: t.step2Title,
      subtitle: t.step2Subtitle,
      validate: () => moraleRating !== "" && retention.trim().length > 0,
    },
    {
      title: t.step3Title,
      subtitle: t.step3Subtitle,
      validate: () => improvement.trim().length > 0 && trainingNeeds.length > 0,
    },
    {
      title: t.step4Title,
      subtitle: t.step4Subtitle,
      validate: () => specialtySquads.length > 0 && investmentsInPeople.length > 0,
    },
    {
      title: t.step5Title,
      subtitle: t.step5Subtitle,
      validate: () => fiveYearStruggles.trim().length > 0,
    },
    {
      title: t.step6Title,
      subtitle: t.step6Subtitle,
      validate: () => true,
    },
    {
      title: t.step7Title,
      subtitle: t.step7Subtitle,
      validate: () => topPriorities.length === 5,
    },
  ];

  const handleSubmit = () => {
    mutation.mutate({
      roleType,
      division,
      yearsOfService,
      moraleRating,
      retention,
      decisionHesitancy: decisionHesitancy || undefined,
      improvement,
      workarounds: workarounds || undefined,
      policyGaps: policyGaps || undefined,
      trainingNeeds,
      specialtySquadRating: specialtySquads.join(", "),
      civilianization,
      systemCoordination,
      diversifiedResponse,
      fiveYearStruggles: fiveYearStruggles || undefined,
      futureCapabilities: futureCapabilities || undefined,
      resourceReallocation: resourceReallocation || undefined,
      unrealisticExpectations: unrealisticExpectations || undefined,
      unproductiveActivities: unproductiveActivities || undefined,
      uncomfortableConversations: uncomfortableConversations || undefined,
      investmentsInPeople,
      topPriorities,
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
            <h1 className="text-3xl font-serif font-bold text-slc-navy mb-4" data-testid="text-survey-submitted">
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

      <main id="main-content">
      <section className="bg-slc-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-slc-blue rounded-full blur-3xl"></div>
          <div className="absolute left-1/4 bottom-0 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 py-12 md:py-16 relative z-10 text-center">
          <div className="flex items-center justify-end mb-4">
            <LanguageToggle lang={lang} setLang={setLang} />
          </div>
          <div className="flex items-center justify-center gap-3 mb-4" aria-hidden="true">
            <Shield className="w-8 h-8 text-slc-gold" />
            <ClipboardList className="w-8 h-8 text-slc-gold" />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-black text-white mb-3" data-testid="text-survey-title">
            {t.surveyTitle}
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            {t.surveySubtitle}
          </p>
          <p className="text-white/40 text-sm mt-3">{t.anonymous}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <div className="flex items-center gap-2 mb-8" role="progressbar" aria-label={`Step ${step + 1} of ${steps.length}`} aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={steps.length}>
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
            <p className="text-slate-500 mb-4">{steps[step].subtitle}</p>
            <p className="text-xs text-slate-400 mb-8">All fields are required unless marked optional.</p>

            {step === 0 && (<>
              <div className="space-y-6">
                <div>
                  <label id="role-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.roleLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
                  <div className="flex gap-3" role="group" aria-labelledby="role-label">
                    {en.roleOptions.map((role, idx) => (
                      <button
                        key={role}
                        type="button"
                        role="radio"
                        aria-checked={roleType === role}
                        onClick={() => setRoleType(role)}
                        className={`flex-1 py-3 px-4 rounded-lg border text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                          roleType === role
                            ? "bg-slc-blue text-white border-slc-blue"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-role-${role.replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t.roleOptions[idx]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label id="division-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.divisionLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
                  <div className="grid sm:grid-cols-2 gap-2" role="group" aria-labelledby="division-label">
                    {en.divisions.map((div, idx) => (
                      <button
                        key={div}
                        type="button"
                        role="radio"
                        aria-checked={division === div}
                        onClick={() => setDivision(div)}
                        className={`text-left px-4 py-3 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                          division === div
                            ? "bg-slc-blue/10 border-slc-blue text-slc-navy font-medium"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-division-${div.substring(0, 15).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t.divisions[idx]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label id="years-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.yearsLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
                  <div className="flex gap-3" role="group" aria-labelledby="years-label">
                    {en.yearsOptions.map((yrs, idx) => (
                      <button
                        key={yrs}
                        type="button"
                        role="radio"
                        aria-checked={yearsOfService === yrs}
                        onClick={() => setYearsOfService(yrs)}
                        className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                          yearsOfService === yrs
                            ? "bg-slc-blue text-white border-slc-blue"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-years-${yrs.replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t.yearsOptions[idx]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <SectionNotes sectionId="int-survey-about-you" sectionLabel="About You" />
            </>)}

            {step === 1 && (<>
              <div className="space-y-8">
                <div>
                  <label id="morale-label" className="block text-sm font-semibold text-slc-navy mb-4">{t.moraleLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
                  <ScaleInput
                    value={moraleRating}
                    onChange={setMoraleRating}
                    lowLabel={t.moraleLow}
                    highLabel={t.moraleHigh}
                    name="morale"
                    label={t.moraleLabel}
                  />
                </div>

                <div>
                  <label htmlFor="decision-hesitancy-input" className="block text-sm font-semibold text-slc-navy mb-3">{t.decisionHesitancyLabel}</label>
                  <Textarea
                    id="decision-hesitancy-input"
                    placeholder={t.decisionHesitancyPlaceholder}
                    value={decisionHesitancy}
                    onChange={(e) => setDecisionHesitancy(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-decision-hesitancy"
                  />
                </div>

                <div>
                  <label htmlFor="retention-input" className="block text-sm font-semibold text-slc-navy mb-3">{t.retentionLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
                  <Textarea
                    id="retention-input"
                    placeholder={t.retentionPlaceholder}
                    value={retention}
                    onChange={(e) => setRetention(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-retention"
                  />
                </div>
              </div>
              <SectionNotes sectionId="int-survey-morale-culture" sectionLabel="Morale & Culture" />
            </>)}

            {step === 2 && (<>
              <div className="space-y-8">
                <div>
                  <label htmlFor="workarounds-input" className="block text-sm font-semibold text-slc-navy mb-3">{t.workaroundsLabel}</label>
                  <Textarea
                    id="workarounds-input"
                    placeholder={t.workaroundsPlaceholder}
                    value={workarounds}
                    onChange={(e) => setWorkarounds(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-workarounds"
                  />
                </div>

                <div>
                  <label htmlFor="policy-gaps-input" className="block text-sm font-semibold text-slc-navy mb-3">{t.policyGapsLabel}</label>
                  <Textarea
                    id="policy-gaps-input"
                    placeholder={t.policyGapsPlaceholder}
                    value={policyGaps}
                    onChange={(e) => setPolicyGaps(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-policy-gaps"
                  />
                </div>

                <div>
                  <label htmlFor="improvement-input" className="block text-sm font-semibold text-slc-navy mb-3">{t.improvementLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
                  <Textarea
                    id="improvement-input"
                    placeholder={t.improvementPlaceholder}
                    value={improvement}
                    onChange={(e) => setImprovement(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-improvement"
                  />
                </div>

                <div>
                  <label id="training-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.trainingLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
                  <CheckboxGroup
                    options={en.trainingOptions}
                    displayOptions={t.trainingOptions}
                    selected={trainingNeeds}
                    onChange={setTrainingNeeds}
                    maxSelections={3}
                    label="training"
                    groupId="training-label"
                    selectUpToText={t.selectUpTo}
                    chosenText={t.chosen}
                  />
                </div>
              </div>
              <SectionNotes sectionId="int-survey-operations-reality" sectionLabel="Operations & Reality" />
            </>)}

            {step === 3 && (<>
              <div className="space-y-8">
                <div>
                  <label id="specialty-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.specialtyLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
                  <CheckboxGroup
                    options={en.specialtyOptions}
                    displayOptions={t.specialtyOptions}
                    selected={specialtySquads}
                    onChange={setSpecialtySquads}
                    maxSelections={3}
                    label="specialty"
                    groupId="specialty-label"
                    selectUpToText={t.selectUpTo}
                    chosenText={t.chosen}
                  />
                </div>

                <div>
                  <label htmlFor="civilianization-input" className="block text-sm font-semibold text-slc-navy mb-3">{t.civilianizationLabel}</label>
                  <Textarea
                    id="civilianization-input"
                    placeholder={t.civilianizationPlaceholder}
                    value={civilianization}
                    onChange={(e) => setCivilianization(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-civilianization"
                  />
                </div>

                <div>
                  <label id="system-coordination-label" className="block text-sm font-semibold text-slc-navy mb-4">{t.systemCoordinationLabel}</label>
                  <ScaleInput
                    value={systemCoordination}
                    onChange={setSystemCoordination}
                    lowLabel={t.systemCoordinationLow}
                    highLabel={t.systemCoordinationHigh}
                    name="system-coordination"
                    label={t.systemCoordinationLabel}
                  />
                </div>

                <div>
                  <label id="diversified-response-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.diversifiedResponseLabel}</label>
                  <div className="flex flex-wrap gap-2" role="group" aria-labelledby="diversified-response-label">
                    {en.diversifiedResponseOptions.map((option: string, idx: number) => (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={diversifiedResponse === option}
                        onClick={() => setDiversifiedResponse(option)}
                        className={`py-3 px-4 rounded-lg border text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                          diversifiedResponse === option
                            ? "bg-slc-blue text-white border-slc-blue"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-diversified-${option.substring(0, 15).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {t.diversifiedResponseOptions[idx]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label id="investment-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.investmentLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
                  <CheckboxGroup
                    options={en.investmentOptions}
                    displayOptions={t.investmentOptions}
                    selected={investmentsInPeople}
                    onChange={setInvestmentsInPeople}
                    maxSelections={3}
                    label="investments"
                    groupId="investment-label"
                    selectUpToText={t.selectUpTo}
                    chosenText={t.chosen}
                  />
                </div>
              </div>
              <SectionNotes sectionId="int-survey-specialty-investments" sectionLabel="Specialty Squads & Investments" />
            </>)}

            {step === 4 && (<>
              <div className="space-y-8">
                <div>
                  <label htmlFor="five-year-struggles-input" className="block text-sm font-semibold text-slc-navy mb-3">{t.fiveYearStrugglesLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
                  <Textarea
                    id="five-year-struggles-input"
                    placeholder={t.fiveYearStrugglesPlaceholder}
                    value={fiveYearStruggles}
                    onChange={(e) => setFiveYearStruggles(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-five-year-struggles"
                  />
                </div>

                <div>
                  <label htmlFor="future-capabilities-input" className="block text-sm font-semibold text-slc-navy mb-3">{t.futureCapabilitiesLabel}</label>
                  <Textarea
                    id="future-capabilities-input"
                    placeholder={t.futureCapabilitiesPlaceholder}
                    value={futureCapabilities}
                    onChange={(e) => setFutureCapabilities(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-future-capabilities"
                  />
                </div>

              </div>
              <SectionNotes sectionId="int-survey-future" sectionLabel="Future of the Department" />
            </>)}

            {step === 5 && (<>
              <div className="space-y-8">
                <div>
                  <label htmlFor="unrealistic-expectations-input" className="block text-sm font-semibold text-slc-navy mb-3">{t.unrealisticExpectationsLabel}</label>
                  <Textarea
                    id="unrealistic-expectations-input"
                    placeholder={t.unrealisticExpectationsPlaceholder}
                    value={unrealisticExpectations}
                    onChange={(e) => setUnrealisticExpectations(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-unrealistic-expectations"
                  />
                </div>

                <div>
                  <label htmlFor="uncomfortable-conversations-input" className="block text-sm font-semibold text-slc-navy mb-3">{t.uncomfortableConversationsLabel}</label>
                  <Textarea
                    id="uncomfortable-conversations-input"
                    placeholder={t.uncomfortableConversationsPlaceholder}
                    value={uncomfortableConversations}
                    onChange={(e) => setUncomfortableConversations(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-uncomfortable-conversations"
                  />
                </div>
              </div>
              <SectionNotes sectionId="int-survey-hard-questions" sectionLabel="Hard Questions" />
            </>)}

            {step === 6 && (<>
              <div className="space-y-6">
                <div>
                  <label id="priorities-label" className="block text-sm font-semibold text-slc-navy mb-3">
                    {t.step7Subtitle}<span className="text-red-500 ml-1" aria-hidden="true">*</span>
                  </label>
                  <CheckboxGroup
                    options={en.priorityOptions}
                    displayOptions={t.priorityOptions}
                    selected={topPriorities}
                    onChange={setTopPriorities}
                    maxSelections={5}
                    label="priorities"
                    groupId="priorities-label"
                    selectUpToText={t.selectUpTo}
                    chosenText={t.chosen}
                  />
                </div>
              </div>
              <SectionNotes sectionId="int-survey-top-priorities" sectionLabel="Top Priorities" />
            </>)}

            {mutation.isError && (
              <div role="alert" aria-live="polite" className="mt-6 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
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
                className="gap-2 focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2"
                data-testid="button-survey-prev"
              >
                <ChevronLeft className="w-4 h-4" /> {t.back}
              </Button>

              {step < steps.length - 1 ? (
                <Button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  disabled={!steps[step].validate()}
                  className="bg-slc-navy hover:bg-slc-navy/90 text-white gap-2 focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2"
                  data-testid="button-survey-next"
                >
                  {t.next} <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!steps[step].validate() || mutation.isPending}
                  className="bg-slc-blue hover:bg-slc-blue/90 text-white gap-2 focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2"
                  data-testid="button-survey-submit"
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
          <SectionNotes sectionId="int-survey-overall" sectionLabel="Overall Internal Survey" />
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
      </main>

      <Footer />
    </div>
  );
}

export default function SurveyInternal() {
  return <SurveyForm />;
}
