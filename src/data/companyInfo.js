export const COMPANY_INFO = {
    name: "Vorcas Tech Lab",
    website: "https://www.vorcastechlab.com/",
    description: "Vorcas Tech Lab is a technology-driven company providing modern digital solutions for startups and enterprises. The company focuses on building scalable, secure, and innovative software products.",
    services: [
        {
            id: "web_dev",
            title: "Website Development",
            description: "We build responsive and high-performance websites tailored to your brand.",
            keywords: ["website", "web development", "web design", "site"]
        },
        {
            id: "web_app",
            title: "Web Applications",
            description: "Scalable and secure web applications built with modern frameworks.",
            keywords: ["web application", "web app", "webapp", "platform"]
        },
        {
            id: "mobile_app",
            title: "Mobile App Development",
            description: "Native and cross-platform mobile apps for iOS and Android.",
            keywords: ["mobile app", "android", "ios", "iphone", "app development"]
        },
        {
            id: "cloud",
            title: "Cloud Solutions",
            description: "Reliable cloud infrastructure and deployment services using AWS.",
            keywords: ["cloud", "aws", "server", "hosting", "deployment"]
        },
        {
            id: "automation",
            title: "Automation Solutions",
            description: "Streamlining business processes with intelligent automation tools.",
            keywords: ["automation", "automate", "script", "bot"]
        },
        {
            id: "ui_ux",
            title: "UI/UX Design",
            description: "User-centric design creating intuitive and engaging digital experiences.",
            keywords: ["design", "ui", "ux", "interface", "experience", "prototype"]
        }
    ],
    technologies: {
        frontend: ["React", "HTML", "CSS", "JavaScript"],
        backend: ["Node.js", "Python", "Java"],
        cloud: ["AWS"],
        databases: ["PostgreSQL", "MongoDB"]
    },
    careers: {
        roles: ["Internships", "Full-time roles"],
        description: "We are hiring passionate developers and designers.",
        keywords: ["career", "job", "intern", "hiring", "work", "vacancy", "join"]
    },
    contact: {
        email: "contact@vorcastechlab.com",
        workingHours: "Monday to Friday, 9:30 AM – 6:30 PM",
        keywords: ["contact", "email", "phone", "reach", "support", "time", "hour"]
    }
};

export const getBotResponse = (input) => {
    const lowerInput = input.toLowerCase();

    // 1. Check for specific Services
    const matchedService = COMPANY_INFO.services.find(service =>
        service.keywords.some(keyword => lowerInput.includes(keyword))
    );
    if (matchedService) {
        return `We offer **${matchedService.title}**. ${matchedService.description} Would you like to discuss a project related to this?`;
    }

    // 2. Check for general "Services" query
    if (lowerInput.includes("service") || lowerInput.includes("offer") || lowerInput.includes("do you do")) {
        const serviceList = COMPANY_INFO.services.map(s => s.title).join(", ");
        return `At **${COMPANY_INFO.name}**, we offer a wide range of services including: ${serviceList}. Which one are you interested in?`;
    }

    // 3. Check for Technologies / Tech Stack
    if (lowerInput.includes("tech") || lowerInput.includes("stack") || lowerInput.includes("language") || lowerInput.includes("framework")) {
        return `Per our tech stack, we use:\n- **Frontend**: ${COMPANY_INFO.technologies.frontend.join(", ")}\n- **Backend**: ${COMPANY_INFO.technologies.backend.join(", ")}\n- **Cloud**: ${COMPANY_INFO.technologies.cloud.join(", ")}\n- **Databases**: ${COMPANY_INFO.technologies.databases.join(", ")}`;
    }

    // 4. Check for Careers / Jobs
    if (COMPANY_INFO.careers.keywords.some(k => lowerInput.includes(k))) {
        return `${COMPANY_INFO.careers.description} We offer ${COMPANY_INFO.careers.roles.join(" and ")}. Please send your resume to ${COMPANY_INFO.contact.email} if you're interested!`;
    }

    // 5. Check for Contact / Hours
    if (COMPANY_INFO.contact.keywords.some(k => lowerInput.includes(k))) {
        return `You can reach us at **${COMPANY_INFO.contact.email}**. \nOur working hours are **${COMPANY_INFO.contact.workingHours}**.`;
    }

    // 6. Check for Company Description / "Who are you"
    if (lowerInput.includes("who are you") || lowerInput.includes("company") || lowerInput.includes("about") || lowerInput.includes("vorcas") || lowerInput.includes("description")) {
        return `**${COMPANY_INFO.name}**\n${COMPANY_INFO.description}\nWe help startups and enterprises build scalable, secure, and innovative software products.`;
    }

    // 7. General Fallback with lead generation hook
    return "I can help you with Website Development, Mobile Apps, Cloud Solutions, and more. Could you tell me a bit more about what you're looking for?";
};
