const projectsData = {
  en: [
    {
      title: "Credit & Guarantee Risk Engine",
      description:
        "Internal system that evaluates RUTs across multiple bureaus to automatically assess credit and guarantee risk in under one minute, replacing manual processes.",
      tech: ["Django", "Python", "AWS Lambda", "DynamoDB", "Jenkins"]
    },
    {
      title: "Internal Scoring System",
      description:
        "Developed a custom scoring model that calculates risk ratings based on financial and operational parameters, feeding the company’s decision-making engine.",
      tech: ["Python", "Django", "PostgreSQL", "AWS"]
    },
    {
      title: "Extension Request Chat System",
      description:
        "Frontend and backend feature allowing departments to request and process credit extensions via an internal chat-like interface, improving cross-area communication.",
      tech: ["React", "Django", "Bootstrap", "Tailwind"]
    },
    {
      title: "Process Automation & Integrations",
      description:
        "Automated internal workflows with scheduled Jenkins jobs and AWS serverless functions, integrating third-party APIs and reducing manual operational overhead.",
      tech: ["AWS Lambda", "Jenkins", "Python", "API Gateway"]
    },
    {
      title: "TideSense – XXXI USM Software Fair Winner",
      description:
        "Prototype of a buoy capable of detecting red tides using a Raspberry Pi and aquatic sensors. Responsible for designing and assembling the mechanical casing.",
      tech: ["Raspberry Pi", "Python", "Hardware Design", "Sensors"]
    }
  ],
  es: [
    {
      title: "Motor de Riesgo de Crédito y Garantía",
      description:
        "Sistema interno que evalúa RUTs en múltiples burós para determinar el riesgo de crédito y garantía en menos de un minuto, reemplazando procesos manuales.",
      tech: ["Django", "Python", "AWS Lambda", "DynamoDB", "Jenkins"]
    },
    {
      title: "Sistema de Scoring Interno",
      description:
        "Desarrollo de un modelo de scoring que calcula notas de riesgo basadas en parámetros financieros y operativos, alimentando el motor de decisiones crediticias.",
      tech: ["Python", "Django", "PostgreSQL", "AWS"]
    },
    {
      title: "Sistema de Prórrogas con Interfaz de Chat",
      description:
        "Funcionalidad de frontend y backend que permite solicitar y procesar prórrogas mediante una interfaz tipo chat, mejorando la comunicación entre áreas.",
      tech: ["React", "Django", "Bootstrap", "Tailwind"]
    },
    {
      title: "Automatización e Integraciones de Procesos",
      description:
        "Automatización de flujos internos mediante jobs programados en Jenkins y funciones serverless en AWS, integrando APIs de terceros y reduciendo carga manual.",
      tech: ["AWS Lambda", "Jenkins", "Python", "API Gateway"]
    },
    {
      title: "TideSense - Ganador XXXI Feria de Software USM",
      description:
        "Prototipo de boya capaz de detectar mareas rojas utilizando Raspberry Pi y sensores acuáticos. Responsable del diseño y ensamblaje de la carcasa mecánica.",
      tech: ["Raspberry Pi", "Python", "Diseño Mecánico", "Sensores"]
    }
  ]
};

export function getProjects(language = 'en') {
  return projectsData[language] || projectsData.en;
}