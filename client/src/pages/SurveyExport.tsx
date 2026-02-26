import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Lock, Eye, EyeOff, Download, FileText } from "lucide-react";

const STRATEGY_PASSWORD = "SLCPD2026";

function formatInternalSurvey(lang: "en" | "es"): string {
  const isEn = lang === "en";

  const title = isEn ? "SLCPD EMPLOYEE STRATEGIC SURVEY 2026" : "ENCUESTA ESTRATÉGICA PARA EMPLEADOS DE SLCPD 2026";
  const requiredTag = isEn ? "*REQUIRED" : "*OBLIGATORIO";
  const optionalTag = isEn ? "(Optional)" : "(Opcional)";
  const scaleType = isEn ? "Scale 1–10" : "Escala 1–10";
  const openText = isEn ? "Open text" : "Texto abierto";
  const singleChoice = isEn ? "Single choice" : "Selección única";
  const selectUpTo = (n: number) => isEn ? `Select up to ${n}` : `Seleccione hasta ${n}`;
  const selectExact = (n: number) => isEn ? `Select ${n}` : `Seleccione ${n}`;
  const atLeast1UpTo = (n: number) => isEn ? `Checkboxes — select at least 1, up to ${n}` : `Casillas — seleccione al menos 1, hasta ${n}`;
  const selectAll = isEn ? "Checkboxes — select all that apply" : "Casillas — seleccione todas las que apliquen";
  const choiceOptions = isEn ? "Options" : "Opciones";

  const sep = "=".repeat(60);
  const subsep = "-".repeat(60);

  const lines: string[] = [];
  const add = (s: string = "") => lines.push(s);

  add(sep);
  add(title);
  add(sep);
  add();
  add(isEn
    ? "We need to hear from you. You are on the front lines every day — your insights, experience, and honest feedback are essential to building SLCPD's strategic plan. This is your chance to shape our department's future."
    : "Necesitamos escucharlo. Usted está en la primera línea todos los días — sus conocimientos, experiencia y comentarios honestos son esenciales para construir el plan estratégico de SLCPD. Esta es su oportunidad de dar forma al futuro de nuestro departamento."
  );
  add(isEn ? "100% anonymous — speak freely, no names attached" : "100% anónimo — hable libremente, sin nombres adjuntos");
  add();
  add();

  // SECTION 1: Morale & Culture
  add(`${isEn ? "SECTION" : "SECCIÓN"} 1: ${isEn ? "MORALE & CULTURE" : "MORAL Y CULTURA"}`);
  add(subsep);
  add(isEn ? "Help us understand how you're feeling about the department — and what's changed" : "Ayúdenos a comprender cómo se siente acerca del departamento — y qué ha cambiado");
  add();

  add(`Q1. ${isEn ? "How would you rate your current morale within the department?" : "¿Cómo calificaría su moral actual dentro del departamento?"} ${requiredTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Low" : "Muy Baja"} ... 10 = ${isEn ? "Excellent" : "Excelente"}`);
  add();

  add(`Q2. ${isEn ? "How has your decision-making changed over the last five years? Are there areas where you feel more confident, and areas where you face more hesitation?" : "¿Cómo ha cambiado su toma de decisiones en los últimos cinco años? ¿Hay áreas donde se siente más seguro y áreas donde siente más vacilación?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q3. ${isEn ? "What would make you want to stay with SLCPD longer?" : "¿Qué le haría querer quedarse más tiempo en SLCPD?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q4. ${isEn ? "Is there anything else about morale or culture you'd like to share?" : "¿Hay algo más sobre la moral o la cultura que le gustaría compartir?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();
  add();

  // SECTION 2: Operations & Reality
  add(`${isEn ? "SECTION" : "SECCIÓN"} 2: ${isEn ? "OPERATIONS & REALITY" : "OPERACIONES Y REALIDAD"}`);
  add(subsep);
  add(isEn ? "How well do policies, leadership, and tools support the work you do every day?" : "¿Qué tan bien las políticas, el liderazgo y las herramientas apoyan el trabajo que realiza cada día?");
  add();

  add(`Q5. ${isEn ? "How effective is leadership at addressing the operational issues you face?" : "¿Qué tan efectivo es el liderazgo para abordar los problemas operativos que enfrenta?"} ${requiredTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${scaleType}`);
  add(`    1 = ${isEn ? "Not Effective" : "No Efectivo"} ... 10 = ${isEn ? "Very Effective" : "Muy Efectivo"}`);
  add();

  add(`Q6. ${isEn ? "How well do current policies and procedures support your ability to do your job?" : "¿Qué tan bien apoyan las políticas y procedimientos actuales su capacidad para hacer su trabajo?"} ${requiredTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${scaleType}`);
  add(`    1 = ${isEn ? "Not Well" : "No Bien"} ... 10 = ${isEn ? "Very Well" : "Muy Bien"}`);
  add();

  add(`Q7. ${isEn ? "How adequate are the tools and technology available to you?" : "¿Qué tan adecuadas son las herramientas y tecnología disponibles para usted?"} ${requiredTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Inadequate" : "Muy Inadecuadas"} ... 10 = ${isEn ? "Very Adequate" : "Muy Adecuadas"}`);
  add();

  add(`Q8. ${isEn ? "What are your top training needs?" : "¿Cuáles son sus principales necesidades de capacitación?"} ${requiredTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${selectUpTo(3)}`);
  const trainingEn = [
    "De-escalation & Crisis Intervention", "Use of Force / Legal Updates", "Leadership & Supervisory Skills",
    "Technology & Digital Systems", "Community-Oriented Policing", "Mental Health & Behavioral Response",
    "Traffic Safety & DUI Enforcement", "Investigative Techniques", "Firearms & Tactical Training",
    "Wellness & Resilience", "AI & Emerging Technology", "Peer Support", "Role-Specific Training",
    "Use of Equipment", "Safety & Emergency Response",
  ];
  const trainingEs = [
    "Desescalada e Intervención en Crisis", "Uso de la Fuerza / Actualizaciones Legales", "Habilidades de Liderazgo y Supervisión",
    "Tecnología y Sistemas Digitales", "Policía Orientada a la Comunidad", "Salud Mental y Respuesta Conductual",
    "Seguridad Vial y Aplicación de DUI", "Técnicas de Investigación", "Capacitación en Armas de Fuego y Táctica",
    "Bienestar y Resiliencia", "IA y Tecnología Emergente", "Apoyo entre Pares", "Capacitación Específica del Rol",
    "Uso de Equipo", "Seguridad y Respuesta a Emergencias",
  ];
  add(`    ${choiceOptions}:`);
  (isEn ? trainingEn : trainingEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`    ${isEn ? "If you'd like to elaborate on your ratings above, use the questions below (optional):" : "Si desea ampliar sus calificaciones anteriores, use las preguntas a continuación (opcional):"}`);
  add();

  add(`Q9. ${isEn ? "If you could fix one operational challenge that the department currently works around, what would it be and why?" : "Si pudiera solucionar un desafío operativo que el departamento actualmente evita resolver, ¿cuál sería y por qué?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q10. ${isEn ? "If you could rewrite one department policy or procedure, which would it be and why?" : "Si pudiera reescribir una política o procedimiento del departamento, ¿cuál sería y por qué?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q11. ${isEn ? "What is the one thing you'd most like to see improved in the department?" : "¿Qué es lo que más le gustaría ver mejorado en el departamento?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q12. ${isEn ? "Any other thoughts on operations, policies, or tools?" : "¿Algún otro pensamiento sobre operaciones, políticas o herramientas?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();
  add();

  // SECTION 3: Staffing & Resources
  add(`${isEn ? "SECTION" : "SECCIÓN"} 3: ${isEn ? "STAFFING & RESOURCES" : "PERSONAL Y RECURSOS"}`);
  add(subsep);
  add(isEn ? "Help us understand personnel needs and resource gaps" : "Ayúdenos a comprender las necesidades de personal y las brechas de recursos");
  add();

  add(`Q13. ${isEn ? "How can the department better manage personnel allocations?" : "¿Cómo puede el departamento administrar mejor las asignaciones de personal?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q14. ${isEn ? "Outside of your current unit, what additional resources or functions would help you do your job better? (e.g., roles, department functions, personnel resources — including sworn/professional staff)" : "Fuera de su unidad actual, ¿qué recursos o funciones adicionales le ayudarían a hacer mejor su trabajo? (ej., roles, funciones del departamento, recursos de personal — incluyendo personal juramentado/profesional)"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q15. ${isEn ? "Are there tasks currently being performed that could be handled by different personnel (sworn or professional staff)? If so, what are they?" : "¿Hay tareas que actualmente se realizan que podrían ser manejadas por diferente personal (juramentado o profesional)? Si es así, ¿cuáles son?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q16. ${isEn ? "How well does SLCPD coordinate with other parts of the system (courts, jail, re-entry services, outreach teams)?" : "¿Qué tan bien se coordina SLCPD con otras partes del sistema (tribunales, cárcel, servicios de reintegración, equipos de alcance comunitario)?"} ${requiredTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Poorly" : "Muy Mal"} ... 10 = ${isEn ? "Very Well" : "Muy Bien"}`);
  add();

  add(`Q17. ${isEn ? "How well do other parts of the system (courts, jail, re-entry services, outreach teams) coordinate back with SLCPD?" : "¿Qué tan bien se coordinan otras partes del sistema (tribunales, cárcel, servicios de reintegración, equipos de alcance comunitario) de vuelta con SLCPD?"} ${requiredTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Poorly" : "Muy Mal"} ... 10 = ${isEn ? "Very Well" : "Muy Bien"}`);
  add();

  add(`Q18. ${isEn ? "How effective are our diversified response teams (social workers, community responders, park rangers) at handling calls that don't require sworn officers?" : "¿Qué tan efectivos son nuestros equipos de respuesta diversificada (trabajadores sociales, respondedores comunitarios, guardaparques) para manejar llamadas que no requieren oficiales juramentados?"} ${requiredTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${singleChoice}`);
  add(`    ${choiceOptions}:`);
  const divRespEn = ["Not Effective", "Somewhat Effective", "Effective", "Highly Effective", "Unsure / No Interaction"];
  const divRespEs = ["No Efectivo", "Algo Efectivo", "Efectivo", "Muy Efectivo", "No Sé / Sin Interacción"];
  (isEn ? divRespEn : divRespEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q19. ${isEn ? "What are the 3 most important investments the department could make to support our people?" : "¿Cuáles son las 3 inversiones más importantes que el departamento podría hacer para apoyar a nuestro personal?"} ${requiredTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${selectUpTo(3)}`);
  const investEn = [
    "Better equipment and technology", "Competitive pay and benefits", "Mental health and wellness programs",
    "Career development and promotion pathways", "Improved facilities and workspaces", "More staffing to reduce workload",
    "Training and professional development", "Flexible scheduling and work-life balance", "Retirement and benefits equity",
    "Peer support and mentorship programs",
  ];
  const investEs = [
    "Mejor equipo y tecnología", "Pago y beneficios competitivos", "Programas de salud mental y bienestar",
    "Desarrollo profesional y caminos de promoción", "Instalaciones y espacios de trabajo mejorados",
    "Más personal para reducir la carga de trabajo", "Capacitación y desarrollo profesional",
    "Horarios flexibles y equilibrio trabajo-vida", "Equidad en jubilación y beneficios",
    "Programas de apoyo entre pares y mentoría",
  ];
  add(`    ${choiceOptions}:`);
  (isEn ? investEn : investEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q20. ${isEn ? "Any other thoughts on staffing or resources?" : "¿Algún otro pensamiento sobre personal o recursos?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();
  add();

  // SECTION 4: Future of the Department
  add(`${isEn ? "SECTION" : "SECCIÓN"} 4: ${isEn ? "FUTURE OF THE DEPARTMENT" : "FUTURO DEL DEPARTAMENTO"}`);
  add(subsep);
  add(isEn ? "Help us think ahead — what ideas and innovations should we pursue?" : "Ayúdenos a pensar en el futuro — ¿qué ideas e innovaciones deberíamos buscar?");
  add();

  add(`Q21. ${isEn ? "What solutions or innovations have you seen — inside or outside policing — that could help SLCPD address the challenges it faces today or in the next five years?" : "¿Qué soluciones o innovaciones ha visto — dentro o fuera de la policía — que podrían ayudar a SLCPD a enfrentar los desafíos actuales o de los próximos cinco años?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q22. ${isEn ? "What capabilities does this department need more of in five years than it does today? What capabilities matter less?" : "¿Qué capacidades necesita más este departamento en cinco años que hoy? ¿Qué capacidades importan menos?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q23. ${isEn ? "If resources stayed flat, where should the department reallocate time, attention, or effort to have the biggest impact?" : "Si los recursos se mantuvieran igual, ¿dónde debería el departamento reasignar tiempo, atención o esfuerzo para tener el mayor impacto?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();
  add();

  // SECTION 5: Hard Questions
  add(`${isEn ? "SECTION" : "SECCIÓN"} 5: ${isEn ? "HARD QUESTIONS" : "PREGUNTAS DIFÍCILES"}`);
  add(subsep);
  add(isEn ? "These questions are meant to challenge assumptions. Be as honest as you can." : "Estas preguntas están diseñadas para cuestionar suposiciones. Sea lo más honesto posible.");
  add();

  add(`Q24. ${isEn ? "What expectations are no longer realistic for the future of policing?" : "¿Qué expectativas ya no son realistas para el futuro de la policía?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q25. ${isEn ? "What are we doing that looks productive but doesn't meaningfully improve outcomes?" : "¿Qué estamos haciendo que parece productivo pero no mejora significativamente los resultados?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q26. ${isEn ? "What uncomfortable conversations does this department need to have if it wants to move us closer to our mission?" : "¿Qué conversaciones incómodas necesita tener este departamento si quiere acercarnos más a nuestra misión?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();

  add(`Q27. ${isEn ? "Anything else you'd like leadership to hear?" : "¿Algo más que le gustaría que el liderazgo escuchara?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();
  add();

  // SECTION 6: Top Priorities
  add(`${isEn ? "SECTION" : "SECCIÓN"} 6: ${isEn ? "TOP PRIORITIES" : "PRINCIPALES PRIORIDADES"}`);
  add(subsep);
  add(isEn
    ? "Choose up to 5 priorities that would have the greatest impact on your job satisfaction and make you feel valued by the department."
    : "Elija hasta 5 prioridades que tendrían el mayor impacto en su satisfacción laboral y le harían sentir valorado por el departamento."
  );
  add();

  add(`Q28. ${isEn ? "Select your top priorities" : "Seleccione sus principales prioridades"} ${requiredTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${atLeast1UpTo(5)}`);
  const priorityEn = [
    "Staffing levels — so employees can take time off and avoid burnout",
    "Competitive pay, benefits, and retirement equity",
    "Career growth — promotions, specialization, and development opportunities",
    "Leadership that listens, trusts, and respects employees",
    "Technology and tools that make the job easier",
    "Training that keeps pace with the job's demands",
    "Employee safety and wellness support",
    "Community trust and positive engagement",
    "Clear, practical policies that support daily work",
    "Major event preparedness (Temple, Olympics)",
    "Behavioral health response capabilities",
    "Data-driven decision making and transparency",
    "Change management — time for changes to settle before adding more",
  ];
  const priorityEs = [
    "Niveles de personal — para que los empleados puedan descansar y evitar el agotamiento",
    "Pago competitivo, beneficios y equidad en jubilación",
    "Crecimiento profesional — promociones, especialización y oportunidades de desarrollo",
    "Liderazgo que escucha, confía y respeta a los empleados",
    "Tecnología y herramientas que faciliten el trabajo",
    "Capacitación que esté al ritmo de las demandas del trabajo",
    "Seguridad y bienestar de los empleados",
    "Confianza comunitaria y participación positiva",
    "Políticas claras y prácticas que apoyen el trabajo diario",
    "Preparación para eventos importantes (Templo, Olimpiadas)",
    "Capacidades de respuesta de salud conductual",
    "Toma de decisiones basada en datos y transparencia",
    "Gestión del cambio — tiempo para que los cambios se asienten antes de agregar más",
  ];
  add(`    ${choiceOptions}:`);
  (isEn ? priorityEn : priorityEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q29. ${isEn ? "Other priorities not listed above:" : "Otras prioridades no listadas arriba:"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${openText}`);
  add();
  add();

  // SECTION 7: About You
  add(`${isEn ? "SECTION" : "SECCIÓN"} 7: ${isEn ? "ABOUT YOU" : "ACERCA DE USTED"}`);
  add(subsep);
  add(isEn ? "A couple last questions (all responses remain anonymous)" : "Un par de últimas preguntas (todas las respuestas permanecen anónimas)");
  add();

  add(`Q30. ${isEn ? "How long have you been with the department?" : "¿Cuánto tiempo lleva en el departamento?"} ${requiredTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${singleChoice}`);
  add(`    ${choiceOptions}:`);
  const yearsEn = ["0–5 years", "6–10 years", "11–20 years", "21+ years"];
  const yearsEs = ["0–5 años", "6–10 años", "11–20 años", "21+ años"];
  (isEn ? yearsEn : yearsEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q31. ${isEn ? "Are you sworn or professional staff?" : "¿Es juramentado o personal profesional?"} ${optionalTag}`);
  add(`    ${isEn ? "Type" : "Tipo"}: ${singleChoice}`);
  add(`    ${choiceOptions}:`);
  const roleEn = ["Sworn Officer", "Professional Staff"];
  const roleEs = ["Oficial Juramentado", "Personal Profesional"];
  (isEn ? roleEn : roleEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();
  add();
  add(sep);
  add(isEn ? "END OF INTERNAL EMPLOYEE SURVEY" : "FIN DE LA ENCUESTA INTERNA PARA EMPLEADOS");
  add(sep);

  return lines.join("\n");
}


function formatExternalSurvey(lang: "en" | "es"): string {
  const isEn = lang === "en";

  const requiredTag = isEn ? "*REQUIRED" : "*OBLIGATORIO";
  const optionalTag = isEn ? "(Optional)" : "(Opcional)";
  const scaleType = isEn ? "Scale 1–10" : "Escala 1–10";
  const openText = isEn ? "Open text" : "Texto abierto";
  const singleChoice = isEn ? "Single choice" : "Selección única";
  const selectUpTo = (n: number) => isEn ? `Checkboxes — select up to ${n}` : `Casillas — seleccione hasta ${n}`;
  const atLeast1UpTo = (n: number) => isEn ? `Checkboxes — select at least 1, up to ${n}` : `Casillas — seleccione al menos 1, hasta ${n}`;
  const selectAll = isEn ? "Checkboxes — select all that apply" : "Casillas — seleccione todas las que apliquen";
  const choiceOptions = isEn ? "Options" : "Opciones";
  const typeLabel = isEn ? "Type" : "Tipo";

  const sep = "=".repeat(60);
  const subsep = "-".repeat(60);
  const starsep = "*".repeat(60);

  const lines: string[] = [];
  const add = (s: string = "") => lines.push(s);

  const title = isEn ? "SLCPD EXTERNAL SURVEY 2026" : "ENCUESTA EXTERNA DE SLCPD 2026";
  add(sep);
  add(title);
  add(sep);
  add();
  add(isEn
    ? "Your voice matters. Help us build a safer Salt Lake City! This brief survey lets you share what matters most about public safety. Your feedback directly shapes our department's strategy."
    : "Su voz importa. ¡Ayúdenos a construir una Salt Lake City más segura! Esta breve encuesta le permite compartir lo que más importa sobre la seguridad pública. Sus comentarios dan forma directa a la estrategia de nuestro departamento."
  );
  add(isEn ? "100% anonymous — your honesty matters" : "100% anónimo — su honestidad importa");
  add();
  add(isEn
    ? "INITIAL STEP: Respondents first select their role type, which determines which survey branch they see."
    : "PASO INICIAL: Los encuestados primero seleccionan su tipo de rol, lo que determina qué rama de la encuesta ven."
  );
  add(isEn ? "Role options:" : "Opciones de rol:");
  const roles = isEn
    ? [
      "Community Member / Resident — I live in or frequent Salt Lake City neighborhoods",
      "Business Owner / Operator / Employee — I own, operate, or work at a business in Salt Lake City",
      "Criminal Justice Partner — I work in the criminal justice system",
      "Government Partner — I work in a government agency",
      "Nonprofit / Advocacy Organization — I work with a nonprofit or advocacy group",
    ]
    : [
      "Miembro de la Comunidad / Residente — Vivo en o frecuento los vecindarios de Salt Lake City",
      "Dueño / Operador / Empleado de Negocio — Soy dueño, opero o trabajo en un negocio en Salt Lake City",
      "Socio de Justicia Penal — Trabajo en el sistema de justicia penal",
      "Socio Gubernamental — Trabajo en una agencia gubernamental",
      "Organización Sin Fines de Lucro / Defensa — Trabajo con un grupo sin fines de lucro o de defensa",
    ];
  roles.forEach((r, i) => add(`  ${i + 1}. ${r}`));
  add();
  add();

  // ==================== COMMUNITY ====================
  add(starsep);
  add(isEn ? "BRANCH 1: COMMUNITY MEMBER / RESIDENT" : "RAMA 1: MIEMBRO DE LA COMUNIDAD / RESIDENTE");
  add(starsep);
  add();

  let qNum = 1;

  add(`${isEn ? "STEP" : "PASO"} 1: ${isEn ? "YOUR NEIGHBORHOOD" : "SU VECINDARIO"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Which neighborhood do you live in or are most familiar with?" : "¿En qué vecindario vive o con cuál está más familiarizado?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${singleChoice}`);
  const neighborhoods = isEn
    ? ["Avenues", "Capitol Hill", "Central City / Downtown", "East Bench", "East Central", "Fairpark", "Foothill / Sunnyside", "Glendale", "Jordan Meadows", "Liberty Wells", "Marmalade", "Poplar Grove", "Rose Park", "Sugar House", "Westpointe", "Yalecrest", "Other / Outside SLC"]
    : ["Avenues", "Capitol Hill", "Central City / Downtown", "East Bench", "East Central", "Fairpark", "Foothill / Sunnyside", "Glendale", "Jordan Meadows", "Liberty Wells", "Marmalade", "Poplar Grove", "Rose Park", "Sugar House", "Westpointe", "Yalecrest", "Otro / Fuera de SLC"];
  add(`    ${choiceOptions}:`);
  neighborhoods.forEach((n, i) => add(`      ${i + 1}. ${n}`));
  add();

  add(`${isEn ? "STEP" : "PASO"} 2: ${isEn ? "SAFETY & RESPONSIVENESS" : "SEGURIDAD Y CAPACIDAD DE RESPUESTA"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "How safe do you feel in your neighborhood?" : "¿Qué tan seguro se siente en su vecindario?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Unsafe" : "Muy Inseguro"} ... 10 = ${isEn ? "Very Safe" : "Muy Seguro"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Has your feeling of safety improved in the last 6 months?" : "¿Ha mejorado su sensación de seguridad en los últimos 6 meses?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${singleChoice}`);
  add(`    ${choiceOptions}:`);
  const safetyImprEn = ["Yes, improved", "About the same", "No, gotten worse", "Not sure"];
  const safetyImprEs = ["Sí, ha mejorado", "Más o menos igual", "No, ha empeorado", "No estoy seguro"];
  (isEn ? safetyImprEn : safetyImprEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "How responsive is SLCPD to crime in your neighborhood?" : "¿Qué tan receptivo es SLCPD al crimen en su vecindario?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Not Responsive" : "No Receptivo"} ... 10 = ${isEn ? "Very Responsive" : "Muy Receptivo"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Do you feel SLCPD staffing is adequate to meet your community's needs?" : "¿Considera que el personal de SLCPD es adecuado para satisfacer las necesidades de su comunidad?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${singleChoice}`);
  const staffEn = ["Yes, adequate", "Somewhat", "No, not enough", "Not sure"];
  const staffEs = ["Sí, adecuado", "Algo", "No, no es suficiente", "No estoy seguro"];
  add(`    ${choiceOptions}:`);
  (isEn ? staffEn : staffEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`${isEn ? "STEP" : "PASO"} 3: ${isEn ? "SLCPD EFFECTIVENESS" : "EFECTIVIDAD DE SLCPD"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Where do you feel SLCPD is most effective?" : "¿Dónde considera que SLCPD es más efectivo?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectUpTo(4)}`);
  const commEffEn = ["Responding quickly to emergencies", "Investigating and solving crimes", "Customer service and professionalism", "Meeting community needs", "Youth education and outreach", "Traffic safety enforcement", "Keeping neighborhoods informed", "Using technology to improve service", "Listening to community concerns", "Holding offenders accountable", "Supporting victims of crime", "Preventing crime, not just responding to it"];
  const commEffEs = ["Responder rápidamente a emergencias", "Investigar y resolver crímenes", "Servicio al cliente y profesionalismo", "Satisfacer las necesidades de la comunidad", "Educación y alcance juvenil", "Aplicación de seguridad vial", "Mantener informados a los vecindarios", "Usar tecnología para mejorar el servicio", "Escuchar las preocupaciones de la comunidad", "Responsabilizar a los infractores", "Apoyar a las víctimas del crimen", "Prevenir el crimen, no solo responder a él"];
  add(`    ${choiceOptions}:`);
  (isEn ? commEffEn : commEffEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`${isEn ? "STEP" : "PASO"} 4: ${isEn ? "CRIME CONCERNS & PRIORITIES" : "PREOCUPACIONES DE CRIMEN Y PRIORIDADES"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "What are the top crime problems in your community?" : "¿Cuáles son los principales problemas de crimen en su comunidad?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectUpTo(3)}`);
  const crimeEn = ["Property crime (theft, burglary, car break-ins)", "Violent crime (assault, robbery)", "Drug activity", "Gang-related activity", "Traffic safety (speeding, reckless driving)", "Domestic violence", "Vandalism and graffiti", "Public intoxication / substance abuse", "Homelessness-related safety concerns", "Fraud and financial crimes", "Porch piracy and package theft", "Juvenile crime"];
  const crimeEs = ["Delitos contra la propiedad (robo, allanamiento, asalto a vehículos)", "Crimen violento (agresión, robo a mano armada)", "Actividad de drogas", "Actividad relacionada con pandillas", "Seguridad vial (exceso de velocidad, conducción imprudente)", "Violencia doméstica", "Vandalismo y grafiti", "Intoxicación pública / abuso de sustancias", "Preocupaciones de seguridad relacionadas con la falta de vivienda", "Fraude y delitos financieros", "Robo de paquetes y piratería de porches", "Crimen juvenil"];
  add(`    ${choiceOptions}:`);
  (isEn ? crimeEn : crimeEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "What should be SLCPD's top priorities going forward?" : "¿Cuáles deberían ser las principales prioridades de SLCPD en el futuro?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${atLeast1UpTo(5)}`);
  const commPriEn = ["Faster response times", "More visible police presence in neighborhoods", "Better community-police relationships", "Reducing violent crime", "Addressing property crime", "Traffic safety and enforcement", "Youth programs and prevention", "Mental health and crisis response", "Transparency and accountability", "Crime prevention and problem-solving", "Neighborhood-specific policing strategies", "Better communication and public updates", "Officer training and professionalism", "Support for victims and vulnerable populations"];
  const commPriEs = ["Tiempos de respuesta más rápidos", "Mayor presencia policial visible en los vecindarios", "Mejores relaciones comunidad-policía", "Reducir el crimen violento", "Abordar el crimen contra la propiedad", "Seguridad y aplicación del tráfico", "Programas juveniles y prevención", "Salud mental y respuesta a crisis", "Transparencia y rendición de cuentas", "Prevención del crimen y resolución de problemas", "Estrategias policiales específicas del vecindario", "Mejor comunicación y actualizaciones públicas", "Capacitación y profesionalismo de los oficiales", "Apoyo a víctimas y poblaciones vulnerables"];
  add(`    ${choiceOptions}:`);
  (isEn ? commPriEn : commPriEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`${isEn ? "STEP" : "PASO"} 5: ${isEn ? "YOUR VOICE" : "SU VOZ"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "What public safety challenges do you think will be most important for SLCPD to address in the coming years?" : "¿Qué desafíos de seguridad pública cree que serán más importantes para que SLCPD aborde en los próximos años?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Any additional feedback for the department?" : "¿Algún comentario adicional para el departamento?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();
  add();

  // ==================== BUSINESS ====================
  add(starsep);
  add(isEn ? "BRANCH 2: BUSINESS OWNER / OPERATOR / EMPLOYEE" : "RAMA 2: DUEÑO / OPERADOR / EMPLEADO DE NEGOCIO");
  add(starsep);
  add();
  qNum = 1;

  add(`${isEn ? "STEP" : "PASO"} 1: ${isEn ? "ABOUT YOUR BUSINESS" : "SOBRE SU NEGOCIO"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Tell us about your business" : "Cuéntenos sobre su negocio"} ${requiredTag}`);
  add(`    ${typeLabel}: ${singleChoice}`);
  const bizTypeEn = ["Retail/Storefront", "Restaurant/Food Service", "Professional Services/Office", "Healthcare/Medical", "Hospitality/Hotel", "Construction/Trades", "Nonprofit/Community Organization", "Entertainment/Nightlife", "Auto/Transportation", "Other"];
  const bizTypeEs = ["Venta al por menor/Tienda", "Restaurante/Servicio de comida", "Servicios profesionales/Oficina", "Salud/Médico", "Hospitalidad/Hotel", "Construcción/Oficios", "Organización sin fines de lucro/Comunitaria", "Entretenimiento/Vida nocturna", "Auto/Transporte", "Otro"];
  add(`    ${choiceOptions}:`);
  (isEn ? bizTypeEn : bizTypeEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "Which neighborhood is your business located in?" : "¿En qué vecindario se encuentra su negocio?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${singleChoice}`);
  add(`    ${choiceOptions}: ${isEn ? "(Same neighborhood list as Community branch)" : "(Misma lista de vecindarios que la rama Comunitaria)"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "How many employees does your business have?" : "¿Cuántos empleados tiene su negocio?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${singleChoice}`);
  const bizSizeEn = ["1–5 employees", "6–25 employees", "26–100 employees", "100+ employees"];
  const bizSizeEs = ["1–5 empleados", "6–25 empleados", "26–100 empleados", "100+ empleados"];
  add(`    ${choiceOptions}:`);
  (isEn ? bizSizeEn : bizSizeEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "How long has your business been operating?" : "¿Cuánto tiempo ha estado operando su negocio?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${singleChoice}`);
  const bizYearsEn = ["Less than 1 year", "1–5 years", "6–15 years", "16+ years"];
  const bizYearsEs = ["Menos de 1 año", "1–5 años", "6–15 años", "16+ años"];
  add(`    ${choiceOptions}:`);
  (isEn ? bizYearsEn : bizYearsEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`${isEn ? "STEP" : "PASO"} 2: ${isEn ? "SAFETY & CRIME IMPACT" : "SEGURIDAD E IMPACTO DEL CRIMEN"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "How safe do you feel at and around your business?" : "¿Qué tan seguro se siente en y alrededor de su negocio?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Unsafe" : "Muy Inseguro"} ... 10 = ${isEn ? "Very Safe" : "Muy Seguro"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "How visible is SLCPD's presence near your business?" : "¿Qué tan visible es la presencia de SLCPD cerca de su negocio?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Never See Officers" : "Nunca Veo Oficiales"} ... 10 = ${isEn ? "Very Visible" : "Muy Visible"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "How has crime impacted your business operations in the past year?" : "¿Cómo ha impactado el crimen las operaciones de su negocio en el último año?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`Q${qNum++}. ${isEn ? "What types of crime have affected your business?" : "¿Qué tipos de crimen han afectado su negocio?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectUpTo(4)}`);
  const bizCrimeEn = ["Shoplifting and retail theft", "Vandalism and property damage", "Vehicle break-ins (customer/employee)", "Robbery or armed robbery", "Trespassing and loitering", "Drug activity near business", "Burglary (after hours break-in)", "Fraud and financial crimes", "Graffiti", "Employee theft", "Threats or harassment of staff", "Cybercrime or online fraud"];
  const bizCrimeEs = ["Hurto en tiendas y robo minorista", "Vandalismo y daños a la propiedad", "Robos de vehículos (clientes/empleados)", "Robo o robo a mano armada", "Invasión de propiedad y merodeo", "Actividad de drogas cerca del negocio", "Allanamiento (robo fuera de horario)", "Fraude y delitos financieros", "Grafiti", "Robo por empleados", "Amenazas o acoso al personal", "Cibercrimen o fraude en línea"];
  add(`    ${choiceOptions}:`);
  (isEn ? bizCrimeEn : bizCrimeEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`${isEn ? "STEP" : "PASO"} 3: ${isEn ? "SLCPD EFFECTIVENESS" : "EFECTIVIDAD DE SLCPD"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "How responsive is SLCPD when your business reports a crime or concern?" : "¿Qué tan receptivo es SLCPD cuando su negocio reporta un crimen o preocupación?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Not Responsive" : "No Receptivo"} ... 10 = ${isEn ? "Very Responsive" : "Muy Receptivo"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Where do you feel SLCPD is most effective for businesses?" : "¿Dónde considera que SLCPD es más efectivo para los negocios?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectUpTo(4)}`);
  const bizEffEn = ["Responding quickly to business emergencies", "Investigating crimes against businesses", "Patrolling commercial areas regularly", "Connecting businesses with crime prevention resources", "Addressing homelessness impacts on businesses", "Enforcing traffic safety near businesses", "Providing safety assessments for businesses", "Communicating about local crime trends", "Holding repeat offenders accountable", "Supporting business district safety initiatives", "Building relationships with business owners", "Addressing organized retail crime"];
  const bizEffEs = ["Responder rápidamente a emergencias empresariales", "Investigar crímenes contra negocios", "Patrullar áreas comerciales regularmente", "Conectar negocios con recursos de prevención del crimen", "Abordar impactos de la falta de vivienda en negocios", "Hacer cumplir la seguridad vial cerca de negocios", "Proporcionar evaluaciones de seguridad para negocios", "Comunicar sobre tendencias de crimen local", "Responsabilizar a infractores reincidentes", "Apoyar iniciativas de seguridad del distrito empresarial", "Construir relaciones con dueños de negocios", "Abordar el crimen minorista organizado"];
  add(`    ${choiceOptions}:`);
  (isEn ? bizEffEn : bizEffEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`${isEn ? "STEP" : "PASO"} 4: ${isEn ? "PRIORITIES & NEEDS" : "PRIORIDADES Y NECESIDADES"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "What should be SLCPD's top priorities for businesses?" : "¿Cuáles deberían ser las principales prioridades de SLCPD para los negocios?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${atLeast1UpTo(5)}`);
  const bizPriEn = ["Faster police response to business crimes", "More visible police presence in commercial areas", "Dedicated business liaison officers", "Property crime prevention programs", "Retail theft task force", "Better communication about crime trends", "Traffic safety around business districts", "Mental health and crisis response for incidents at businesses", "Organized retail crime enforcement", "Neighborhood-specific business safety plans", "After-hours patrol and security checks", "Business watch programs and partnerships", "Graffiti and vandalism prevention", "Youth employment and diversion programs"];
  const bizPriEs = ["Respuesta policial más rápida a crímenes contra negocios", "Mayor presencia policial visible en áreas comerciales", "Oficiales de enlace empresarial dedicados", "Programas de prevención de delitos contra la propiedad", "Fuerza de tarea contra el robo minorista", "Mejor comunicación sobre tendencias de crimen", "Seguridad vial alrededor de distritos empresariales", "Salud mental y respuesta a crisis para incidentes en negocios", "Aplicación de la ley contra el crimen minorista organizado", "Planes de seguridad empresarial específicos por vecindario", "Patrullaje fuera de horario y controles de seguridad", "Programas de vigilancia empresarial y asociaciones", "Prevención de grafiti y vandalismo", "Programas de empleo juvenil y desvío"];
  add(`    ${choiceOptions}:`);
  (isEn ? bizPriEn : bizPriEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "What specific safety resources or services would most benefit your business?" : "¿Qué recursos o servicios de seguridad específicos beneficiarían más a su negocio?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`${isEn ? "STEP" : "PASO"} 5: ${isEn ? "YOUR VOICE" : "SU VOZ"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Any additional feedback for SLCPD about serving the business community?" : "¿Algún comentario adicional para SLCPD sobre el servicio a la comunidad empresarial?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();
  add();

  // ==================== CRIMINAL JUSTICE ====================
  add(starsep);
  add(isEn ? "BRANCH 3: CRIMINAL JUSTICE PARTNER" : "RAMA 3: SOCIO DE JUSTICIA PENAL");
  add(starsep);
  add();
  qNum = 1;

  add(`${isEn ? "STEP" : "PASO"} 1: ${isEn ? "ABOUT YOU" : "SOBRE USTED"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Organization name" : "Nombre de la organización"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`${isEn ? "STEP" : "PASO"} 2: ${isEn ? "PARTNERSHIP QUALITY" : "CALIDAD DE LA ASOCIACIÓN"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Overall partnership effectiveness" : "Efectividad general de la asociación"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Ineffective" : "Muy Inefectivo"} ... 10 = ${isEn ? "Very Effective" : "Muy Efectivo"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Communication effectiveness" : "Efectividad de la comunicación"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Ineffective" : "Muy Inefectivo"} ... 10 = ${isEn ? "Very Effective" : "Muy Efectivo"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Report/investigation quality" : "Calidad de reportes/investigaciones"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Poor" : "Deficiente"} ... 10 = ${isEn ? "Excellent" : "Excelente"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Multi-agency coordination" : "Coordinación multi-agencia"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Ineffective" : "Muy Inefectivo"} ... 10 = ${isEn ? "Very Effective" : "Muy Efectivo"}`);
  add();

  add(`${isEn ? "STEP" : "PASO"} 3: ${isEn ? "COMMUNICATION & OPERATIONS" : "COMUNICACIÓN Y OPERACIONES"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Where do communication gaps most commonly occur?" : "¿Dónde ocurren más comúnmente las brechas de comunicación?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectAll}`);
  const cjGapsEn = ["Case follow-up", "Report clarity/completeness", "Officer availability for court", "Evidence submission", "Warrants/probable cause documentation", "Interagency coordination", "Critical incident communication", "Victim notification"];
  const cjGapsEs = ["Seguimiento de casos", "Claridad/completitud de reportes", "Disponibilidad de oficiales para el tribunal", "Envío de evidencia", "Documentación de órdenes/causa probable", "Coordinación interagencial", "Comunicación de incidentes críticos", "Notificación a víctimas"];
  add(`    ${choiceOptions}:`);
  (isEn ? cjGapsEn : cjGapsEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "What operational areas need the most improvement?" : "¿Qué áreas operativas necesitan más mejora?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectUpTo(3)}`);
  const cjOpsEn = ["Case processing efficiency", "Evidence handling procedures", "Court preparation and testimony", "Warrant coordination", "Information sharing between agencies", "Behavioral health case coordination", "Juvenile case processing", "Technology/digital evidence capabilities"];
  const cjOpsEs = ["Eficiencia en procesamiento de casos", "Procedimientos de manejo de evidencia", "Preparación y testimonio en tribunal", "Coordinación de órdenes judiciales", "Intercambio de información entre agencias", "Coordinación de casos de salud conductual", "Procesamiento de casos juveniles", "Capacidades de tecnología/evidencia digital"];
  add(`    ${choiceOptions}:`);
  (isEn ? cjOpsEn : cjOpsEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`${isEn ? "STEP" : "PASO"} 4: ${isEn ? "STRATEGIC FOCUS & TRAINING" : "ENFOQUE ESTRATÉGICO Y CAPACITACIÓN"}`);
  add(subsep);
  add(isEn ? "(All questions in this step are optional)" : "(Todas las preguntas en este paso son opcionales)");
  add();

  add(`Q${qNum++}. ${isEn ? "What emerging trends should SLCPD prioritize over the next 3–5 years?" : "¿Qué tendencias emergentes debería priorizar SLCPD en los próximos 3–5 años?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${selectUpTo(3)}`);
  const cjTrendsEn = ["Violent crime", "Property crime", "Drug-related crime", "Behavioral health/mental health response", "Homelessness-related issues", "Repeat offenders", "Juvenile crime", "Technology/digital evidence", "Victim support and services", "Community trust", "Domestic violence"];
  const cjTrendsEs = ["Crimen violento", "Crimen contra la propiedad", "Crimen relacionado con drogas", "Respuesta de salud conductual/mental", "Problemas relacionados con la falta de vivienda", "Infractores reincidentes", "Crimen juvenil", "Tecnología/evidencia digital", "Apoyo y servicios a víctimas", "Confianza comunitaria", "Violencia doméstica"];
  add(`    ${choiceOptions}:`);
  (isEn ? cjTrendsEn : cjTrendsEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "Other emerging trends" : "Otras tendencias emergentes"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`Q${qNum++}. ${isEn ? "What joint training opportunities would benefit both agencies?" : "¿Qué oportunidades de capacitación conjunta beneficiarían a ambas agencias?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${selectAll}`);
  const cjTrainEn = ["Report writing/case preparation", "Legal updates", "Evidence collection/handling", "Testifying in court", "Behavioral health response", "Trauma-informed response", "Interagency coordination protocols", "Digital evidence processing"];
  const cjTrainEs = ["Redacción de reportes/preparación de casos", "Actualizaciones legales", "Recolección/manejo de evidencia", "Testimonio en tribunal", "Respuesta de salud conductual", "Respuesta informada por trauma", "Protocolos de coordinación interagencial", "Procesamiento de evidencia digital"];
  add(`    ${choiceOptions}:`);
  (isEn ? cjTrainEn : cjTrainEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "What single change by SLCPD would have the greatest positive impact on the justice system?" : "¿Qué cambio único de SLCPD tendría el mayor impacto positivo en el sistema de justicia?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Any additional feedback?" : "¿Algún comentario adicional?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();
  add();

  // ==================== GOVERNMENT ====================
  add(starsep);
  add(isEn ? "BRANCH 4: GOVERNMENT PARTNER" : "RAMA 4: SOCIO GUBERNAMENTAL");
  add(starsep);
  add();
  qNum = 1;

  add(`${isEn ? "STEP" : "PASO"} 1: ${isEn ? "ABOUT YOU" : "SOBRE USTED"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Organization name" : "Nombre de la organización"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`${isEn ? "STEP" : "PASO"} 2: ${isEn ? "PARTNERSHIP QUALITY" : "CALIDAD DE LA ASOCIACIÓN"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Overall interagency coordination effectiveness" : "Efectividad general de coordinación interagencial"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Ineffective" : "Muy Ineficaz"} ... 10 = ${isEn ? "Very Effective" : "Muy Eficaz"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Communication between agencies" : "Comunicación entre agencias"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Ineffective" : "Muy Ineficaz"} ... 10 = ${isEn ? "Very Effective" : "Muy Eficaz"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Data sharing and reporting quality" : "Calidad de intercambio de datos y reportes"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Poor" : "Pobre"} ... 10 = ${isEn ? "Excellent" : "Excelente"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Multi-department coordination on public safety" : "Coordinación multi-departamental en seguridad pública"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Ineffective" : "Muy Ineficaz"} ... 10 = ${isEn ? "Very Effective" : "Muy Eficaz"}`);
  add();

  add(`${isEn ? "STEP" : "PASO"} 3: ${isEn ? "COORDINATION & GAPS" : "COORDINACIÓN Y BRECHAS"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Where do coordination gaps most commonly occur?" : "¿Dónde ocurren más comúnmente las brechas de coordinación?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectAll}`);
  const govGapsEn = ["Policy alignment", "Resource sharing", "Data/information exchange", "Public communication consistency", "Budget/funding coordination", "Emergency response protocols", "Community engagement alignment", "Legislative/regulatory compliance"];
  const govGapsEs = ["Alineación de políticas", "Compartir recursos", "Intercambio de datos/información", "Consistencia en comunicación pública", "Coordinación de presupuesto/financiamiento", "Protocolos de respuesta de emergencia", "Alineación de participación comunitaria", "Cumplimiento legislativo/regulatorio"];
  add(`    ${choiceOptions}:`);
  (isEn ? govGapsEn : govGapsEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "Where does SLCPD excel?" : "¿Dónde sobresale SLCPD?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectUpTo(4)}`);
  const govExcelsEn = ["Emergency response", "Community engagement", "Crime reduction strategies", "Interagency task forces", "Public communication", "Youth programs", "Traffic safety", "Data-driven policing", "Victim services", "Transparency and accountability"];
  const govExcelsEs = ["Respuesta de emergencia", "Participación comunitaria", "Estrategias de reducción del crimen", "Fuerzas de tarea interagenciales", "Comunicación pública", "Programas juveniles", "Seguridad vial", "Vigilancia basada en datos", "Servicios a víctimas", "Transparencia y rendición de cuentas"];
  add(`    ${choiceOptions}:`);
  (isEn ? govExcelsEn : govExcelsEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`${isEn ? "STEP" : "PASO"} 4: ${isEn ? "STRATEGIC FOCUS" : "ENFOQUE ESTRATÉGICO"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "What should be the strategic priorities for the next 3–5 years?" : "¿Cuáles deberían ser las prioridades estratégicas para los próximos 3–5 años?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectUpTo(3)}`);
  const govPriEn = ["Violent crime reduction", "Homelessness and public safety", "Behavioral health integration", "Community trust building", "Technology modernization", "Workforce development", "Traffic safety", "Youth crime prevention", "Domestic violence response", "Data sharing infrastructure", "Environmental crimes"];
  const govPriEs = ["Reducción del crimen violento", "Falta de vivienda y seguridad pública", "Integración de salud conductual", "Construcción de confianza comunitaria", "Modernización tecnológica", "Desarrollo de la fuerza laboral", "Seguridad vial", "Prevención del crimen juvenil", "Respuesta a la violencia doméstica", "Infraestructura de intercambio de datos", "Crímenes ambientales"];
  add(`    ${choiceOptions}:`);
  (isEn ? govPriEn : govPriEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "Other priorities not listed above?" : "¿Otras prioridades no listadas arriba?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`Q${qNum++}. ${isEn ? "What single change by SLCPD would most improve government collaboration?" : "¿Qué cambio único de SLCPD mejoraría más la colaboración gubernamental?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Any additional feedback?" : "¿Algún comentario adicional?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();
  add();

  // ==================== NONPROFIT ====================
  add(starsep);
  add(isEn ? "BRANCH 5: NONPROFIT / ADVOCACY ORGANIZATION" : "RAMA 5: ORGANIZACIÓN SIN FINES DE LUCRO / DEFENSA");
  add(starsep);
  add();
  qNum = 1;

  add(`${isEn ? "STEP" : "PASO"} 1: ${isEn ? "ABOUT YOUR ORGANIZATION" : "SOBRE SU ORGANIZACIÓN"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Organization name" : "Nombre de la organización"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`${isEn ? "STEP" : "PASO"} 2: ${isEn ? "PARTNERSHIP QUALITY" : "CALIDAD DE LA ASOCIACIÓN"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Overall collaborative efforts" : "Esfuerzos colaborativos generales"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Ineffective" : "Muy Ineficaz"} ... 10 = ${isEn ? "Very Effective" : "Muy Eficaz"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Communication with your organization" : "Comunicación con su organización"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Ineffective" : "Muy Ineficaz"} ... 10 = ${isEn ? "Very Effective" : "Muy Eficaz"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Responsiveness to meet community needs" : "Capacidad de respuesta para satisfacer las necesidades comunitarias"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Ineffective" : "Muy Ineficaz"} ... 10 = ${isEn ? "Very Effective" : "Muy Eficaz"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Coordination for the clients/populations your agency serves" : "Coordinación para los clientes/poblaciones que atiende su agencia"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Ineffective" : "Muy Ineficaz"} ... 10 = ${isEn ? "Very Effective" : "Muy Eficaz"}`);
  add();

  add(`${isEn ? "STEP" : "PASO"} 3: ${isEn ? "COMMUNITY IMPACT" : "IMPACTO COMUNITARIO"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "Where could SLCPD better support communities?" : "¿Dónde podría SLCPD apoyar mejor a las comunidades?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectAll}`);
  const npSupportEn = ["Behavioral health crisis response", "Homelessness outreach coordination", "Domestic violence response / domestic violence solutions", "Crime victim support", "Youth intervention / youth prevention programs", "Immigrant/refugee community relations", "Re-entry support coordination", "Substance abuse intervention", "Cultural competency", "Language access services"];
  const npSupportEs = ["Respuesta a crisis de salud conductual", "Coordinación de alcance a personas sin hogar", "Respuesta a violencia doméstica / soluciones de violencia doméstica", "Apoyo a víctimas del crimen", "Programas de intervención / prevención juvenil", "Relaciones con comunidades inmigrantes/refugiadas", "Coordinación de apoyo para reintegración", "Intervención por abuso de sustancias", "Competencia cultural", "Servicios de acceso lingüístico"];
  add(`    ${choiceOptions}:`);
  (isEn ? npSupportEn : npSupportEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "Where is SLCPD currently effective?" : "¿Dónde es actualmente efectivo SLCPD?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectUpTo(4)}`);
  const npEffEn = ["Crisis intervention", "Community meetings/engagement", "Providing support to victims", "Youth programs", "Neighborhood safety", "Transparency", "Training and professionalism", "Cultural awareness", "Trauma-informed practices", "Responsiveness to vulnerable populations"];
  const npEffEs = ["Intervención en crisis", "Reuniones/participación comunitaria", "Brindar apoyo a las víctimas", "Programas juveniles", "Seguridad del vecindario", "Transparencia", "Capacitación y profesionalismo", "Conciencia cultural", "Prácticas informadas por el trauma", "Capacidad de respuesta a poblaciones vulnerables"];
  add(`    ${choiceOptions}:`);
  (isEn ? npEffEn : npEffEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`${isEn ? "STEP" : "PASO"} 4: ${isEn ? "STRATEGIC PRIORITIES" : "PRIORIDADES ESTRATÉGICAS"}`);
  add(subsep);
  add();

  add(`Q${qNum++}. ${isEn ? "What should be the top priorities for police-community relations?" : "¿Cuáles deberían ser las principales prioridades para las relaciones policía-comunidad?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${selectUpTo(3)}`);
  const npPriEn = ["De-escalation and crisis response", "Alternative response models (co-responder, etc.)", "Community-based prevention programs", "Identifying new, innovative solutions to crime", "Officer training on cultural competency", "Mental health and substance abuse partnerships", "Youth engagement and mentorship", "Immigrant community trust building", "Transparency, accountability, and review of use-of-force events", "Victim services expansion"];
  const npPriEs = ["Desescalamiento y respuesta a crisis", "Modelos de respuesta alternativa (co-respondedor, etc.)", "Programas de prevención basados en la comunidad", "Identificar soluciones nuevas e innovadoras al crimen", "Capacitación de oficiales en competencia cultural", "Asociaciones de salud mental y abuso de sustancias", "Participación y mentoría juvenil", "Construcción de confianza con comunidades inmigrantes", "Transparencia, rendición de cuentas y revisión de eventos de uso de la fuerza", "Expansión de servicios a víctimas"];
  add(`    ${choiceOptions}:`);
  (isEn ? npPriEn : npPriEs).forEach((o, i) => add(`      ${i + 1}. ${o}`));
  add();

  add(`Q${qNum++}. ${isEn ? "Other priority not listed above?" : "¿Otra prioridad no listada arriba?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`Q${qNum++}. ${isEn ? "What single change by SLCPD would most benefit the clients you help?" : "¿Qué cambio único de SLCPD beneficiaría más a los clientes que usted ayuda?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`Q${qNum++}. ${isEn ? "What change(s) would most help you achieve your agency's goals?" : "¿Qué cambio(s) ayudarían más a lograr los objetivos de su agencia?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();

  add(`Q${qNum++}. ${isEn ? "How well does the police department show empathy and respect while serving your agency and/or clients?" : "¿Qué tan bien demuestra el departamento de policía empatía y respeto al servir a su agencia y/o clientes?"} ${requiredTag}`);
  add(`    ${typeLabel}: ${scaleType}`);
  add(`    1 = ${isEn ? "Very Poorly" : "Muy Mal"} ... 10 = ${isEn ? "Very Well" : "Muy Bien"}`);
  add();

  add(`Q${qNum++}. ${isEn ? "Any additional feedback?" : "¿Algún comentario adicional?"} ${optionalTag}`);
  add(`    ${typeLabel}: ${openText}`);
  add();
  add();
  add(sep);
  add(isEn ? "END OF EXTERNAL SURVEY" : "FIN DE LA ENCUESTA EXTERNA");
  add(sep);

  return lines.join("\n");
}


function downloadTextFile(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}


export default function SurveyExport() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);

  const handleLogin = () => {
    if (password === STRATEGY_PASSWORD) {
      setAuthenticated(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <Navigation />
        <div className="max-w-md mx-auto px-4 py-24">
          <Card className="border-slate-200 shadow-lg">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-slc-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-slc-blue" />
                </div>
                <h1 className="text-2xl font-bold text-slc-navy mb-2">Survey Export</h1>
                <p className="text-slate-500 text-sm">Enter the access code to download survey documents.</p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter access code"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(false); }}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                    className="pr-10"
                    data-testid="input-export-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {error && <p className="text-red-500 text-sm">Incorrect access code. Please try again.</p>}
                <Button onClick={handleLogin} className="w-full bg-slc-blue hover:bg-slc-navy" data-testid="button-export-login">
                  Access
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const files = [
    { label: "Internal Survey — English", filename: "SLCPD_Internal_Survey_EN.txt", generator: () => formatInternalSurvey("en") },
    { label: "Internal Survey — Español", filename: "SLCPD_Internal_Survey_ES.txt", generator: () => formatInternalSurvey("es") },
    { label: "External Survey — English", filename: "SLCPD_External_Survey_EN.txt", generator: () => formatExternalSurvey("en") },
    { label: "External Survey — Español", filename: "SLCPD_External_Survey_ES.txt", generator: () => formatExternalSurvey("es") },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navigation />
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-slc-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-slc-blue" />
          </div>
          <h1 className="text-3xl font-bold text-slc-navy mb-3">Survey Question Export</h1>
          <p className="text-slate-600 max-w-lg mx-auto">
            Download formatted text files of all survey questions. Each file includes question text, field types, required/optional status, and all answer options — ready for copy/paste into ShapeSLC or any other survey tool.
          </p>
        </div>

        <div className="grid gap-4">
          {files.map((file) => (
            <Card key={file.filename} className="border-slate-200 hover:border-slc-blue/30 transition-colors">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-slc-navy" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slc-navy">{file.label}</h3>
                    <p className="text-sm text-slate-400">{file.filename}</p>
                  </div>
                </div>
                <Button
                  onClick={() => downloadTextFile(file.generator(), file.filename)}
                  variant="outline"
                  className="border-slc-blue text-slc-blue hover:bg-slc-blue hover:text-white"
                  data-testid={`button-download-${file.filename}`}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-800">
            <strong>Note:</strong> These files reflect the current survey structure as of this export. If survey questions are updated in the application, re-download to get the latest versions.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
