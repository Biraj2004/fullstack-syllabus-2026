const syllabusData = [
    {
        "title": "Fundamentals",
        "subsections": [
            {
                "title": "Introduction to Computer Networks",
                "items": ["What is Internet..?", "World Wide Web (WWW) Overview", "Data Transferring", "IP Address, Ports", "Internet Service Providers (ISPs)", "Routers"]
            },
            {
                "title": "Domain Name Systems",
                "items": ["What is DNS..?", "How DNS resolves domain names..?", "Types - A, CNAME, MX Records", "DNS Hierarchy - Root, TLDs, Authoritative DNS Servers", "Browser queries to DNS servers for loading websites", "Recursive DNS Resolver"]
            },
            {
                "title": "Client Server Architecture",
                "items": ["Earlier System Architectures", "Need for Client–Server Architecture", "What is a Client Server Model..?", "HTTP Request-Response Cycle", "Web Servers and Web Hosting"]
            },
            {
                "title": "Internet Protocols",
                "items": ["What are Internet Protocol, and why are they needed..?", "TCP/IP", "SYN, SYN-ACK, and ACK", "Data segmentation, Error checking and Retransmission", "UDP - Datagram-based transmission", "Reliability vs Speed", "HTTP, HTTPS", "TLS / SSL", "WebSocket", "WebRTC"]
            }
        ]
    },
    {
        "title": "Tools",
        "subsections": [
            {
                "title": "IDEs",
                "items": ["Need", "Types IDEs", "VSCode", "AI in IDEs"]
            },
            {
                "title": "Terminal",
                "items": ["Role of Terminal", "Basic Commands"]
            },
            {
                "title": "Version Control",
                "items": ["Need for Version Control", "Git", "Github"]
            },
            {
                "title": "AI Assistance",
                "items": ["Don'ts", "Do's", "Available Options"]
            }
        ]
    },
    {
        "title": "Building Blocks",
        "subsections": [
            {
                "title": "Introduction to HTML",
                "items": ["Skeleton for Web", "HTML Tags and Elements", "Building Webpage using HTML", "Working with Texts", "Semantic HTML"]
            },
            {
                "title": "Forms and Inputs",
                "items": ["Creating Forms", "Form Submissions", "Handling different types of input", "HTML5 Inputs - Date, Email, Tel, Rang, Color", "Data Validation"]
            },
            {
                "title": "CSS for Styling",
                "items": ["Cascading Style Sheets", "CSS Box Model", "Styling Texts", "Specificity & CSS Selectors"]
            },
            {
                "title": "Building Responsive Pages [Layouts]",
                "items": ["Layout Techniques in CSS", "Building layouts with Flexbox", "Complex layouts with Grids", "CSS Media Queries"]
            },
            {
                "title": "Advanced CSS",
                "items": ["Pseudo Classes and Pseudo Elements", "Styling Links, Buttons and Forms for Better UX", "CSS Frameworks - Bootstrap, Tailwind CSS", "Animations and Transitions", "Shadows & Gradients", "Popular Libraries"]
            }
        ]
    },
    {
        "title": "Interacting With Browser",
        "subsections": [
            {
                "title": "Introduction to JavaScript",
                "items": ["Role in Web Development", "State of JavaScript in 2026", "Future Scope"]
            },
            {
                "title": "JavaScript Fundamentals",
                "items": ["Hello, world!", "Comments in JavaScript", "Variables and Primitive Data Types", "Types of Operators", "Conditionals [if-else, switch, ternary operator]", "Loops [while, for]"]
            },
            {
                "title": "Functions in JavaScript",
                "items": ["What is Function..?", "Functional Programming Paradigm", "Three Types of Functions [Declaration, Expression, Arrow]", "Parameters and Arguments", "Returning from Function", "Hoisting in JavaScript", "Variable Scope and Closures"]
            },
            {
                "title": "JavaScript Objects",
                "items": ["Object in JavaScript", "Object References and Copying", "Object Methods", "Optional Chaining", "JavaScript Object Notation [JSON]", "Symbol Type"]
            },
            {
                "title": "Data Types in JavaScript",
                "items": ["Strings", "Array Data Structure", "Array Methods", "Iterating Over Arrays", "Date and Time"]
            },
            {
                "title": "Modern JavaScript ES6+ Features",
                "items": ["Destructuring Arrays and Objects", "Template Literals & String Interpolation", "Default Parameters", "Rest and Spread Operator", "Maps and Sets in JavaScript", "WeakMap and WeakSet in JavaScript", "ES6 Modules (import / export)"]
            },
            {
                "title": "Object Oriented JavaScript",
                "items": ["Introduction to OOPs", "Classes and Objects in JavaScript", "Constructors and \"this\" Keyword", "Prototypal Inheritance", "Polymorphism", "Encapsulation – Private and Protected Properties"]
            }
        ]
    },
    {
        "title": "Asynchronous JavaScript",
        "subsections": [
            {
                "title": "Asynchronous Programming",
                "items": ["Introduction to Asynchronous Programming", "setTimeout and setInterval", "Callbacks and Callback Hell", "JavaScript Promise", "Promises Chaining", "async and await"]
            }
        ]
    },
    {
        "title": "JavaScript and DOM",
        "subsections": [
            {
                "title": "DOM Manipulation",
                "items": ["DOM Tree", "Methods for Accessing DOM", "Updating DOM Content", "Adding and Removing Element"]
            }
        ]
    },
    {
        "title": "Event Handling",
        "subsections": [
            {
                "title": "Browser Events",
                "items": ["Introduction to browser events", "Event Listeners", "Event Bubbling and Capturing", "Event Delegation", "Prevent Default Behaviours and Stopping Propagation"]
            }
        ]
    },
    {
        "title": "Network Requests",
        "subsections": [
            {
                "title": "Fetch API",
                "items": ["Fetch", "Cross Origin Requests", "Fetch API"]
            }
        ]
    },
    {
        "title": "Advance JavaScript",
        "subsections": [
            {
                "title": "Advanced Concepts",
                "items": ["Closures and Lexical Scoping", "Understanding \"this\" keyword in different context", "Call, Apply and Bind Methods", "Error Handling using try-catch", "Custom Errors"]
            }
        ]
    },
    {
        "title": "TypeScript Essentials",
        "subsections": [
            {
                "title": "Introduction to TypeScript",
                "items": ["JavaScript with Types", "What is TypeScript and Why It Exists", "Thinking in TypeScript", "Installing and Setting Up TypeScript"]
            },
            {
                "title": "Type System",
                "items": ["Basic Types (string, number, boolean, any, unknown)", "Interfaces vs Type Aliases", "Union and Intersection Types"]
            },
            {
                "title": "Generics",
                "items": ["Generic Functions", "Generic Interfaces and Constraints"]
            },
            {
                "title": "TypeScript Tooling",
                "items": ["tsconfig.json Explained", "TypeScript Compiler", "Linting and Formatting with TypeScript"]
            }
        ]
    },
    {
        "title": "Backend Engineering",
        "subsections": [
            {
                "title": "Runtime Environments",
                "items": ["Introduction to Runtime Environments", "Need for JavaScript on Server", "Node.js History", "State of Runtimes in 2026"]
            },
            {
                "title": "Node.js Architecture",
                "items": ["How Node.js differs from Traditional Server-side languages", "Event-driven, Non-Blocking I/O model in Node.js", "Event loop: Microtasks and Macrotasks", "Importance of callbacks and promises in managing asynchronous code"]
            },
            {
                "title": "Your First HTTP Server",
                "items": ["Setting up a simple Node.js App", "HTTP Module", "HTTP Methods [Get, Post, Put, Delete]", "Sending and Receiving Data", "Working with Request and Response Objects"]
            },
            {
                "title": "Express.js for Building Backends",
                "items": ["Simplifying Backend Development with Express", "Setting up and Express App", "Defining Routes", "Dynamic Data [URL Params & Query Strings]", "Middleware in Express"]
            },
            {
                "title": "RESTful API Designs",
                "items": ["RESTful API Paradigm", "Designing Endpoints and Handling HTTP Methods", "Using query params and request body for passing data", "Returning JSON data", "Handling Stats Codes in Response"]
            },
            {
                "title": "Reading and Writing Files",
                "items": ["fs module for file system operations", "Asynchronous vs Synchronous Reading", "Writing files to servers", "Handling file uploads [multer]"]
            },
            {
                "title": "Databases",
                "items": ["Persisting the Data", "SQL vs NoSQL", "MongoDB with Node.js using Mongoose", "PostgreSQL with Node.js", "Using ORMs [Drizzles] for security and DX"]
            },
            {
                "title": "Authentication and Authorization",
                "items": ["What is Authentication and Authorization?", "Stateless Authentication using JWTs", "User Registration and Login Flow", "Password Hashing and Verification (bcryptjs)", "Role Based Access Control (RBAC)", "Securing Routes using Authentication Middleware", "JSON Web Key Set (JWKS)", "OAuth 2.0 and OpenID Connect (OIDC)", "Google Zanzibar Authorization Model (White Paper)"]
            },
            {
                "title": "Real-Time Applications with WebSockets",
                "items": ["How WebSockets Enable Real-Time Communication", "Polling vs WebSockets vs Server-Sent Events (SSE)", "Upgrading HTTP Requests to Full-Duplex Connections", "Setting Up a WebSocket Server (socket.io)", "Sending and Receiving Real-Time Data Between Client and Server", "Use Cases for Real-Time Applications"]
            },
            {
                "title": "API Rate Limiting",
                "items": ["Why rate limiting is important..?", "Implement Rate Limiting [express-rate-limit]", "Configuring custom rate limiters for diff. endpoints", "Handling Rate Limit Exceeded Errors and Responses"]
            },
            {
                "title": "High Throughput Systems",
                "items": ["Introduction to Redis", "Working with Redis Streams", "Building a Rate Limiter from Scratch using Redis and Distributed Locks", "Kafka – Append-Only Log System", "Kafka and Zookeeper Setup using Docker", "Kafka Consumers and Consumer Groups", "Building Pub/Sub, Queue, and CQRS Patterns"]
            },
            {
                "title": "Logging & Monitoring",
                "items": ["Need for Logging", "Structured Logging with Winston and Morgan", "Logging Levels (info, warn, error, debug)", "Storing Logs in Files and External Log Services", "Importance of Monitoring and Observability", "PM2 for Process Management and Performance Monitoring", "Setting Up OpenTelemetry (OTEL) with Axiom and SigNoz"]
            },
            {
                "title": "Deployment",
                "items": ["Deploying Node.js apps on Cloud [Heroku, AWS, DigitalOcen, etc]", "Setting up env variables for production, development and testing", "Configuring reverse proxies with Nginx or Caddy"]
            }
        ]
    },
    {
        "title": "Building Modern Frontends",
        "subsections": [
            {
                "title": "Introduction to React",
                "items": ["What is React", "State of React in 2026", "Virtual DOM and React", "Setting up React App using Vite", "JSX or TSX Syntax", "Rendering"]
            },
            {
                "title": "Components and Props",
                "items": ["Class vs Functional Components", "Passing data using Props", "Children and Default Props", "Prop Drilling", "Building Reusable Components"]
            },
            {
                "title": "States in React",
                "items": ["State and Re-rendering", "Managing state using useState", "Lifting up state to parent", "Conditional Rendering"]
            },
            {
                "title": "React Lifecycle Methods",
                "items": ["Component lifecycles in class components", "React's lifecycle methods", "useEffect hook for side effects", "Data Fetching, Cleanup and DOM Manipulation"]
            },
            {
                "title": "Interactivity in React",
                "items": ["Event Handling (clicks, form submissions and user input)", "Binding Event Handlers in components", "Event Flow Control"]
            },
            {
                "title": "React Hooks",
                "items": ["Need of Hooks in Functional Components", "useContext, useReducer", "useCallback, useMemo", "useRef", "Best practices for working with hooks"]
            },
            {
                "title": "Routing in React Apps",
                "items": ["SPAs", "Client Side Routings", "Routing Libraries [React-Router, Tanstack Router]", "Navigating between components", "Dynamic Routing [URL Params, Query Strings]"]
            },
            {
                "title": "State Management",
                "items": ["Context API for Global State Management", "Creating Context, Providing It and Consuming it in components", "Access and Update Global State", "Avoiding Prop Drilling with Context API"]
            },
            {
                "title": "Forms in React",
                "items": ["Controlled and Uncontrolled Forms in React", "Handling Form Submissions", "Form Validation", "Building Complex forms with Multiple Input fields", "Popular Libraries [React Hook Forms, Tanstack Forms]"]
            },
            {
                "title": "Performance Optimization",
                "items": ["React rendering behaviour", "Performance Bottlenecks", "Memoization and Lazy Loading", "React.memo, useMemo and useCallback", "React Suspense"]
            },
            {
                "title": "Deployment",
                "items": ["Available Platforms - Vercel, Netlify, Heroku, Hostinger, AWS, etc.", "Configure environment variables", "Building react apps for production", "Setting up Continues Deployment"]
            },
            {
                "title": "React Advance Patterns",
                "items": ["Higher Order Components and Render Props", "Compound Components for Reusable logic", "Custom Hooks", "Context Providers and Consumers for State Management"]
            },
            {
                "title": "Scaling React Apps",
                "items": ["Structuring Large-scale React Apps", "Organizing components, hooks, and utilities for maintainability", "Breaking the app into features for better scalability", "Using Client Side state management libraries."]
            }
        ]
    },
    {
        "title": "Full Stack Development",
        "subsections": [
            {
                "title": "Full Stack Frameworks",
                "items": ["Introduction to Full Stack Frameworks", "What are full stack frameworks..?", "State of Frameworks in 2026"]
            },
            {
                "title": "Next.js Basics",
                "items": ["Why Next.js is so popular..", "Next.js vs React.js", "Setting up Next.js Project", "File Based Routing", "Layouts in Next.js"]
            },
            {
                "title": "Rendering Strategies",
                "items": ["SSG, SSR, ISR", "Server Site Rendering", "Static Site Generation", "Incremental Site Regeneration"]
            },
            {
                "title": "Building APIs in Next.js",
                "items": ["API Routes", "Get, Post, Put, Patch and Delete Operations", "Connecting with DB", "Structured Responses and Error Handling"]
            },
            {
                "title": "Server Actions",
                "items": ["Server Actions vs API Routes", "use server directive", "Implementing Server Actions"]
            }
        ]
    },
    {
        "title": "AI Integrations",
        "subsections": [
            {
                "title": "AI Foundations",
                "items": ["State of AI in 2026", "What is GenAI..?", "LLMs", "Use cases"]
            },
            {
                "title": "Workflows and Agents",
                "items": ["Introduction to Workflows and Agents", "Understanding Workflows", "What are Agents..?", "How they are different from traditional ways"]
            },
            {
                "title": "Inngest",
                "items": ["Orchestration Engine", "Building Workflows using Inngest"]
            },
            {
                "title": "Vercel AI Workflows",
                "items": ["Step", "Sleep", "Hook", "Observability"]
            },
            {
                "title": "AI Agentic Workflows",
                "items": ["Patterns in Agentic Workflows", "Use Cases", "Examples"]
            }
        ]
    },
    {
        "title": "DevOps for Developers",
        "subsections": [
            {
                "title": "Docker",
                "items": ["Docker and it's need", "Creating images and running containers", "Writing Dockerfiles", "Multi-container apps using Docker Compose"]
            },
            {
                "title": "Cloud Deployments",
                "items": ["What is Cloud Computing..?", "Overview of Cloud Providers", "High Availability, Scalability, Fault Tolerance in Cloud", "Cost and Performance"]
            },
            {
                "title": "AWS - EC2",
                "items": ["What is Elastic Compute Cloud", "Setting up an EC2 instance", "EC2 instance types, regions and availability zones", "Connecting using SSH", "Setting up Security Credentials"]
            },
            {
                "title": "Security Groups",
                "items": ["What is Security Groups..?", "Need for Security Groups", "Setting inbound and outbound rules", "Restricting access to your EC2 instance", "Best practices"]
            },
            {
                "title": "Load Balancers",
                "items": ["What is Load Balancers..?", "Need for Load Balancers", "Elastic Load Balancer in AWS", "Configuring Application Load Balancer (ALB)", "Setting up heath checks to monitor"]
            },
            {
                "title": "AWS Cloudfront",
                "items": ["Introduction to AWS Cloudfront", "Need for performance optimization", "Configuring Cloudfront distributions to server static assets", "Caching, Edge Locations, Fast Content Delivery"]
            }
        ]
    },
    {
        "title": "Production Grade Projects",
        "subsections": [
            {
                "title": "Authentication & Authorization Systems",
                "items": ["Building an OIDC-Compatible Authentication Microservice", "System Architecture and Service Boundaries", "User Registration, Login, and Identity Management", "JWT Issuance, Refresh Tokens, and JWKS", "OAuth 2.0 and OIDC Flows (Authorization Code, PKCE)", "Security Hardening and Token Validation", "Logging, Monitoring, and Tracing with OpenTelemetry", "Dockerization and Production Deployment"]
            },
            {
                "title": "Advanced Authorization Systems",
                "items": ["Advanced Authorization System using Recursive Graph Traversal and Tuples", "Authorization Models and Permission Design", "Relationship Tuples and Access Semantics", "Recursive Graph Traversal for Permission Resolution", "Policy Evaluation and Caching Strategies", "Scalability and Performance Optimization", "Zanzibar-Inspired Authorization Design", "Integration with Microservices and APIs"]
            },
            {
                "title": "Scalable Backend Systems",
                "items": ["Build Scalable Backend APIs - Form Builder SASS", "Dynamic Form Schema Design and Validation with Zod", "Type-Safe APIs using tRPC", "MongoDB Data Modeling for Large-Scale Responses", "High-Throughput Form Response Ingestion", "Monorepo Setup using Turborepo", "Authentication and Rate Limiting", "API Documentation using OpenAPI Specification with Scalar"]
            },
            {
                "title": "AI-Powered Platforms",
                "items": ["AI-Powered Code Review", "Next.js Setup with Shadcn UI", "Authentication using BetterAuth", "Monetization using Polar", "GitHub Integration using Octokit", "AI-Powered Code Review using AI SDK", "Async Workflows using Inngest", "Prisma with PostgreSQL for Multi-Tenant SaaS", "Vercel Deployment and Webhook Handling"]
            },
            {
                "title": "Advanced AI Systems",
                "items": ["Build your own v0.dev", "Prompt-to-UI Generation with AI Models", "Server Actions and Secure Execution", "Agentic Workflows using Inngest AgentKit", "Secure Code Execution using E2B", "Clerk Authentication and Billing Integration", "Rate Limiting and Abuse Prevention"]
            },
            {
                "title": "RAG Systems",
                "items": ["Advance RAG System using Inngest", "RAG Architecture and Vector Search Fundamentals", "Document Ingestion and Chunking Pipelines", "Embedding Generation and Storage", "Context Retrieval and Prompt Augmentation", "Background AI Workflows using Inngest", "RAG Quality Evaluation and Guardrails"]
            }
        ]
    }
];
