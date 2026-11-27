const portfolioConfig = {
    // Personal Information
    name: "Senthamizhan M",
    profession: "",
    tagline: "Full Stack Software Engineer for banking systems · Electronics & IoT / Hardware hobbyist",

    // Skills Section - Recruiter Optimized (Clean, No Scores)
    // TOP SKILLS: 10 keywords matching target roles (Banking/Full Stack)
    topSkills: [
        "Java",
        "Spring Boot",
        "Angular",
        "AWS",
        "Microservices",
        "SQL / Oracle",
        "CI/CD (Jenkins)",
        "REST APIs",
        "TypeScript",
        "Docker"
    ],

    // FULL INVENTORY - Organized by Proficiency Level (clean names only)
    skills: {
        expert: [
            {
                category: "Frontend",
                items: [
                    "Angular",
                    "TypeScript",
                    "JavaScript (ES6+)",
                    "HTML5 / CSS3 / SCSS",
                    "RxJS"
                ]
            },
            {
                category: "Backend",
                items: [
                    "Java (8/11/17)",
                    "Spring Boot",
                    "Spring Security / OAuth2 / JWT",
                    "REST APIs",
                    "Microservices Architecture",
                    "Hibernate / JPA",
                    "MyBatis / JDBC"
                ]
            },
            {
                category: "Database",
                items: [
                    "Oracle (12c/19c)",
                    "PostgreSQL",
                    "SQL Optimization / Tuning",
                    "PL/SQL"
                ]
            },
            {
                category: "Testing & Quality",
                items: [
                    "Playwright / MCP",
                    "Cucumber / Gherkin (BDD)",
                    "JUnit / Mockito",
                    "SonarQube / Fortify / Nexus IQ"
                ]
            }
        ],
        proficient: [
            {
                category: "Cloud & DevOps",
                items: [
                    "AWS (EC2, S3, RDS, ECS, Lambda, CloudWatch)",
                    "Docker / Docker Compose",
                    "Jenkins (CI/CD Pipelines)",
                    "GitHub Actions",
                    "Linux Administration / Bash",
                    "Terraform (Basics)",
                    "NGINX / Application Monitoring"
                ]
            },
            {
                category: "Backend (Additional)",
                items: [
                    "Spring Cloud / Spring Data JPA",
                    "Apache Kafka / Message Queues",
                    "SOAP APIs"
                ]
            },
            {
                category: "Database (Additional)",
                items: [
                    "MySQL",
                    "Flyway / Liquibase",
                    "HikariCP / Connection Pooling"
                ]
            },
            {
                category: "Tools & Platforms",
                items: [
                    "Git / Git Flow / GitHub / Bitbucket",
                    "JIRA / Confluence / ServiceNow",
                    "VS Code / IntelliJ IDEA / STS",
                    "Maven / Gradle",
                    "Swagger / OpenAPI"
                ]
            },
            {
                category: "Architecture & Patterns",
                items: [
                    "Microservices Design",
                    "Domain-Driven Design (DDD)",
                    "Event-Driven Architecture",
                    "Clean Architecture / SOLID / GoF Patterns",
                    "Circuit Breaker (Resilience4j)",
                    "API Gateway Pattern"
                ]
            }
        ],
        familiar: [
            {
                category: "Mobile & IoT",
                items: [
                    "Android (Kotlin / Java)",
                    "Raspberry Pi / ESP32 (GPIO, Python)",
                    "USB UART / Serial / I2C / SPI",
                    "Arduino Integration",
                    "MQTT / Modbus / BLE"
                ]
            },
            {
                category: "Real-time & Streaming",
                items: [
                    "WebRTC",
                    "Firebase Realtime / FCM",
                    "WebSockets / SSE / gRPC",
                    "State Machine Design",
                    "Distributed Systems Concepts"
                ]
            },
            {
                category: "AI / Computer Vision",
                items: [
                    "TensorFlow Lite / Keras (Basics)",
                    "CameraX / MediaPipe / ML Kit",
                    "On-device ML Inference",
                    "OpenCV (Android/Python)",
                    "Model Quantization"
                ]
            },
            {
                category: "CAD & Digital Fabrication",
                items: [
                    "Fusion 360 / 3D CAD (Parametric)",
                    "3D Printing (FDM/SLA) / Prototype Design",
                    "PCB Design Basics (KiCad)",
                    "Mechanical Enclosure Design / DFM"
                ]
            },
            {
                category: "Security & Compliance",
                items: [
                    "SAMA / Banking Regulatory Compliance",
                    "AES / RSA / PKI / Secure Boot",
                    "GDPR / PCI-DSS Awareness"
                ]
            }
        ]
    },

    // Professional Experience (Software Engineering)
    experience: [
        {
            role: "Software Engineer",
            company: "Synechron Technologies",
            client: "BNP Paribas",
            domain: "Core Banking & Regulatory Systems (SAMA Integration)",
            period: "Oct 2024 – Present",
            location: "Chennai, India",
            highlights: [
                "MEA Core Banking Application Repatriation (Bahrain → Saudi Arabia): Traveled to Bahrain for Knowledge Transfer (KT) on 6 core banking applications; led repatriation/migration of all applications from Bahrain to KSA driven by SAMA (Saudi Central Bank) regulatory compliance — on-premise only (no cloud permitted due to security constraints); designed and implemented new regulatory services mandated by the Central Bank of Saudi Arabia; managed end-to-end migration: data validation, service reconfiguration, post-migration stabilization, compliance sign-off",
                "AI-Driven Test Automation Platform (Major Achievement): Built Playwright Automation Tester with MCP Integration — Playwright accesses application test URLs, pulls source code from Bitbucket via MCP (Model Context Protocol), and executes tests based on natural-language scenarios with zero manual code written; enables Business Analysts to perform bulk regression testing without engineering dependency; reduces test creation time from days to minutes",
                "End-to-End API Testing Application: Developed AI-assisted API test suite for core banking APIs requiring massive mock service ecosystems; used AI to auto-generate and maintain 100+ mock services for downstream dependencies; achieved comprehensive coverage across complex transaction flows (funds transfer, regulatory reporting, customer onboarding)",
                "Vulnerability Management & Security: Remediated Critical/High vulnerabilities using Fortify (SAST) and Nexus IQ (DAST) on internal Java frameworks; implemented secure coding practices aligned with banking regulatory standards",
                "Process & Tooling: Advanced Jenkins CI/CD pipelines for automated build, test, and deployment; managed JIRA boards for incidents, user stories, defects, and change requests in Agile Scrum/Kanban; collaborated cross-functionally with BA, QA, Infra, and Security teams"
            ]
        },
        {
            role: "Full Stack Developer & Operations",
            company: "Capgemini India Private Limited",
            client: "General Electric – Gas Power",
            domain: "Financial Applications",
            period: "Jun 2021 – Oct 2024 (3 years 4 months)",
            location: "Chennai, India",
            highlights: [
                "Cloud Migration & Modernization: Spearheaded AWS migration of 4 financial apps (EC2, S3, RDS, ECS); directed legacy Java → Spring Boot/Angular modernization; facilitated IE→Chrome migration during IE sunset",
                "Security & Compliance: End-to-end SAST/DAST vulnerability management (Fortify, Nexus IQ); file encryption & data protection (AES, key management); OAuth2/JWT & Spring Security implementation",
                "Performance & Reliability: SQL optimization, Hibernate/JPA tuning, capacity planning for high-volume transactions; incident management achieving 99.9%+ uptime",
                "DevOps & Engineering: Jenkins/Docker CI/CD pipelines; AWS monitoring, scaling & infrastructure management; Linux server administration, Bash automation",
                "Full Stack Delivery & Agile: Angular + Spring Boot development; REST/SOAP APIs; Oracle/PostgreSQL; sprint planning, retrospectives, stakeholder engagement & continuous improvement"
            ]
        }
    ],

    // Professional Projects
    projects: [
        {
            title: "Playwright MCP Automation Framework",
            description: "AI-powered test automation where Playwright accesses test URLs, pulls source from Bitbucket via MCP (Model Context Protocol), and executes tests from natural-language scenarios — zero manual code written. Enables Business Analysts to run bulk regression testing without engineering dependency. Reduces test creation time from days to minutes.",
            technologies: ["Playwright", "MCP", "Bitbucket", "AI/LLM", "TypeScript", "Node.js"],
            link: "#"
        },
        {
            title: "AI-Powered API Test Suite with Mock Automation",
            description: "End-to-end API testing for core banking requiring massive mock ecosystems. Used AI to auto-generate and maintain 100+ mock services for downstream dependencies across funds transfer, regulatory reporting, customer onboarding flows. Achieved comprehensive coverage with minimal manual maintenance.",
            technologies: ["Spring Boot", "AI Mock Generation", "WireMock", "JUnit", "Maven", "REST Assured"],
            link: "#"
        },
        {
            title: "AWS Cloud Migration (4 Financial Applications)",
            description: "Spearheaded migration from on-premises to AWS (EC2, S3, RDS, ECS) with Docker/Jenkins CI/CD. Designed target architecture, executed lift-and-shift with validation, implemented monitoring and auto-scaling. Achieved 40% cost reduction and improved scalability for regulatory banking systems.",
            technologies: ["AWS (EC2, S3, RDS, ECS)", "Docker", "Jenkins", "Linux", "Terraform", "CloudWatch"],
            link: "#"
        },
        {
            title: "Legacy Framework → Spring Boot/Angular Modernization",
            description: "Directed migration of a highly confidential financial application from internal Java framework to Spring Boot + Angular. Designed new architecture, migrated business logic, implemented OAuth2/JWT authentication, and delivered responsive UI. Enhanced scalability, maintainability, and user experience.",
            technologies: ["Spring Boot", "Angular", "Hibernate", "OAuth2/JWT", "PostgreSQL", "Maven"],
            link: "#"
        },
        {
            title: "IE → Chrome Migration & Data Encryption",
            description: "Facilitated migration of legacy Internet Explorer-only applications to Google Chrome during IE sunset. Implemented file encryption and data protection measures (AES, key management) for confidential applications ensuring security compliance and zero data breaches.",
            technologies: ["Angular", "Polyfills", "Browser APIs", "Java Cryptography", "AES", "Key Management"],
            link: "#"
        }
    ],

    // Awards & Certifications
    awardsCerts: [
        {
            type: "award",
            title: "Star Award (×2)",
            issuer: "Business Unit Head, Synechron",
            details: [
                "Resolving Critical Vulnerability on Internal Java Framework",
                "Implementing Critical Business Functionality in Short Timeline"
            ]
        },
        {
            type: "award",
            title: "Kaizen Innovation Awards (×4)",
            issuer: "Senior Director for Delivery, Capgemini",
            details: [
                "Implementing New Business Ideas through Kaizen Methodology",
                "Process Innovation, Automation, Efficiency Gains"
            ]
        },
        {
            type: "certification",
            title: "AWS Certified Cloud Practitioner",
            issuer: "Amazon Web Services",
            details: ["Validation: K98MV70LGJR4Q8WE"]
        }
    ],

    // Technical Breadth & R&D (merged into main flow)
    breadthIntro: "Self-directed projects exploring hardware-software integration, IoT, embedded systems, and digital fabrication. Built to sharpen skills in real-time systems, on-device ML, and state-machine design — directly applicable to banking automation, regulatory tech, and high-reliability software engineering.",

    breadthExperience: [
        {
            role: "Lead Engineer (R&D Lab)",
            company: "Gearbitz Technologies",
            period: "Ongoing (Part-time)",
            location: "Chennai, India",
            highlights: [
                "Industrial Automation & Fabrication: Designed and fabricated custom machines for clients — egg cleaning machine, nano particle coater, ratio dispenser (Dhanvantari Nano Aushadhi, Chennai); fully automated water softener system (Puro Dynamiz, Puducherry); 3D-printed enclosures and product parts (Kosoft IT Solutions)",
                "Face Recognition & Fingerprint Attendance System: Fully designed and fabricated a biometric attendance system running entirely on Raspberry Pi — Linux, Python, OpenCV, 3D-printed enclosure, hardware integration",
                "End-to-End Product Development: CAD (Fusion 360) → 3D Printing → Embedded Firmware → Mobile App → Cloud Integration"
            ]
        }
    ],

    // Showcase Projects (Hardware & IoT)
    breadthProjects: [
        {
            title: "CovidShield - Smart Safety Automation System",
            description: "An Android-based IoT system that automates COVID-19 safety protocols using computer vision and hardware integration. Performs real-time mask detection using TensorFlow Lite, triggers temperature checks via USB UART, and enables contactless sanitization and automated access control using a state-driven workflow.",
            technologies: ["Android (Kotlin)", "TensorFlow Lite", "CameraX", "USB UART", "Arduino", "Computer Vision", "State Machine"],
            link: "https://github.com/Senthamiz13/CovidShield.git"
        },
        {
            title: "Slave Android System - Real-time IoT Control Platform",
            description: "A modular Android-based remote device controller designed for real-time monitoring and hardware interaction. Integrates WebRTC for low-latency video streaming, Firebase for remote command/control, USB UART for microcontroller communication, and TensorFlow Lite for on-device vision processing. Runs as a foreground service enabling persistent, headless operation.",
            technologies: ["Android (Kotlin)", "WebRTC", "Firebase Realtime DB", "USB UART", "TensorFlow Lite", "Room DB", "Foreground Service"],
            link: "https://github.com/Senthamiz13/Slave.git"
        },
        {
            title: "Master NG Web - Remote Device Control Dashboard",
            description: "A web-based control panel built with Angular that manages and interacts with remote Android slave devices. Implements WebRTC for real-time video streaming and Firebase for signaling and device orchestration. Supports live device monitoring, joystick-based control, and bidirectional communication with hardware systems.",
            technologies: ["Angular", "WebRTC", "Firebase Realtime DB", "TypeScript", "SCSS", "RxJS"],
            link: "https://hv-app-199a9.web.app"
        }
    ],

    // Contact Information
    contact: {
        email: "senthamiz13.98@gmail.com",
        phone: "+91 8754 747 359",
        github: "https://github.com/Senthamiz13",
        linkedin: "https://linkedin.com/in/senthamiz"
    },

    // Footer
    year: new Date().getFullYear()
};