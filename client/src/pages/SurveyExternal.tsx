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
  ChevronRight, ChevronLeft, Send, AlertCircle, Users, StickyNote, ChevronUp, ChevronDown, User,
  Building2, Briefcase, Scale, Landmark, Heart,
} from "lucide-react";

const STRATEGY_PASSWORD = "SLCPD2026";

type RoleType = "community" | "business" | "criminal_justice" | "government" | "nonprofit";

const translations = {
  en: {
    passwordTitle: "External Survey 2026",
    passwordSubtitle: "Enter the access code to participate in this survey.",
    passwordPlaceholder: "Enter access code",
    passwordButton: "Access",
    passwordError: "Incorrect access code. Please try again.",

    surveyTitle: "External Survey 2026",
    surveySubtitle: "Your voice matters. Help us build a safer Salt Lake City! This brief survey lets you share what matters most about public safety. Your feedback directly shapes our department's strategy.",
    anonymous: "100% anonymous — your honesty matters",

    roleSelectionTitle: "Tell Us Who You Are",
    roleSelectionSubtitle: "Select the role that best describes you so we can ask the most relevant questions.",
    roleCommunity: "Community Member / Resident",
    roleCommunityDesc: "I live in or frequent Salt Lake City neighborhoods",
    roleBusiness: "Business Owner / Operator / Employee",
    roleBusinessDesc: "I own, operate, or work at a business in Salt Lake City",
    roleCriminalJustice: "Criminal Justice Partner",
    roleCriminalJusticeDesc: "I work in the criminal justice system",
    roleGovernment: "Government Partner",
    roleGovernmentDesc: "I work in a government agency",
    roleNonprofit: "Nonprofit / Advocacy Organization",
    roleNonprofitDesc: "I work with a nonprofit or advocacy group",

    // Community branch
    commStep1Title: "Your Neighborhood",
    commStep1Subtitle: "Help us understand which part of Salt Lake City you're from",
    commStep2Title: "Safety & Responsiveness",
    commStep2Subtitle: "How safe do you feel and how responsive is SLCPD in your area?",
    commStep3Title: "SLCPD Effectiveness",
    commStep3Subtitle: "Where is SLCPD doing well? Select the areas where you feel the department is most effective.",
    commStep4Title: "Crime Concerns & Priorities",
    commStep4Subtitle: "What are the biggest safety issues in your community?",
    commStep5Title: "Your Voice",
    commStep5Subtitle: "What else should SLCPD know to better serve your community?",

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
    commEffectivenessLabel: "Where do you feel SLCPD is most effective? (Select up to 4)",
    crimeProblemsLabel: "What are the top crime problems in your community? (Select up to 3)",
    commPrioritiesLabel: "What should be SLCPD's top priorities going forward? (Select up to 5)",
    betterPreparedLabel: "What public safety challenges do you think will be most important for SLCPD to address in the coming years? (Optional)",
    betterPreparedPlaceholder: "Think about emerging trends, growing concerns, or unmet needs in your community — property crime, mental health crises, youth engagement, traffic safety, homelessness, or anything else you see becoming more important.",
    additionalLabel: "Any additional feedback for the department? (Optional)",
    additionalPlaceholder: "Your neighbors have told us they want more visible officers, better crime prevention, and stronger community partnerships. What else should we know?",

    neighborhoods: ["Avenues", "Capitol Hill", "Central City / Downtown", "East Bench", "East Central", "Fairpark", "Foothill / Sunnyside", "Glendale", "Jordan Meadows", "Liberty Wells", "Marmalade", "Poplar Grove", "Rose Park", "Sugar House", "Westpointe", "Yalecrest", "Other / Outside SLC"],
    commEffectivenessAreas: [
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
    commPriorityOptions: [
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

    // Business branch
    bizStep1Title: "About Your Business",
    bizStep1Subtitle: "Tell us about your business in Salt Lake City",
    bizStep2Title: "Safety & Crime Impact",
    bizStep2Subtitle: "How has crime affected your business and how safe do you feel?",
    bizStep3Title: "SLCPD Effectiveness",
    bizStep3Subtitle: "How well is SLCPD serving the business community?",
    bizStep4Title: "Priorities & Needs",
    bizStep4Subtitle: "What should SLCPD prioritize to better support local businesses?",
    bizStep5Title: "Your Voice",
    bizStep5Subtitle: "Share any additional feedback for SLCPD about serving the business community.",

    businessTypeLabel: "Tell us about your business",
    bizNeighborhoodLabel: "Which neighborhood is your business located in?",
    businessSizeLabel: "How many employees does your business have?",
    yearsInBusinessLabel: "How long has your business been operating?",
    bizSafetyLabel: "How safe do you feel at and around your business?",
    policeVisibilityLabel: "How visible is SLCPD's presence near your business?",
    policeVisibilityLow: "Never See Officers",
    policeVisibilityHigh: "Very Visible",
    crimeImpactLabel: "How has crime impacted your business operations in the past year? (Optional)",
    crimeImpactPlaceholder: "Consider theft, vandalism, employee safety concerns, customer deterrence, increased security costs, or any other impacts on your business.",
    crimeTypesLabel: "What types of crime have affected your business? (Select up to 4)",
    bizResponsivenessLabel: "How responsive is SLCPD when your business reports a crime or concern?",
    bizEffectivenessLabel: "Where do you feel SLCPD is most effective for businesses? (Select up to 4)",
    bizPrioritiesLabel: "What should be SLCPD's top priorities for businesses? (Select up to 5)",
    additionalNeedsLabel: "What specific safety resources or services would most benefit your business?",
    additionalNeedsPlaceholder: "Think about security consultations, crime prevention programs, direct communication channels, business watch groups, or other services that would help.",
    bizAdditionalFeedbackLabel: "Any additional feedback for SLCPD about serving the business community?",
    bizAdditionalFeedbackPlaceholder: "Share what SLCPD is doing well, where they can improve, or ideas for better business-police partnerships.",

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
    bizCrimeTypes: [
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
    bizEffectivenessAreas: [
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
    bizPriorityOptions: [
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

    // Criminal Justice Partner branch
    cjStep1Title: "About You",
    cjStep1Subtitle: "Tell us about your role (optional)",
    cjStep2Title: "Partnership Quality",
    cjStep2Subtitle: "Rate the effectiveness of your partnership with SLCPD",
    cjStep3Title: "Communication & Operations",
    cjStep3Subtitle: "Identify communication gaps and operational improvement areas",
    cjStep4Title: "Strategic Focus & Training",
    cjStep4Subtitle: "Help us prioritize future focus areas and training opportunities",

    organizationNameLabel: "Organization name (optional)",
    roleTitleLabel: "Your role category",
    roleCategoryOptions: ["Front-line worker", "Middle management", "Executive team", "Board member", "Other"],
    roleTitleDetailLabel: "If you'd like to provide more detail about your role (optional):",

    cjOverallLabel: "Overall partnership effectiveness",
    cjOverallLow: "Very Ineffective",
    cjOverallHigh: "Very Effective",
    cjCommunicationLabel: "Communication effectiveness",
    cjCommunicationLow: "Very Ineffective",
    cjCommunicationHigh: "Very Effective",
    cjReportQualityLabel: "Report/investigation quality",
    cjReportQualityLow: "Poor",
    cjReportQualityHigh: "Excellent",
    cjMultiAgencyLabel: "Multi-agency coordination",
    cjMultiAgencyLow: "Very Ineffective",
    cjMultiAgencyHigh: "Very Effective",

    cjCommGapsLabel: "Where do communication gaps most commonly occur? (Select all that apply)",
    cjCommGaps: [
      "Case follow-up",
      "Report clarity/completeness",
      "Officer availability for court",
      "Evidence submission",
      "Warrants/probable cause documentation",
      "Interagency coordination",
      "Critical incident communication",
      "Victim notification",
    ],
    cjOpsImprovementLabel: "What operational areas need the most improvement? (Select up to 3)",
    cjOpsImprovements: [
      "Case processing efficiency",
      "Evidence handling procedures",
      "Court preparation and testimony",
      "Warrant coordination",
      "Information sharing between agencies",
      "Behavioral health case coordination",
      "Juvenile case processing",
      "Technology/digital evidence capabilities",
    ],
    cjTrendsLabel: "What emerging trends should SLCPD prioritize over the next 3–5 years? (Select top 3)",
    cjTrends: [
      "Violent crime",
      "Property crime",
      "Drug-related crime",
      "Behavioral health/mental health response",
      "Homelessness-related issues",
      "Repeat offenders",
      "Juvenile crime",
      "Technology/digital evidence",
      "Victim support and services",
      "Community trust",
      "Domestic violence",
    ],
    cjTrainingLabel: "What joint training opportunities would benefit both agencies? (Select all that apply)",
    cjTraining: [
      "Report writing/case preparation",
      "Legal updates",
      "Evidence collection/handling",
      "Testifying in court",
      "Behavioral health response",
      "Trauma-informed response",
      "Interagency coordination protocols",
      "Digital evidence processing",
    ],
    cjTrendsOtherLabel: "Other emerging trends (Optional)",
    cjTrendsOtherPlaceholder: "Describe any other emerging trends...",
    cjImpactfulChangeLabel: "What single change by SLCPD would have the greatest positive impact on the justice system? (Optional)",
    cjImpactfulChangePlaceholder: "Describe the most impactful change SLCPD could make...",
    cjAdditionalLabel: "Any additional feedback? (Optional)",
    cjAdditionalPlaceholder: "Share any other thoughts for SLCPD leadership...",

    // Government Partner branch
    govStep1Title: "About You",
    govStep1Subtitle: "Tell us about your role (optional)",
    govStep2Title: "Partnership Quality",
    govStep2Subtitle: "Rate the effectiveness of interagency coordination with SLCPD",
    govStep3Title: "Coordination & Gaps",
    govStep3Subtitle: "Identify coordination gaps and areas of excellence",
    govStep4Title: "Strategic Focus",
    govStep4Subtitle: "Help us prioritize future strategic directions",

    govOverallLabel: "Overall interagency coordination effectiveness",
    govOverallLow: "Very Ineffective",
    govOverallHigh: "Very Effective",
    govCommunicationLabel: "Communication between agencies",
    govCommunicationLow: "Very Ineffective",
    govCommunicationHigh: "Very Effective",
    govDataSharingLabel: "Data sharing and reporting quality",
    govDataSharingLow: "Poor",
    govDataSharingHigh: "Excellent",
    govMultiDeptLabel: "Multi-department coordination on public safety",
    govMultiDeptLow: "Very Ineffective",
    govMultiDeptHigh: "Very Effective",

    govCoordGapsLabel: "Where do coordination gaps most commonly occur? (Select all that apply)",
    govCoordGaps: [
      "Policy alignment",
      "Resource sharing",
      "Data/information exchange",
      "Public communication consistency",
      "Budget/funding coordination",
      "Emergency response protocols",
      "Community engagement alignment",
      "Legislative/regulatory compliance",
    ],
    govExcelsLabel: "Where does SLCPD excel? (Select up to 4)",
    govExcels: [
      "Emergency response",
      "Community engagement",
      "Crime reduction strategies",
      "Interagency task forces",
      "Public communication",
      "Youth programs",
      "Traffic safety",
      "Data-driven policing",
      "Victim services",
      "Transparency and accountability",
    ],
    govPrioritiesLabel: "What should be the strategic priorities for the next 3–5 years? (Select top 3)",
    govPriorities: [
      "Violent crime reduction",
      "Homelessness and public safety",
      "Behavioral health integration",
      "Community trust building",
      "Technology modernization",
      "Workforce development",
      "Traffic safety",
      "Youth crime prevention",
      "Domestic violence response",
      "Data sharing infrastructure",
      "Environmental crimes",
    ],
    govPrioritiesOtherLabel: "Other priorities not listed above? (Optional)",
    govPrioritiesOtherPlaceholder: "Describe any other strategic priorities...",
    govImpactfulChangeLabel: "What single change by SLCPD would most improve government collaboration? (Optional)",
    govImpactfulChangePlaceholder: "Describe the most impactful change for interagency collaboration...",
    govAdditionalLabel: "Any additional feedback? (Optional)",
    govAdditionalPlaceholder: "Share any other thoughts for SLCPD leadership...",

    // Nonprofit branch
    npStep1Title: "About Your Organization",
    npStep1Subtitle: "Tell us about your organization (optional)",
    npStep2Title: "Partnership Quality",
    npStep2Subtitle: "Rate the effectiveness of collaboration with SLCPD",
    npStep3Title: "Community Impact",
    npStep3Subtitle: "Help us understand where SLCPD can better support communities",
    npStep4Title: "Strategic Priorities",
    npStep4Subtitle: "Help us prioritize police-community relations improvements",

    npOverallLabel: "Overall collaborative efforts",
    npOverallLow: "Very Ineffective",
    npOverallHigh: "Very Effective",
    npCommunicationLabel: "Communication with your organization",
    npCommunicationLow: "Very Ineffective",
    npCommunicationHigh: "Very Effective",
    npResponsivenessLabel: "Responsiveness to meet community needs",
    npResponsivenessLow: "Very Ineffective",
    npResponsivenessHigh: "Very Effective",
    npCoordinationLabel: "Coordination for the clients/populations your agency serves",
    npCoordinationLow: "Very Ineffective",
    npCoordinationHigh: "Very Effective",

    npSupportLabel: "Where could SLCPD better support communities? (Select all that apply)",
    npSupportAreas: [
      "Behavioral health crisis response",
      "Homelessness outreach coordination",
      "Domestic violence response / domestic violence solutions",
      "Crime victim support",
      "Youth intervention / youth prevention programs",
      "Immigrant/refugee community relations",
      "Re-entry support coordination",
      "Substance abuse intervention",
      "Cultural competency",
      "Language access services",
    ],
    npEffectiveLabel: "Where is SLCPD currently effective? (Select up to 4)",
    npEffectiveAreas: [
      "Crisis intervention",
      "Community meetings/engagement",
      "Providing support to victims",
      "Youth programs",
      "Neighborhood safety",
      "Transparency",
      "Training and professionalism",
      "Cultural awareness",
      "Trauma-informed practices",
      "Responsiveness to vulnerable populations",
    ],
    npPrioritiesLabel: "What should be the top priorities for police-community relations? (Select top 3)",
    npPriorities: [
      "De-escalation and crisis response",
      "Alternative response models (co-responder, etc.)",
      "Community-based prevention programs",
      "Identifying new, innovative solutions to crime",
      "Officer training on cultural competency",
      "Mental health and substance abuse partnerships",
      "Youth engagement and mentorship",
      "Immigrant community trust building",
      "Transparency, accountability, and review of use-of-force events",
      "Victim services expansion",
    ],
    npImpactfulChangeLabel1: "What single change by SLCPD would most benefit the clients you help?",
    npImpactfulChangePlaceholder1: "Think about the people and communities your organization serves...",
    npImpactfulChangeLabel2: "What change(s) would most help you achieve your agency's goals?",
    npImpactfulChangePlaceholder2: "Think about what would make your organization's partnership with SLCPD more effective...",
    npPrioritiesOtherLabel: "Other priority not listed above? (Optional)",
    npPrioritiesOtherPlaceholder: "Describe any other priority...",
    npValuesLabel: "How well does the police department show empathy and respect while serving your agency and/or clients?",
    npValuesLow: "Very Poorly",
    npValuesHigh: "Very Well",
    npAdditionalLabel: "Any additional feedback? (Optional)",
    npAdditionalPlaceholder: "Share any other thoughts for SLCPD leadership...",

    selectUpTo: "Select up to",
    selectAll: "Select all that apply",
    chosen: "chosen",

    back: "Back",
    next: "Next",
    submit: "Submit Survey",
    stepOf: "of",
    step: "Step",

    thankYouTitle: "Thank You for Your Feedback",
    thankYouMessage: "Your response has been recorded. Your feedback directly shapes SLCPD's 2026 Strategic Plan, identifies safety priorities, and strengthens partnerships.",
    thankYouNote: "Survey results will be reviewed by SLCPD leadership as part of the department's strategic planning process. All responses are anonymous and will be reported in aggregate only.",

    submitError: "There was an error submitting your response. Please try again.",

    footerNote: "\"Protecting Utah's Capital City by Serving with Strength and Purpose\"",

  },
  es: {
    passwordTitle: "Encuesta Externa 2026",
    passwordSubtitle: "Ingrese el código de acceso para participar en esta encuesta.",
    passwordPlaceholder: "Ingrese el código de acceso",
    passwordButton: "Acceder",
    passwordError: "Código de acceso incorrecto. Por favor, intente de nuevo.",

    surveyTitle: "Encuesta Externa 2026",
    surveySubtitle: "Su voz importa. ¡Ayúdenos a construir una Salt Lake City más segura! Esta breve encuesta le permite compartir lo que más importa sobre la seguridad pública. Sus comentarios dan forma directa a la estrategia de nuestro departamento.",
    anonymous: "100% anónimo — su honestidad importa",

    roleSelectionTitle: "Díganos Quién Es Usted",
    roleSelectionSubtitle: "Seleccione el rol que mejor lo describe para que podamos hacer las preguntas más relevantes.",
    roleCommunity: "Miembro de la Comunidad / Residente",
    roleCommunityDesc: "Vivo en o frecuento los vecindarios de Salt Lake City",
    roleBusiness: "Dueño / Operador / Empleado de Negocio",
    roleBusinessDesc: "Soy dueño, opero o trabajo en un negocio en Salt Lake City",
    roleCriminalJustice: "Socio de Justicia Penal",
    roleCriminalJusticeDesc: "Trabajo en el sistema de justicia penal",
    roleGovernment: "Socio Gubernamental",
    roleGovernmentDesc: "Trabajo en una agencia gubernamental",
    roleNonprofit: "Organización Sin Fines de Lucro / Defensa",
    roleNonprofitDesc: "Trabajo con un grupo sin fines de lucro o de defensa",

    commStep1Title: "Su Vecindario",
    commStep1Subtitle: "Ayúdenos a comprender de qué parte de Salt Lake City es usted",
    commStep2Title: "Seguridad y Capacidad de Respuesta",
    commStep2Subtitle: "¿Qué tan seguro se siente y qué tan receptivo es SLCPD en su área?",
    commStep3Title: "Efectividad de SLCPD",
    commStep3Subtitle: "¿Dónde está haciendo un buen trabajo SLCPD? Seleccione las áreas donde considera que el departamento es más efectivo.",
    commStep4Title: "Preocupaciones de Crimen y Prioridades",
    commStep4Subtitle: "¿Cuáles son los mayores problemas de seguridad en su comunidad?",
    commStep5Title: "Su Voz",
    commStep5Subtitle: "¿Qué más debería saber SLCPD para servir mejor a su comunidad?",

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
    commEffectivenessLabel: "¿Dónde considera que SLCPD es más efectivo? (Seleccione hasta 4)",
    crimeProblemsLabel: "¿Cuáles son los principales problemas de crimen en su comunidad? (Seleccione hasta 3)",
    commPrioritiesLabel: "¿Cuáles deberían ser las principales prioridades de SLCPD en el futuro? (Seleccione hasta 5)",
    betterPreparedLabel: "¿Qué desafíos de seguridad pública cree que serán más importantes para que SLCPD aborde en los próximos años? (Opcional)",
    betterPreparedPlaceholder: "Piense en tendencias emergentes, preocupaciones crecientes o necesidades no satisfechas en su comunidad — delitos contra la propiedad, crisis de salud mental, participación juvenil, seguridad vial, personas sin hogar o cualquier otra cosa que vea que se vuelve más importante.",
    additionalLabel: "¿Algún comentario adicional para el departamento? (Opcional)",
    additionalPlaceholder: "Sus vecinos nos han dicho que quieren más oficiales visibles, mejor prevención del crimen y asociaciones comunitarias más fuertes. ¿Qué más deberíamos saber?",

    neighborhoods: ["Avenues", "Capitol Hill", "Central City / Downtown", "East Bench", "East Central", "Fairpark", "Foothill / Sunnyside", "Glendale", "Jordan Meadows", "Liberty Wells", "Marmalade", "Poplar Grove", "Rose Park", "Sugar House", "Westpointe", "Yalecrest", "Otro / Fuera de SLC"],
    commEffectivenessAreas: [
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
    commPriorityOptions: [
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

    bizStep1Title: "Sobre Su Negocio",
    bizStep1Subtitle: "Cuéntenos sobre su negocio en Salt Lake City",
    bizStep2Title: "Seguridad e Impacto del Crimen",
    bizStep2Subtitle: "¿Cómo ha afectado el crimen a su negocio y qué tan seguro se siente?",
    bizStep3Title: "Efectividad de SLCPD",
    bizStep3Subtitle: "¿Qué tan bien está sirviendo SLCPD a la comunidad empresarial?",
    bizStep4Title: "Prioridades y Necesidades",
    bizStep4Subtitle: "¿Qué debería priorizar SLCPD para apoyar mejor a los negocios locales?",
    bizStep5Title: "Su Voz",
    bizStep5Subtitle: "Comparta cualquier comentario adicional para SLCPD sobre el servicio a la comunidad empresarial.",

    businessTypeLabel: "Cuéntenos sobre su negocio",
    bizNeighborhoodLabel: "¿En qué vecindario se encuentra su negocio?",
    businessSizeLabel: "¿Cuántos empleados tiene su negocio?",
    yearsInBusinessLabel: "¿Cuánto tiempo ha estado operando su negocio?",
    bizSafetyLabel: "¿Qué tan seguro se siente en y alrededor de su negocio?",
    policeVisibilityLabel: "¿Qué tan visible es la presencia de SLCPD cerca de su negocio?",
    policeVisibilityLow: "Nunca Veo Oficiales",
    policeVisibilityHigh: "Muy Visible",
    crimeImpactLabel: "¿Cómo ha impactado el crimen las operaciones de su negocio en el último año? (Opcional)",
    crimeImpactPlaceholder: "Considere robos, vandalismo, preocupaciones de seguridad de empleados, disuasión de clientes, costos de seguridad aumentados u otros impactos en su negocio.",
    crimeTypesLabel: "¿Qué tipos de crimen han afectado su negocio? (Seleccione hasta 4)",
    bizResponsivenessLabel: "¿Qué tan receptivo es SLCPD cuando su negocio reporta un crimen o preocupación?",
    bizEffectivenessLabel: "¿Dónde considera que SLCPD es más efectivo para los negocios? (Seleccione hasta 4)",
    bizPrioritiesLabel: "¿Cuáles deberían ser las principales prioridades de SLCPD para los negocios? (Seleccione hasta 5)",
    additionalNeedsLabel: "¿Qué recursos o servicios de seguridad específicos beneficiarían más a su negocio?",
    additionalNeedsPlaceholder: "Piense en consultas de seguridad, programas de prevención del crimen, canales de comunicación directa, grupos de vigilancia empresarial u otros servicios que ayudarían.",
    bizAdditionalFeedbackLabel: "¿Algún comentario adicional para SLCPD sobre el servicio a la comunidad empresarial?",
    bizAdditionalFeedbackPlaceholder: "Comparta lo que SLCPD está haciendo bien, dónde pueden mejorar o ideas para mejores asociaciones entre negocios y policía.",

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
    bizCrimeTypes: [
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
    bizEffectivenessAreas: [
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
    bizPriorityOptions: [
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

    cjStep1Title: "Sobre Usted",
    cjStep1Subtitle: "Cuéntenos sobre su rol (opcional)",
    cjStep2Title: "Calidad de la Asociación",
    cjStep2Subtitle: "Califique la efectividad de su asociación con SLCPD",
    cjStep3Title: "Comunicación y Operaciones",
    cjStep3Subtitle: "Identifique brechas de comunicación y áreas de mejora operativa",
    cjStep4Title: "Enfoque Estratégico y Capacitación",
    cjStep4Subtitle: "Ayúdenos a priorizar áreas de enfoque y oportunidades de capacitación futuras",

    organizationNameLabel: "Nombre de la organización (opcional)",
    roleTitleLabel: "Su categoría de rol",
    roleCategoryOptions: ["Trabajador de primera línea", "Gerencia intermedia", "Equipo ejecutivo", "Miembro de junta directiva", "Otro"],
    roleTitleDetailLabel: "Si desea proporcionar más detalles sobre su rol (opcional):",

    cjOverallLabel: "Efectividad general de la asociación",
    cjOverallLow: "Muy Inefectivo",
    cjOverallHigh: "Muy Efectivo",
    cjCommunicationLabel: "Efectividad de la comunicación",
    cjCommunicationLow: "Muy Inefectivo",
    cjCommunicationHigh: "Muy Efectivo",
    cjReportQualityLabel: "Calidad de reportes/investigaciones",
    cjReportQualityLow: "Deficiente",
    cjReportQualityHigh: "Excelente",
    cjMultiAgencyLabel: "Coordinación multi-agencia",
    cjMultiAgencyLow: "Muy Inefectivo",
    cjMultiAgencyHigh: "Muy Efectivo",

    cjCommGapsLabel: "¿Dónde ocurren más comúnmente las brechas de comunicación? (Seleccione todas las que apliquen)",
    cjCommGaps: [
      "Seguimiento de casos",
      "Claridad/completitud de reportes",
      "Disponibilidad de oficiales para el tribunal",
      "Envío de evidencia",
      "Documentación de órdenes/causa probable",
      "Coordinación interagencial",
      "Comunicación de incidentes críticos",
      "Notificación a víctimas",
    ],
    cjOpsImprovementLabel: "¿Qué áreas operativas necesitan más mejora? (Seleccione hasta 3)",
    cjOpsImprovements: [
      "Eficiencia en procesamiento de casos",
      "Procedimientos de manejo de evidencia",
      "Preparación y testimonio en tribunal",
      "Coordinación de órdenes judiciales",
      "Intercambio de información entre agencias",
      "Coordinación de casos de salud conductual",
      "Procesamiento de casos juveniles",
      "Capacidades de tecnología/evidencia digital",
    ],
    cjTrendsLabel: "¿Qué tendencias emergentes debería priorizar SLCPD en los próximos 3–5 años? (Seleccione las 3 principales)",
    cjTrends: [
      "Crimen violento",
      "Crimen contra la propiedad",
      "Crimen relacionado con drogas",
      "Respuesta de salud conductual/mental",
      "Problemas relacionados con la falta de vivienda",
      "Infractores reincidentes",
      "Crimen juvenil",
      "Tecnología/evidencia digital",
      "Apoyo y servicios a víctimas",
      "Confianza comunitaria",
      "Violencia doméstica",
    ],
    cjTrainingLabel: "¿Qué oportunidades de capacitación conjunta beneficiarían a ambas agencias? (Seleccione todas las que apliquen)",
    cjTraining: [
      "Redacción de reportes/preparación de casos",
      "Actualizaciones legales",
      "Recolección/manejo de evidencia",
      "Testimonio en tribunal",
      "Respuesta de salud conductual",
      "Respuesta informada por trauma",
      "Protocolos de coordinación interagencial",
      "Procesamiento de evidencia digital",
    ],
    cjTrendsOtherLabel: "Otras tendencias emergentes (Opcional)",
    cjTrendsOtherPlaceholder: "Describa cualquier otra tendencia emergente...",
    cjImpactfulChangeLabel: "¿Qué cambio único de SLCPD tendría el mayor impacto positivo en el sistema de justicia? (Opcional)",
    cjImpactfulChangePlaceholder: "Describa el cambio más impactante que SLCPD podría hacer...",
    cjAdditionalLabel: "¿Algún comentario adicional? (Opcional)",
    cjAdditionalPlaceholder: "Comparta cualquier otro pensamiento para el liderazgo de SLCPD...",

    govStep1Title: "Sobre Usted",
    govStep1Subtitle: "Cuéntenos sobre su rol (opcional)",
    govStep2Title: "Calidad de la Asociación",
    govStep2Subtitle: "Califique la efectividad de la coordinación interagencial con SLCPD",
    govStep3Title: "Coordinación y Brechas",
    govStep3Subtitle: "Identifique brechas de coordinación y áreas de excelencia",
    govStep4Title: "Enfoque Estratégico",
    govStep4Subtitle: "Ayúdenos a priorizar direcciones estratégicas futuras",

    govOverallLabel: "Efectividad general de coordinación interagencial",
    govOverallLow: "Muy Ineficaz",
    govOverallHigh: "Muy Eficaz",
    govCommunicationLabel: "Comunicación entre agencias",
    govCommunicationLow: "Muy Ineficaz",
    govCommunicationHigh: "Muy Eficaz",
    govDataSharingLabel: "Calidad de intercambio de datos y reportes",
    govDataSharingLow: "Pobre",
    govDataSharingHigh: "Excelente",
    govMultiDeptLabel: "Coordinación multi-departamental en seguridad pública",
    govMultiDeptLow: "Muy Ineficaz",
    govMultiDeptHigh: "Muy Eficaz",

    govCoordGapsLabel: "¿Dónde ocurren más comúnmente las brechas de coordinación? (Seleccione todas las que apliquen)",
    govCoordGaps: [
      "Alineación de políticas",
      "Compartir recursos",
      "Intercambio de datos/información",
      "Consistencia en comunicación pública",
      "Coordinación de presupuesto/financiamiento",
      "Protocolos de respuesta de emergencia",
      "Alineación de participación comunitaria",
      "Cumplimiento legislativo/regulatorio",
    ],
    govExcelsLabel: "¿Dónde sobresale SLCPD? (Seleccione hasta 4)",
    govExcels: [
      "Respuesta de emergencia",
      "Participación comunitaria",
      "Estrategias de reducción del crimen",
      "Fuerzas de tarea interagenciales",
      "Comunicación pública",
      "Programas juveniles",
      "Seguridad vial",
      "Vigilancia basada en datos",
      "Servicios a víctimas",
      "Transparencia y rendición de cuentas",
    ],
    govPrioritiesLabel: "¿Cuáles deberían ser las prioridades estratégicas para los próximos 3–5 años? (Seleccione las 3 principales)",
    govPriorities: [
      "Reducción del crimen violento",
      "Falta de vivienda y seguridad pública",
      "Integración de salud conductual",
      "Construcción de confianza comunitaria",
      "Modernización tecnológica",
      "Desarrollo de la fuerza laboral",
      "Seguridad vial",
      "Prevención del crimen juvenil",
      "Respuesta a la violencia doméstica",
      "Infraestructura de intercambio de datos",
      "Crímenes ambientales",
    ],
    govPrioritiesOtherLabel: "¿Otras prioridades no listadas arriba? (Opcional)",
    govPrioritiesOtherPlaceholder: "Describa cualquier otra prioridad estratégica...",
    govImpactfulChangeLabel: "¿Qué cambio único de SLCPD mejoraría más la colaboración gubernamental? (Opcional)",
    govImpactfulChangePlaceholder: "Describa el cambio más impactante para la colaboración interagencial...",
    govAdditionalLabel: "¿Algún comentario adicional? (Opcional)",
    govAdditionalPlaceholder: "Comparta cualquier otro pensamiento para el liderazgo de SLCPD...",

    npStep1Title: "Sobre Su Organización",
    npStep1Subtitle: "Cuéntenos sobre su organización (opcional)",
    npStep2Title: "Calidad de la Asociación",
    npStep2Subtitle: "Califique la efectividad de la colaboración con SLCPD",
    npStep3Title: "Impacto Comunitario",
    npStep3Subtitle: "Ayúdenos a entender dónde SLCPD puede apoyar mejor a las comunidades",
    npStep4Title: "Prioridades Estratégicas",
    npStep4Subtitle: "Ayúdenos a priorizar mejoras en las relaciones policía-comunidad",

    npOverallLabel: "Esfuerzos colaborativos generales",
    npOverallLow: "Muy Ineficaz",
    npOverallHigh: "Muy Eficaz",
    npCommunicationLabel: "Comunicación con su organización",
    npCommunicationLow: "Muy Ineficaz",
    npCommunicationHigh: "Muy Eficaz",
    npResponsivenessLabel: "Capacidad de respuesta para satisfacer las necesidades comunitarias",
    npResponsivenessLow: "Muy Ineficaz",
    npResponsivenessHigh: "Muy Eficaz",
    npCoordinationLabel: "Coordinación para los clientes/poblaciones que atiende su agencia",
    npCoordinationLow: "Muy Ineficaz",
    npCoordinationHigh: "Muy Eficaz",

    npSupportLabel: "¿Dónde podría SLCPD apoyar mejor a las comunidades? (Seleccione todas las que apliquen)",
    npSupportAreas: [
      "Respuesta a crisis de salud conductual",
      "Coordinación de alcance a personas sin hogar",
      "Respuesta a violencia doméstica / soluciones de violencia doméstica",
      "Apoyo a víctimas del crimen",
      "Programas de intervención / prevención juvenil",
      "Relaciones con comunidades inmigrantes/refugiadas",
      "Coordinación de apoyo para reintegración",
      "Intervención por abuso de sustancias",
      "Competencia cultural",
      "Servicios de acceso lingüístico",
    ],
    npEffectiveLabel: "¿Dónde es actualmente efectivo SLCPD? (Seleccione hasta 4)",
    npEffectiveAreas: [
      "Intervención en crisis",
      "Reuniones/participación comunitaria",
      "Brindar apoyo a las víctimas",
      "Programas juveniles",
      "Seguridad del vecindario",
      "Transparencia",
      "Capacitación y profesionalismo",
      "Conciencia cultural",
      "Prácticas informadas por el trauma",
      "Capacidad de respuesta a poblaciones vulnerables",
    ],
    npPrioritiesLabel: "¿Cuáles deberían ser las principales prioridades para las relaciones policía-comunidad? (Seleccione las 3 principales)",
    npPriorities: [
      "Desescalamiento y respuesta a crisis",
      "Modelos de respuesta alternativa (co-respondedor, etc.)",
      "Programas de prevención basados en la comunidad",
      "Identificar soluciones nuevas e innovadoras al crimen",
      "Capacitación de oficiales en competencia cultural",
      "Asociaciones de salud mental y abuso de sustancias",
      "Participación y mentoría juvenil",
      "Construcción de confianza con comunidades inmigrantes",
      "Transparencia, rendición de cuentas y revisión de eventos de uso de la fuerza",
      "Expansión de servicios a víctimas",
    ],
    npImpactfulChangeLabel1: "¿Qué cambio único de SLCPD beneficiaría más a los clientes que usted ayuda?",
    npImpactfulChangePlaceholder1: "Piense en las personas y comunidades que su organización atiende...",
    npImpactfulChangeLabel2: "¿Qué cambio(s) ayudarían más a lograr los objetivos de su agencia?",
    npImpactfulChangePlaceholder2: "Piense en qué haría más efectiva la asociación de su organización con SLCPD...",
    npPrioritiesOtherLabel: "¿Otra prioridad no listada arriba? (Opcional)",
    npPrioritiesOtherPlaceholder: "Describa cualquier otra prioridad...",
    npValuesLabel: "¿Qué tan bien demuestra el departamento de policía empatía y respeto al servir a su agencia y/o clientes?",
    npValuesLow: "Muy Mal",
    npValuesHigh: "Muy Bien",
    npAdditionalLabel: "¿Algún comentario adicional? (Opcional)",
    npAdditionalPlaceholder: "Comparta cualquier otro pensamiento para el liderazgo de SLCPD...",

    selectUpTo: "Seleccione hasta",
    selectAll: "Seleccione todas las que apliquen",
    chosen: "elegidos",

    back: "Atrás",
    next: "Siguiente",
    submit: "Enviar Encuesta",
    stepOf: "de",
    step: "Paso",

    thankYouTitle: "Gracias por Sus Comentarios",
    thankYouMessage: "Su respuesta ha sido registrada. Sus comentarios dan forma directa al Plan Estratégico 2026 de SLCPD, identifican prioridades de seguridad y fortalecen asociaciones.",
    thankYouNote: "Los resultados de la encuesta serán revisados por el liderazgo de SLCPD como parte del proceso de planificación estratégica del departamento. Todas las respuestas son anónimas y se informarán solo de forma agregada.",

    submitError: "Hubo un error al enviar su respuesta. Por favor, intente de nuevo.",

    footerNote: "\"Protegiendo la Capital de Utah Sirviendo con Fuerza y Propósito\"",

  },
};

const en = translations.en;

function LanguageToggle({ lang, setLang }: { lang: 'en' | 'es'; setLang: (l: 'en' | 'es') => void }) {
  return (
    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full p-1.5 border border-white/30 shadow-lg">
      <button data-testid="button-lang-en" onClick={() => setLang('en')} aria-label="Switch to English" className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'en' ? 'bg-white text-slc-navy shadow-md' : 'text-white hover:text-white hover:bg-white/10'}`}>English</button>
      <button data-testid="button-lang-es" onClick={() => setLang('es')} aria-label="Switch to Spanish" className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'es' ? 'bg-white text-slc-navy shadow-md' : 'text-white hover:text-white hover:bg-white/10'}`}>Español</button>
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
              <button data-testid="button-lang-en" onClick={() => setLang('en')} aria-label="Switch to English" className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'en' ? 'bg-slc-navy text-white shadow-md' : 'text-slc-navy/50 hover:text-slc-navy'}`}>English</button>
              <button data-testid="button-lang-es" onClick={() => setLang('es')} aria-label="Switch to Spanish" className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${lang === 'es' ? 'bg-slc-navy text-white shadow-md' : 'text-slc-navy/50 hover:text-slc-navy'}`}>Español</button>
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
                aria-label={showPassword ? "Hide password" : "Show password"}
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
            <p className="text-red-500 text-sm mt-3 font-medium" role="alert" data-testid="text-ext-survey-password-error">{t.passwordError}</p>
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
  groupId,
}: {
  options: string[];
  displayOptions: string[];
  selected: string[];
  onChange: (val: string[]) => void;
  maxSelections?: number;
  label?: string;
  selectUpToText?: string;
  chosenText?: string;
  groupId?: string;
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
  label,
}: {
  value: string;
  onChange: (val: string) => void;
  lowLabel: string;
  highLabel: string;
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
            aria-label={`${n} out of 10`}
            onClick={() => onChange(String(n))}
            className={`flex-1 py-3 rounded-lg border text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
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
        aria-expanded={isOpen}
        aria-controls={`notes-panel-${sectionId}`}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slc-blue transition-colors"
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

  useEffect(() => {
    document.title = "Community Survey 2026 — SLCPD";
  }, []);
  const [submitted, setSubmitted] = useState(false);
  const [selectedRole, setSelectedRole] = useState<RoleType | null>(null);

  const [commNeighborhood, setCommNeighborhood] = useState("");
  const [commSafetyRating, setCommSafetyRating] = useState("");
  const [commSafetyImproved, setCommSafetyImproved] = useState("");
  const [commResponsivenessRating, setCommResponsivenessRating] = useState("");
  const [commStaffingAdequacy, setCommStaffingAdequacy] = useState("");
  const [commEffectivenessAreas, setCommEffectivenessAreas] = useState<string[]>([]);
  const [commTopCrimeProblems, setCommTopCrimeProblems] = useState<string[]>([]);
  const [commTopPriorities, setCommTopPriorities] = useState<string[]>([]);
  const [commBetterPrepared, setCommBetterPrepared] = useState("");
  const [commAdditionalFeedback, setCommAdditionalFeedback] = useState("");

  const [bizBusinessType, setBizBusinessType] = useState("");
  const [bizNeighborhood, setBizNeighborhood] = useState("");
  const [bizBusinessSize, setBizBusinessSize] = useState("");
  const [bizYearsInBusiness, setBizYearsInBusiness] = useState("");
  const [bizSafetyRating, setBizSafetyRating] = useState("");
  const [bizPoliceVisibilityRating, setBizPoliceVisibilityRating] = useState("");
  const [bizCrimeImpact, setBizCrimeImpact] = useState("");
  const [bizCrimeTypes, setBizCrimeTypes] = useState<string[]>([]);
  const [bizResponsivenessRating, setBizResponsivenessRating] = useState("");
  const [bizEffectivenessAreas, setBizEffectivenessAreas] = useState<string[]>([]);
  const [bizTopPriorities, setBizTopPriorities] = useState<string[]>([]);
  const [bizAdditionalNeeds, setBizAdditionalNeeds] = useState("");
  const [bizAdditionalFeedback, setBizAdditionalFeedback] = useState("");

  const [partnerOrgName, setPartnerOrgName] = useState("");
  const [partnerRoleCategory, setPartnerRoleCategory] = useState("");
  const [partnerRoleDetail, setPartnerRoleDetail] = useState("");
  const [partnerRating1, setPartnerRating1] = useState("");
  const [partnerRating2, setPartnerRating2] = useState("");
  const [partnerRating3, setPartnerRating3] = useState("");
  const [partnerRating4, setPartnerRating4] = useState("");

  const [cjCommGaps, setCjCommGaps] = useState<string[]>([]);
  const [cjOpsImprovements, setCjOpsImprovements] = useState<string[]>([]);
  const [cjTrends, setCjTrends] = useState<string[]>([]);
  const [cjTraining, setCjTraining] = useState<string[]>([]);
  const [cjTrendsOther, setCjTrendsOther] = useState("");
  const [cjImpactfulChange, setCjImpactfulChange] = useState("");
  const [cjAdditionalFeedback, setCjAdditionalFeedback] = useState("");

  const [govCoordGaps, setGovCoordGaps] = useState<string[]>([]);
  const [govExcels, setGovExcels] = useState<string[]>([]);
  const [govPriorities, setGovPriorities] = useState<string[]>([]);
  const [govPrioritiesOther, setGovPrioritiesOther] = useState("");
  const [govImpactfulChange, setGovImpactfulChange] = useState("");
  const [govAdditionalFeedback, setGovAdditionalFeedback] = useState("");

  const [npSupportAreas, setNpSupportAreas] = useState<string[]>([]);
  const [npEffectiveAreas, setNpEffectiveAreas] = useState<string[]>([]);
  const [npPriorities, setNpPriorities] = useState<string[]>([]);
  const [npPrioritiesOther, setNpPrioritiesOther] = useState("");
  const [npImpactfulChange1, setNpImpactfulChange1] = useState("");
  const [npImpactfulChange2, setNpImpactfulChange2] = useState("");
  const [npValuesRating, setNpValuesRating] = useState("");
  const [npAdditionalFeedback, setNpAdditionalFeedback] = useState("");

  const surveyMutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      await apiRequest("POST", "/api/survey-external", data);
    },
    onSuccess: () => setSubmitted(true),
  });

  const activeMutation = surveyMutation;

  const roleSteps: Record<RoleType, { title: string; subtitle: string; validate: () => boolean }[]> = {
    community: [
      { title: t.commStep1Title, subtitle: t.commStep1Subtitle, validate: () => commNeighborhood !== "" },
      { title: t.commStep2Title, subtitle: t.commStep2Subtitle, validate: () => commSafetyRating !== "" && commSafetyImproved !== "" && commResponsivenessRating !== "" && commStaffingAdequacy !== "" },
      { title: t.commStep3Title, subtitle: t.commStep3Subtitle, validate: () => commEffectivenessAreas.length > 0 },
      { title: t.commStep4Title, subtitle: t.commStep4Subtitle, validate: () => commTopCrimeProblems.length > 0 && commTopPriorities.length > 0 },
      { title: t.commStep5Title, subtitle: t.commStep5Subtitle, validate: () => true },
    ],
    business: [
      { title: t.bizStep1Title, subtitle: t.bizStep1Subtitle, validate: () => bizBusinessType !== "" && bizNeighborhood !== "" && bizBusinessSize !== "" && bizYearsInBusiness !== "" },
      { title: t.bizStep2Title, subtitle: t.bizStep2Subtitle, validate: () => bizSafetyRating !== "" && bizPoliceVisibilityRating !== "" && bizCrimeTypes.length > 0 },
      { title: t.bizStep3Title, subtitle: t.bizStep3Subtitle, validate: () => bizResponsivenessRating !== "" && bizEffectivenessAreas.length > 0 },
      { title: t.bizStep4Title, subtitle: t.bizStep4Subtitle, validate: () => bizTopPriorities.length >= 1 && bizTopPriorities.length <= 5 },
      { title: t.bizStep5Title, subtitle: t.bizStep5Subtitle, validate: () => true },
    ],
    criminal_justice: [
      { title: t.cjStep1Title, subtitle: t.cjStep1Subtitle, validate: () => true },
      { title: t.cjStep2Title, subtitle: t.cjStep2Subtitle, validate: () => partnerRating1 !== "" && partnerRating2 !== "" && partnerRating3 !== "" && partnerRating4 !== "" },
      { title: t.cjStep3Title, subtitle: t.cjStep3Subtitle, validate: () => cjCommGaps.length > 0 && cjOpsImprovements.length > 0 },
      { title: t.cjStep4Title, subtitle: t.cjStep4Subtitle, validate: () => true },
    ],
    government: [
      { title: t.govStep1Title, subtitle: t.govStep1Subtitle, validate: () => true },
      { title: t.govStep2Title, subtitle: t.govStep2Subtitle, validate: () => partnerRating1 !== "" && partnerRating2 !== "" && partnerRating3 !== "" && partnerRating4 !== "" },
      { title: t.govStep3Title, subtitle: t.govStep3Subtitle, validate: () => govCoordGaps.length > 0 && govExcels.length > 0 },
      { title: t.govStep4Title, subtitle: t.govStep4Subtitle, validate: () => govPriorities.length > 0 },
    ],
    nonprofit: [
      { title: t.npStep1Title, subtitle: t.npStep1Subtitle, validate: () => true },
      { title: t.npStep2Title, subtitle: t.npStep2Subtitle, validate: () => partnerRating1 !== "" && partnerRating2 !== "" && partnerRating3 !== "" && partnerRating4 !== "" },
      { title: t.npStep3Title, subtitle: t.npStep3Subtitle, validate: () => npSupportAreas.length > 0 && npEffectiveAreas.length > 0 },
      { title: t.npStep4Title, subtitle: t.npStep4Subtitle, validate: () => npPriorities.length > 0 && npValuesRating !== "" },
    ],
  };

  const steps = selectedRole ? roleSteps[selectedRole] : [];
  const branchStep = step - 1;

  const handleSubmit = () => {
    if (selectedRole === "community") {
      surveyMutation.mutate({
        respondentType: "community",
        neighborhood: commNeighborhood,
        safetyRating: commSafetyRating,
        safetyImproved: commSafetyImproved,
        responsivenessRating: commResponsivenessRating,
        staffingAdequacy: commStaffingAdequacy,
        effectivenessAreas: commEffectivenessAreas,
        topCrimeProblems: commTopCrimeProblems,
        topPriorities: commTopPriorities,
        betterPrepared: commBetterPrepared,
        additionalFeedback: commAdditionalFeedback.trim() || null,
      });
    } else if (selectedRole === "business") {
      surveyMutation.mutate({
        respondentType: "business",
        businessType: bizBusinessType,
        neighborhood: bizNeighborhood,
        businessSize: bizBusinessSize,
        yearsInBusiness: bizYearsInBusiness,
        safetyRating: bizSafetyRating,
        crimeImpact: bizCrimeImpact,
        crimeTypes: bizCrimeTypes,
        responsivenessRating: bizResponsivenessRating,
        policeVisibilityRating: bizPoliceVisibilityRating,
        effectivenessAreas: bizEffectivenessAreas,
        topPriorities: bizTopPriorities,
        additionalNeeds: bizAdditionalNeeds.trim() || null,
        additionalFeedback: bizAdditionalFeedback.trim() || null,
      });
    } else if (selectedRole === "criminal_justice") {
      surveyMutation.mutate({
        respondentType: "criminal_justice",
        partnerType: "Criminal Justice",
        organizationName: partnerOrgName.trim() || null,
        coordinationRating: Number(partnerRating1),
        communicationRating: Number(partnerRating2),
        reportQualityRating: Number(partnerRating3),
        multiAgencyRating: Number(partnerRating4),
        communicationGaps: cjCommGaps,
        effectivenessAreas: cjTraining,
        challengeAreas: cjOpsImprovements,
        topPriorities: cjTrends,
        trendsOther: cjTrendsOther.trim() || null,
        trainingNeeds: cjTraining,
        collaborationFeedback: cjImpactfulChange.trim() || null,
        additionalFeedback: cjAdditionalFeedback.trim() || null,
      });
    } else if (selectedRole === "government") {
      surveyMutation.mutate({
        respondentType: "government",
        partnerType: "Government",
        organizationName: partnerOrgName.trim() || null,
        coordinationRating: Number(partnerRating1),
        communicationRating: Number(partnerRating2),
        reportQualityRating: Number(partnerRating3),
        multiAgencyRating: Number(partnerRating4),
        communicationGaps: govCoordGaps,
        effectivenessAreas: govExcels,
        challengeAreas: govCoordGaps,
        topPriorities: govPriorities,
        prioritiesOther: govPrioritiesOther.trim() || null,
        trainingNeeds: [],
        collaborationFeedback: govImpactfulChange.trim() || null,
        additionalFeedback: govAdditionalFeedback.trim() || null,
      });
    } else if (selectedRole === "nonprofit") {
      surveyMutation.mutate({
        respondentType: "nonprofit",
        partnerType: "Nonprofit/Advocacy",
        organizationName: partnerOrgName.trim() || null,
        coordinationRating: Number(partnerRating1),
        communicationRating: Number(partnerRating2),
        reportQualityRating: Number(partnerRating3),
        multiAgencyRating: Number(partnerRating4),
        communicationGaps: npSupportAreas,
        effectivenessAreas: npEffectiveAreas,
        challengeAreas: npSupportAreas,
        topPriorities: npPriorities,
        prioritiesOther: npPrioritiesOther.trim() || null,
        trainingNeeds: [],
        collaborationFeedback: `[Clients] ${npImpactfulChange1.trim() || "N/A"} [Agency Goals] ${npImpactfulChange2.trim() || "N/A"} [Values Rating: ${npValuesRating}]`,
        additionalFeedback: npAdditionalFeedback.trim() || null,
      });
    }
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

  const roleCards: { role: RoleType; icon: React.ReactNode; label: string; desc: string }[] = [
    { role: "community", icon: <Users className="w-8 h-8" />, label: t.roleCommunity, desc: t.roleCommunityDesc },
    { role: "business", icon: <Building2 className="w-8 h-8" />, label: t.roleBusiness, desc: t.roleBusinessDesc },
    { role: "criminal_justice", icon: <Scale className="w-8 h-8" />, label: t.roleCriminalJustice, desc: t.roleCriminalJusticeDesc },
    { role: "government", icon: <Landmark className="w-8 h-8" />, label: t.roleGovernment, desc: t.roleGovernmentDesc },
    { role: "nonprofit", icon: <Heart className="w-8 h-8" />, label: t.roleNonprofit, desc: t.roleNonprofitDesc },
  ];

  const canGoNext = step === 0
    ? selectedRole !== null
    : steps[branchStep]?.validate() ?? false;

  const isLastStep = step > 0 && branchStep === steps.length - 1;
  const totalDisplaySteps = steps.length + 1;

  const renderRoleSelection = () => (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" role="group" aria-label={t.roleSelectionTitle}>
        {roleCards.map((rc) => (
          <button
            key={rc.role}
            type="button"
            role="radio"
            aria-checked={selectedRole === rc.role}
            onClick={() => setSelectedRole(rc.role)}
            className={`text-left p-6 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
              selectedRole === rc.role
                ? "bg-slc-blue/10 border-slc-blue shadow-lg"
                : "bg-white border-slate-200 hover:border-slc-blue/50 hover:shadow-md"
            }`}
            data-testid={`button-role-${rc.role}`}
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
              selectedRole === rc.role ? "bg-slc-blue text-white" : "bg-slate-100 text-slc-navy"
            }`}>
              {rc.icon}
            </div>
            <h3 className="font-bold text-slc-navy text-sm mb-1">{rc.label}</h3>
            <p className="text-xs text-slate-500">{rc.desc}</p>
          </button>
        ))}
      </div>
      <SectionNotes sectionId="ext-survey-role-selection" sectionLabel="Role Selection" />
    </>
  );

  const renderCommunityStep = (s: number) => {
    if (s === 0) return (
      <>
        <div className="space-y-6">
          <div>
            <label id="ext-neighborhood-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.neighborhoodLabel}</label>
            <div className="grid sm:grid-cols-2 gap-2" role="group" aria-labelledby="ext-neighborhood-label">
              {en.neighborhoods.map((n, idx) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={commNeighborhood === n}
                  onClick={() => setCommNeighborhood(n)}
                  className={`text-left px-4 py-3 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                    commNeighborhood === n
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
      </>
    );
    if (s === 1) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-safety-label" className="block text-sm font-semibold text-slc-navy mb-4">{t.safetyLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={commSafetyRating} onChange={setCommSafetyRating} lowLabel={t.safetyLow} highLabel={t.safetyHigh} label={t.safetyLabel} />
          </div>
          <div>
            <label id="ext-safety-improved-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.safetyImprovedLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <div className="flex gap-3" role="group" aria-labelledby="ext-safety-improved-label">
              {en.safetyImprovedOptions.map((opt, idx) => (
                <button key={opt} type="button" role="radio" aria-checked={commSafetyImproved === opt} onClick={() => setCommSafetyImproved(opt)}
                  className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all text-center focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                    commSafetyImproved === opt ? "bg-slc-blue text-white border-slc-blue" : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                  }`}
                  data-testid={`button-safety-${opt.substring(0, 10).replace(/\s+/g, "-").toLowerCase()}`}
                >{t.safetyImprovedOptions[idx]}</button>
              ))}
            </div>
          </div>
          <div>
            <label id="ext-responsiveness-label" className="block text-sm font-semibold text-slc-navy mb-4">{t.responsivenessLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={commResponsivenessRating} onChange={setCommResponsivenessRating} lowLabel={t.responsivenessLow} highLabel={t.responsivenessHigh} label={t.responsivenessLabel} />
          </div>
          <div>
            <label id="ext-staffing-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.staffingLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <div className="flex gap-3" role="group" aria-labelledby="ext-staffing-label">
              {en.staffingOptions.map((opt, idx) => (
                <button key={opt} type="button" role="radio" aria-checked={commStaffingAdequacy === opt} onClick={() => setCommStaffingAdequacy(opt)}
                  className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all text-center focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                    commStaffingAdequacy === opt ? "bg-slc-blue text-white border-slc-blue" : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                  }`}
                  data-testid={`button-staffing-${opt.substring(0, 10).replace(/\s+/g, "-").toLowerCase()}`}
                >{t.staffingOptions[idx]}</button>
              ))}
            </div>
          </div>
        </div>
        <SectionNotes sectionId="ext-survey-safety-responsiveness" sectionLabel="Safety & Responsiveness" />
      </>
    );
    if (s === 2) return (
      <>
        <div className="space-y-6">
          <div>
            <label id="ext-comm-effectiveness-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.commEffectivenessLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <CheckboxGroup options={en.commEffectivenessAreas} displayOptions={t.commEffectivenessAreas} selected={commEffectivenessAreas} onChange={setCommEffectivenessAreas} maxSelections={4} label="effectiveness" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-comm-effectiveness-label" />
          </div>
        </div>
        <SectionNotes sectionId="ext-survey-effectiveness" sectionLabel="SLCPD Effectiveness" />
      </>
    );
    if (s === 3) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-crime-problems-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.crimeProblemsLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <CheckboxGroup options={en.crimeProblems} displayOptions={t.crimeProblems} selected={commTopCrimeProblems} onChange={setCommTopCrimeProblems} maxSelections={3} label="crime problems" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-crime-problems-label" />
          </div>
          <div>
            <label id="ext-comm-priorities-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.commPrioritiesLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <CheckboxGroup options={en.commPriorityOptions} displayOptions={t.commPriorityOptions} selected={commTopPriorities} onChange={setCommTopPriorities} maxSelections={5} label="priorities" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-comm-priorities-label" />
          </div>
        </div>
        <SectionNotes sectionId="ext-survey-crime-priorities" sectionLabel="Crime Concerns & Priorities" />
      </>
    );
    if (s === 4) return (
      <>
        <div className="space-y-6">
          <div>
            <label htmlFor="ext-better-prepared" className="block text-sm font-semibold text-slc-navy mb-3">{t.betterPreparedLabel}</label>
            <Textarea id="ext-better-prepared" placeholder={t.betterPreparedPlaceholder} value={commBetterPrepared} onChange={(e) => setCommBetterPrepared(e.target.value)} className="min-h-[120px] resize-none" data-testid="input-ext-better-prepared" />
          </div>
          <div>
            <label htmlFor="ext-additional" className="block text-sm font-semibold text-slc-navy mb-3">{t.additionalLabel}</label>
            <Textarea id="ext-additional" placeholder={t.additionalPlaceholder} value={commAdditionalFeedback} onChange={(e) => setCommAdditionalFeedback(e.target.value)} className="min-h-[100px] resize-none" data-testid="input-ext-additional-feedback" />
          </div>
        </div>
        <SectionNotes sectionId="ext-survey-your-voice" sectionLabel="Your Voice" />
      </>
    );
    return null;
  };

  const renderBusinessStep = (s: number) => {
    if (s === 0) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-biz-type-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.businessTypeLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <div className="grid sm:grid-cols-2 gap-2" role="group" aria-labelledby="ext-biz-type-label">
              {en.businessTypes.map((bt, idx) => (
                <button key={bt} type="button" role="radio" aria-checked={bizBusinessType === bt} onClick={() => setBizBusinessType(bt)}
                  className={`text-left px-4 py-3 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                    bizBusinessType === bt ? "bg-slc-blue/10 border-slc-blue text-slc-navy font-medium" : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                  }`}
                  data-testid={`biz-button-type-${bt.substring(0, 15).replace(/\s+/g, "-").toLowerCase()}`}
                >{t.businessTypes[idx]}</button>
              ))}
            </div>
          </div>
          <div>
            <label id="ext-biz-neighborhood-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.bizNeighborhoodLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <div className="grid sm:grid-cols-2 gap-2" role="group" aria-labelledby="ext-biz-neighborhood-label">
              {en.neighborhoods.map((n, idx) => (
                <button key={n} type="button" role="radio" aria-checked={bizNeighborhood === n} onClick={() => setBizNeighborhood(n)}
                  className={`text-left px-4 py-3 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                    bizNeighborhood === n ? "bg-slc-blue/10 border-slc-blue text-slc-navy font-medium" : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                  }`}
                  data-testid={`biz-button-neighborhood-${n.substring(0, 15).replace(/\s+/g, "-").toLowerCase()}`}
                >{t.neighborhoods[idx]}</button>
              ))}
            </div>
          </div>
          <div>
            <label id="ext-biz-size-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.businessSizeLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <div className="flex gap-3" role="group" aria-labelledby="ext-biz-size-label">
              {en.businessSizes.map((sz, idx) => (
                <button key={sz} type="button" role="radio" aria-checked={bizBusinessSize === sz} onClick={() => setBizBusinessSize(sz)}
                  className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all text-center focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                    bizBusinessSize === sz ? "bg-slc-blue text-white border-slc-blue" : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                  }`}
                  data-testid={`biz-button-size-${sz.substring(0, 10).replace(/\s+/g, "-").toLowerCase()}`}
                >{t.businessSizes[idx]}</button>
              ))}
            </div>
          </div>
          <div>
            <label id="ext-biz-years-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.yearsInBusinessLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <div className="flex gap-3" role="group" aria-labelledby="ext-biz-years-label">
              {en.yearsOptions.map((yr, idx) => (
                <button key={yr} type="button" role="radio" aria-checked={bizYearsInBusiness === yr} onClick={() => setBizYearsInBusiness(yr)}
                  className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all text-center focus:outline-none focus:ring-2 focus:ring-slc-blue focus:ring-offset-2 ${
                    bizYearsInBusiness === yr ? "bg-slc-blue text-white border-slc-blue" : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                  }`}
                  data-testid={`biz-button-years-${yr.substring(0, 10).replace(/\s+/g, "-").toLowerCase()}`}
                >{t.yearsOptions[idx]}</button>
              ))}
            </div>
          </div>
        </div>
      </>
    );
    if (s === 1) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-biz-safety-label" className="block text-sm font-semibold text-slc-navy mb-4">{t.bizSafetyLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={bizSafetyRating} onChange={setBizSafetyRating} lowLabel={t.safetyLow} highLabel={t.safetyHigh} label={t.bizSafetyLabel} />
          </div>
          <div>
            <label id="ext-biz-visibility-label" className="block text-sm font-semibold text-slc-navy mb-4">{t.policeVisibilityLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={bizPoliceVisibilityRating} onChange={setBizPoliceVisibilityRating} lowLabel={t.policeVisibilityLow} highLabel={t.policeVisibilityHigh} label={t.policeVisibilityLabel} />
          </div>
          <div>
            <label htmlFor="ext-biz-crime-impact" className="block text-sm font-semibold text-slc-navy mb-3">{t.crimeImpactLabel}</label>
            <Textarea id="ext-biz-crime-impact" placeholder={t.crimeImpactPlaceholder} value={bizCrimeImpact} onChange={(e) => setBizCrimeImpact(e.target.value)} className="min-h-[120px] resize-none" data-testid="input-biz-crime-impact" />
          </div>
          <div>
            <label id="ext-biz-crime-types-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.crimeTypesLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <CheckboxGroup options={en.bizCrimeTypes} displayOptions={t.bizCrimeTypes} selected={bizCrimeTypes} onChange={setBizCrimeTypes} maxSelections={4} label="crime types" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-biz-crime-types-label" />
          </div>
        </div>
      </>
    );
    if (s === 2) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-biz-responsiveness-label" className="block text-sm font-semibold text-slc-navy mb-4">{t.bizResponsivenessLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={bizResponsivenessRating} onChange={setBizResponsivenessRating} lowLabel={t.responsivenessLow} highLabel={t.responsivenessHigh} label={t.bizResponsivenessLabel} />
          </div>
          <div>
            <label id="ext-biz-effectiveness-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.bizEffectivenessLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <CheckboxGroup options={en.bizEffectivenessAreas} displayOptions={t.bizEffectivenessAreas} selected={bizEffectivenessAreas} onChange={setBizEffectivenessAreas} maxSelections={4} label="effectiveness" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-biz-effectiveness-label" />
          </div>
        </div>
        <SectionNotes sectionId="biz-survey-effectiveness" sectionLabel="SLCPD Effectiveness" />
      </>
    );
    if (s === 3) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-biz-priorities-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.bizPrioritiesLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <CheckboxGroup options={en.bizPriorityOptions} displayOptions={t.bizPriorityOptions} selected={bizTopPriorities} onChange={setBizTopPriorities} maxSelections={5} label="priorities" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-biz-priorities-label" />
          </div>
          <div>
            <label htmlFor="ext-biz-additional-needs" className="block text-sm font-semibold text-slc-navy mb-3">{t.additionalNeedsLabel}</label>
            <Textarea id="ext-biz-additional-needs" placeholder={t.additionalNeedsPlaceholder} value={bizAdditionalNeeds} onChange={(e) => setBizAdditionalNeeds(e.target.value)} className="min-h-[120px] resize-none" data-testid="input-biz-additional-needs" />
          </div>
        </div>
      </>
    );
    if (s === 4) return (
      <>
        <div className="space-y-6">
          <div>
            <label htmlFor="ext-biz-additional" className="block text-sm font-semibold text-slc-navy mb-3">{t.bizAdditionalFeedbackLabel}</label>
            <Textarea id="ext-biz-additional" placeholder={t.bizAdditionalFeedbackPlaceholder} value={bizAdditionalFeedback} onChange={(e) => setBizAdditionalFeedback(e.target.value)} className="min-h-[120px] resize-none" data-testid="input-biz-additional-feedback" />
          </div>
        </div>
        <SectionNotes sectionId="biz-survey-voice" sectionLabel="Your Voice" />
      </>
    );
    return null;
  };

  const renderCJStep = (s: number) => {
    if (s === 0) return (
      <>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-3">{t.organizationNameLabel}</label>
            <Input value={partnerOrgName} onChange={(e) => setPartnerOrgName(e.target.value)} placeholder={t.organizationNameLabel} data-testid="input-cj-org-name" />
          </div>
        </div>
        <SectionNotes sectionId="cj-survey-about" sectionLabel="About You" />
      </>
    );
    if (s === 1) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-cj-overall-label" className="block text-sm font-semibold text-slc-navy mb-4">{t.cjOverallLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating1} onChange={setPartnerRating1} lowLabel={t.cjOverallLow} highLabel={t.cjOverallHigh} label={t.cjOverallLabel} />
          </div>
          <div>
            <label id="ext-cj-comm-label" className="block text-sm font-semibold text-slc-navy mb-4">{t.cjCommunicationLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating2} onChange={setPartnerRating2} lowLabel={t.cjCommunicationLow} highLabel={t.cjCommunicationHigh} label={t.cjCommunicationLabel} />
          </div>
          <div>
            <label id="ext-cj-report-label" className="block text-sm font-semibold text-slc-navy mb-4">{t.cjReportQualityLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating3} onChange={setPartnerRating3} lowLabel={t.cjReportQualityLow} highLabel={t.cjReportQualityHigh} label={t.cjReportQualityLabel} />
          </div>
          <div>
            <label id="ext-cj-multi-label" className="block text-sm font-semibold text-slc-navy mb-4">{t.cjMultiAgencyLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating4} onChange={setPartnerRating4} lowLabel={t.cjMultiAgencyLow} highLabel={t.cjMultiAgencyHigh} label={t.cjMultiAgencyLabel} />
          </div>
        </div>
        <SectionNotes sectionId="cj-survey-partnership" sectionLabel="Partnership Quality" />
      </>
    );
    if (s === 2) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-cj-comm-gaps-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.cjCommGapsLabel}</label>
            <CheckboxGroup options={en.cjCommGaps} displayOptions={t.cjCommGaps} selected={cjCommGaps} onChange={setCjCommGaps} groupId="ext-cj-comm-gaps-label" />
          </div>
          <div>
            <label id="ext-cj-ops-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.cjOpsImprovementLabel}</label>
            <CheckboxGroup options={en.cjOpsImprovements} displayOptions={t.cjOpsImprovements} selected={cjOpsImprovements} onChange={setCjOpsImprovements} maxSelections={3} label="ops" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-cj-ops-label" />
          </div>
        </div>
        <SectionNotes sectionId="cj-survey-communication" sectionLabel="Communication & Operations" />
      </>
    );
    if (s === 3) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-cj-trends-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.cjTrendsLabel}</label>
            <CheckboxGroup options={en.cjTrends} displayOptions={t.cjTrends} selected={cjTrends} onChange={setCjTrends} maxSelections={3} label="trends" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-cj-trends-label" />
          </div>
          <div>
            <label htmlFor="ext-cj-trends-other" className="block text-sm font-semibold text-slc-navy mb-3">{t.cjTrendsOtherLabel}</label>
            <Input id="ext-cj-trends-other" value={cjTrendsOther} onChange={(e) => setCjTrendsOther(e.target.value)} placeholder={t.cjTrendsOtherPlaceholder} data-testid="input-cj-trends-other" />
          </div>
          <div>
            <label id="ext-cj-training-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.cjTrainingLabel}</label>
            <CheckboxGroup options={en.cjTraining} displayOptions={t.cjTraining} selected={cjTraining} onChange={setCjTraining} groupId="ext-cj-training-label" />
          </div>
          <div>
            <label htmlFor="ext-cj-impactful-change" className="block text-sm font-semibold text-slc-navy mb-3">{t.cjImpactfulChangeLabel}</label>
            <Textarea id="ext-cj-impactful-change" placeholder={t.cjImpactfulChangePlaceholder} value={cjImpactfulChange} onChange={(e) => setCjImpactfulChange(e.target.value)} className="min-h-[120px] resize-none" data-testid="input-cj-impactful-change" />
          </div>
          <div>
            <label htmlFor="ext-cj-additional" className="block text-sm font-semibold text-slc-navy mb-3">{t.cjAdditionalLabel}</label>
            <Textarea id="ext-cj-additional" placeholder={t.cjAdditionalPlaceholder} value={cjAdditionalFeedback} onChange={(e) => setCjAdditionalFeedback(e.target.value)} className="min-h-[100px] resize-none" data-testid="input-cj-additional-feedback" />
          </div>
        </div>
        <SectionNotes sectionId="cj-survey-strategic" sectionLabel="Strategic Focus & Training" />
      </>
    );
    return null;
  };

  const renderGovStep = (s: number) => {
    if (s === 0) return (
      <>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-3">{t.organizationNameLabel}</label>
            <Input value={partnerOrgName} onChange={(e) => setPartnerOrgName(e.target.value)} placeholder={t.organizationNameLabel} data-testid="input-gov-org-name" />
          </div>
        </div>
        <SectionNotes sectionId="gov-survey-about" sectionLabel="About You" />
      </>
    );
    if (s === 1) return (
      <>
        <div className="space-y-8">
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-4">{t.govOverallLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating1} onChange={setPartnerRating1} lowLabel={t.govOverallLow} highLabel={t.govOverallHigh} label={t.govOverallLabel} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-4">{t.govCommunicationLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating2} onChange={setPartnerRating2} lowLabel={t.govCommunicationLow} highLabel={t.govCommunicationHigh} label={t.govCommunicationLabel} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-4">{t.govDataSharingLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating3} onChange={setPartnerRating3} lowLabel={t.govDataSharingLow} highLabel={t.govDataSharingHigh} label={t.govDataSharingLabel} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-4">{t.govMultiDeptLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating4} onChange={setPartnerRating4} lowLabel={t.govMultiDeptLow} highLabel={t.govMultiDeptHigh} label={t.govMultiDeptLabel} />
          </div>
        </div>
        <SectionNotes sectionId="gov-survey-partnership" sectionLabel="Partnership Quality" />
      </>
    );
    if (s === 2) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-gov-coord-gaps-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.govCoordGapsLabel}</label>
            <CheckboxGroup options={en.govCoordGaps} displayOptions={t.govCoordGaps} selected={govCoordGaps} onChange={setGovCoordGaps} groupId="ext-gov-coord-gaps-label" />
          </div>
          <div>
            <label id="ext-gov-excels-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.govExcelsLabel}</label>
            <CheckboxGroup options={en.govExcels} displayOptions={t.govExcels} selected={govExcels} onChange={setGovExcels} maxSelections={4} label="excels" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-gov-excels-label" />
          </div>
        </div>
        <SectionNotes sectionId="gov-survey-coordination" sectionLabel="Coordination & Gaps" />
      </>
    );
    if (s === 3) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-gov-priorities-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.govPrioritiesLabel}</label>
            <CheckboxGroup options={en.govPriorities} displayOptions={t.govPriorities} selected={govPriorities} onChange={setGovPriorities} maxSelections={3} label="priorities" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-gov-priorities-label" />
          </div>
          <div>
            <label htmlFor="ext-gov-priorities-other" className="block text-sm font-semibold text-slc-navy mb-3">{t.govPrioritiesOtherLabel}</label>
            <Textarea id="ext-gov-priorities-other" placeholder={t.govPrioritiesOtherPlaceholder} value={govPrioritiesOther} onChange={(e) => setGovPrioritiesOther(e.target.value)} className="min-h-[80px] resize-none" data-testid="input-gov-priorities-other" />
          </div>
          <div>
            <label htmlFor="ext-gov-impactful-change" className="block text-sm font-semibold text-slc-navy mb-3">{t.govImpactfulChangeLabel}</label>
            <Textarea id="ext-gov-impactful-change" placeholder={t.govImpactfulChangePlaceholder} value={govImpactfulChange} onChange={(e) => setGovImpactfulChange(e.target.value)} className="min-h-[120px] resize-none" data-testid="input-gov-impactful-change" />
          </div>
          <div>
            <label htmlFor="ext-gov-additional" className="block text-sm font-semibold text-slc-navy mb-3">{t.govAdditionalLabel}</label>
            <Textarea id="ext-gov-additional" placeholder={t.govAdditionalPlaceholder} value={govAdditionalFeedback} onChange={(e) => setGovAdditionalFeedback(e.target.value)} className="min-h-[100px] resize-none" data-testid="input-gov-additional-feedback" />
          </div>
        </div>
        <SectionNotes sectionId="gov-survey-strategic" sectionLabel="Strategic Focus" />
      </>
    );
    return null;
  };

  const renderNonprofitStep = (s: number) => {
    if (s === 0) return (
      <>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-3">{t.organizationNameLabel}</label>
            <Input value={partnerOrgName} onChange={(e) => setPartnerOrgName(e.target.value)} placeholder={t.organizationNameLabel} data-testid="input-np-org-name" />
          </div>
        </div>
        <SectionNotes sectionId="np-survey-about" sectionLabel="About Your Organization" />
      </>
    );
    if (s === 1) return (
      <>
        <div className="space-y-8">
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-4">{t.npOverallLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating1} onChange={setPartnerRating1} lowLabel={t.npOverallLow} highLabel={t.npOverallHigh} label={t.npOverallLabel} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-4">{t.npCommunicationLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating2} onChange={setPartnerRating2} lowLabel={t.npCommunicationLow} highLabel={t.npCommunicationHigh} label={t.npCommunicationLabel} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-4">{t.npResponsivenessLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating3} onChange={setPartnerRating3} lowLabel={t.npResponsivenessLow} highLabel={t.npResponsivenessHigh} label={t.npResponsivenessLabel} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-4">{t.npCoordinationLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={partnerRating4} onChange={setPartnerRating4} lowLabel={t.npCoordinationLow} highLabel={t.npCoordinationHigh} label={t.npCoordinationLabel} />
          </div>
        </div>
        <SectionNotes sectionId="np-survey-partnership" sectionLabel="Partnership Quality" />
      </>
    );
    if (s === 2) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-np-support-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.npSupportLabel}</label>
            <CheckboxGroup options={en.npSupportAreas} displayOptions={t.npSupportAreas} selected={npSupportAreas} onChange={setNpSupportAreas} groupId="ext-np-support-label" />
          </div>
          <div>
            <label id="ext-np-effective-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.npEffectiveLabel}</label>
            <CheckboxGroup options={en.npEffectiveAreas} displayOptions={t.npEffectiveAreas} selected={npEffectiveAreas} onChange={setNpEffectiveAreas} maxSelections={4} label="effective" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-np-effective-label" />
          </div>
        </div>
        <SectionNotes sectionId="np-survey-community" sectionLabel="Community Impact" />
      </>
    );
    if (s === 3) return (
      <>
        <div className="space-y-8">
          <div>
            <label id="ext-np-priorities-label" className="block text-sm font-semibold text-slc-navy mb-3">{t.npPrioritiesLabel}</label>
            <CheckboxGroup options={en.npPriorities} displayOptions={t.npPriorities} selected={npPriorities} onChange={setNpPriorities} maxSelections={3} label="priorities" selectUpToText={t.selectUpTo} chosenText={t.chosen} groupId="ext-np-priorities-label" />
          </div>
          <div>
            <label htmlFor="ext-np-priorities-other" className="block text-sm font-semibold text-slc-navy mb-3">{t.npPrioritiesOtherLabel}</label>
            <Input id="ext-np-priorities-other" placeholder={t.npPrioritiesOtherPlaceholder} value={npPrioritiesOther} onChange={(e) => setNpPrioritiesOther(e.target.value)} data-testid="input-np-priorities-other" />
          </div>
          <div>
            <label htmlFor="ext-np-impactful-change-1" className="block text-sm font-semibold text-slc-navy mb-3">{t.npImpactfulChangeLabel1} <span className="text-slate-400 font-normal">(Optional)</span></label>
            <Textarea id="ext-np-impactful-change-1" placeholder={t.npImpactfulChangePlaceholder1} value={npImpactfulChange1} onChange={(e) => setNpImpactfulChange1(e.target.value)} className="min-h-[120px] resize-none" data-testid="input-np-impactful-change-1" />
          </div>
          <div>
            <label htmlFor="ext-np-impactful-change-2" className="block text-sm font-semibold text-slc-navy mb-3">{t.npImpactfulChangeLabel2} <span className="text-slate-400 font-normal">(Optional)</span></label>
            <Textarea id="ext-np-impactful-change-2" placeholder={t.npImpactfulChangePlaceholder2} value={npImpactfulChange2} onChange={(e) => setNpImpactfulChange2(e.target.value)} className="min-h-[120px] resize-none" data-testid="input-np-impactful-change-2" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slc-navy mb-4">{t.npValuesLabel}<span className="text-red-500 ml-1" aria-hidden="true">*</span></label>
            <ScaleInput value={npValuesRating} onChange={setNpValuesRating} lowLabel={t.npValuesLow} highLabel={t.npValuesHigh} label={t.npValuesLabel} />
          </div>
          <div>
            <label htmlFor="ext-np-additional" className="block text-sm font-semibold text-slc-navy mb-3">{t.npAdditionalLabel}</label>
            <Textarea id="ext-np-additional" placeholder={t.npAdditionalPlaceholder} value={npAdditionalFeedback} onChange={(e) => setNpAdditionalFeedback(e.target.value)} className="min-h-[100px] resize-none" data-testid="input-np-additional-feedback" />
          </div>
        </div>
        <SectionNotes sectionId="np-survey-strategic" sectionLabel="Strategic Priorities" />
      </>
    );
    return null;
  };

  const renderCurrentStep = () => {
    if (step === 0) return renderRoleSelection();
    if (!selectedRole) return null;
    const s = branchStep;
    if (selectedRole === "community") return renderCommunityStep(s);
    if (selectedRole === "business") return renderBusinessStep(s);
    if (selectedRole === "criminal_justice") return renderCJStep(s);
    if (selectedRole === "government") return renderGovStep(s);
    if (selectedRole === "nonprofit") return renderNonprofitStep(s);
    return null;
  };

  const currentTitle = step === 0 ? t.roleSelectionTitle : steps[branchStep]?.title ?? "";
  const currentSubtitle = step === 0 ? t.roleSelectionSubtitle : steps[branchStep]?.subtitle ?? "";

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
        <div className="flex items-center gap-2 mb-8" role="progressbar" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={totalDisplaySteps} aria-label={`Step ${step + 1} of ${totalDisplaySteps}`}>
          {Array.from({ length: totalDisplaySteps }, (_, i) => {
            const stepLabel = i === 0 ? t.roleSelectionTitle : steps[i - 1]?.title ?? "";
            return (
              <div key={i} className="flex-1 flex flex-col items-center min-w-0">
                <div className={`w-full h-2 rounded-full transition-all ${
                  i < step ? "bg-slc-blue" : i === step ? "bg-slc-gold" : "bg-slate-200"
                }`}></div>
                <span className={`text-[10px] mt-2 font-medium text-center leading-tight min-h-[2.5em] flex items-center ${
                  i <= step ? "text-slc-navy" : "text-slate-400"
                }`}>{stepLabel}</span>
              </div>
            );
          })}
        </div>

        <Card className="border-slate-200 shadow-lg">
          <CardContent className="p-8">
            <div className="mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slc-blue">{t.step} {step + 1} {t.stepOf} {totalDisplaySteps}</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2">{currentTitle}</h2>
            <p className="text-slate-500 mb-8">{currentSubtitle}</p>

            {renderCurrentStep()}

            {activeMutation.isError && (
              <div className="mt-6 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm" role="alert" aria-live="polite">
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

              {!isLastStep ? (
                <Button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  disabled={!canGoNext}
                  className="bg-slc-navy hover:bg-slc-navy/90 text-white gap-2"
                  data-testid="button-ext-survey-next"
                >
                  {t.next} <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!canGoNext || activeMutation.isPending}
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
          <SectionNotes sectionId="ext-survey-overall" sectionLabel="Overall External Survey" />
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          {t.footerNote}
        </p>
      </div>

      </main>

      <Footer />
    </div>
  );
}

export default function SurveyExternal() {
  return <SurveyForm />;
}
