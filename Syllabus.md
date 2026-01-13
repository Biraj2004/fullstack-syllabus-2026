# Six Months Structured, Hands-On Curriculum
Designed to take you from Fundamentals to Advanced Concepts

---

## Fundamentals

### Introduction to Computer Networks
- What is Internet..?
- World Wide Web (WWW) Overview
- Data Transferring
- IP Address, Ports
- Internet Service Providers (ISPs)
- Routers

### Domain Name Systems
- What is DNS..?
- How DNS resolves domain names..?
- Types - A, CNAME, MX Records
- DNS Hierarchy - Root, TLDs, Authoritative DNS Servers
- Browser queries to DNS servers for loading websites
- Recursive DNS Resolver

### Client Server Architecture
- Earlier System Architectures
- Need for Client–Server Architecture
- What is a Client Server Model..?
- HTTP Request-Response Cycle
- Web Servers and Web Hosting

### Internet Protocols
- What are Internet Protocol, and why are they needed..?
- TCP/IP
- SYN, SYN-ACK, and ACK
- Data segmentation, Error checking and Retransmission
- UDP - Datagram-based transmission
- Reliability vs Speed
- HTTP, HTTPS
- TLS / SSL
- WebSocket
- WebRTC

---

## Tools

### IDEs
- Need
- Types IDEs
- VSCode
- AI in IDEs

### Terminal
- Role of Terminal
- Basic Commands

### Version Control
- Need for Version Control
- Git
- Github

### AI Assistance
- Don'ts
- Do's
- Available Options

---

## Building Blocks

### Introduction to HTML
- Skeleton for Web
- HTML Tags and Elements
- Building Webpage using HTML
- Working with Texts
- Semantic HTML

### Forms and Inputs
- Creating Forms
- Form Submissions
- Handling different types of input
- HTML5 Inputs - Date, Email, Tel, Rang, Color
- Data Validation

### CSS for Styling
- Cascading Style Sheets
- CSS Box Model
- Styling Texts
- Specificity & CSS Selectors

### Building Responsive Pages [Layouts]
- Layout Techniques in CSS
- Building layouts with Flexbox
- Complex layouts with Grids
- CSS Media Queries

### Advanced CSS
- Pseudo Classes and Pseudo Elements
- Styling Links, Buttons and Forms for Better UX
- CSS Frameworks - Bootstrap, Tailwind CSS
- Animations and Transitions
- Shadows & Gradients
- Popular Libraries

---

## Interacting With Browser

### Introduction to JavaScript
- Role in Web Development
- State of JavaScript in 2026
- Future Scope

### JavaScript Fundamentals
- Hello, world!
- Comments in JavaScript
- Variables and Primitive Data Types
- Types of Operators
- Conditionals [if-else, switch, ternary operator]
- Loops [while, for]

### Functions in JavaScript
- What is Function..?
- Functional Programming Paradigm
- Three Types of Functions [Declaration, Expression, Arrow]
- Parameters and Arguments
- Returning from Function
- Hoisting in JavaScript
- Variable Scope and Closures

### JavaScript Objects
- Object in JavaScript
- Object References and Copying
- Object Methods
- Optional Chaining
- JavaScript Object Notation [JSON]
- Symbol Type

### Data Types in JavaScript
- Strings
- Array Data Structure
- Array Methods
- Iterating Over Arrays
- Date and Time

### Modern JavaScript ES6+ Features
- Destructuring Arrays and Objects
- Template Literals & String Interpolation
- Default Parameters
- Rest and Spread Operator
- Maps and Sets in JavaScript
- WeakMap and WeakSet in JavaScript
- ES6 Modules (import / export)

### Object Oriented JavaScript
- Introduction to OOPs
- Classes and Objects in JavaScript
- Constructors and "this" Keyword
- Prototypal Inheritance
- Polymorphism
- Encapsulation – Private and Protected Properties

---

## Asynchronous JavaScript

### Asynchronous Programming
- Introduction to Asynchronous Programming
- setTimeout and setInterval
- Callbacks and Callback Hell
- JavaScript Promise
- Promises Chaining
- async and await

---

## JavaScript and DOM

### DOM Manipulation
- DOM Tree
- Methods for Accessing DOM
- Updating DOM Content
- Adding and Removing Element

---

## Event Handling

### Browser Events
- Introduction to browser events
- Event Listeners
- Event Bubbling and Capturing
- Event Delegation
- Prevent Default Behaviours and Stopping Propagation

---

## Network Requests

### Fetch API
- Fetch
- Cross Origin Requests
- Fetch API

---

## Advance JavaScript

### Advanced Concepts
- Closures and Lexical Scoping
- Understanding "this" keyword in different context
- Call, Apply and Bind Methods
- Error Handling using try-catch
- Custom Errors

---

## TypeScript Essentials

### Introduction to TypeScript
- JavaScript with Types
- What is TypeScript and Why It Exists
- Thinking in TypeScript
- Installing and Setting Up TypeScript

### Type System
- Basic Types (string, number, boolean, any, unknown)
- Interfaces vs Type Aliases
- Union and Intersection Types

### Generics
- Generic Functions
- Generic Interfaces and Constraints

### TypeScript Tooling
- tsconfig.json Explained
- TypeScript Compiler
- Linting and Formatting with TypeScript

---

## Backend Engineering

### Runtime Environments
- Introduction to Runtime Environments
- Need for JavaScript on Server
- Node.js History
- State of Runtimes in 2026

### Node.js Architecture
- How Node.js differs from Traditional Server-side languages
- Event-driven, Non-Blocking I/O model in Node.js
- Event loop: Microtasks and Macrotasks
- Importance of callbacks and promises in managing asynchronous code

### Your First HTTP Server
- Setting up a simple Node.js App
- HTTP Module
- HTTP Methods [Get, Post, Put, Delete]
- Sending and Receiving Data
- Working with Request and Response Objects

### Express.js for Building Backends
- Simplifying Backend Development with Express
- Setting up and Express App
- Defining Routes
- Dynamic Data [URL Params & Query Strings]
- Middleware in Express

### RESTful API Designs
- RESTful API Paradigm
- Designing Endpoints and Handling HTTP Methods
- Using query params and request body for passing data
- Returning JSON data
- Handling Stats Codes in Response

### Reading and Writing Files
- fs module for file system operations
- Asynchronous vs Synchronous Reading
- Writing files to servers
- Handling file uploads [multer]

### Databases
- Persisting the Data
- SQL vs NoSQL
- MongoDB with Node.js using Mongoose
- PostgreSQL with Node.js
- Using ORMs [Drizzles] for security and DX

### Authentication and Authorization
- What is Authentication and Authorization?
- Stateless Authentication using JWTs
- User Registration and Login Flow
- Password Hashing and Verification (bcryptjs)
- Role Based Access Control (RBAC)
- Securing Routes using Authentication Middleware
- JSON Web Key Set (JWKS)
- OAuth 2.0 and OpenID Connect (OIDC)
- Google Zanzibar Authorization Model (White Paper)

### Real-Time Applications with WebSockets
- How WebSockets Enable Real-Time Communication
- Polling vs WebSockets vs Server-Sent Events (SSE)
- Upgrading HTTP Requests to Full-Duplex Connections
- Setting Up a WebSocket Server (socket.io)
- Sending and Receiving Real-Time Data Between Client and Server
- Use Cases for Real-Time Applications

### API Rate Limiting
- Why rate limiting is important..?
- Implement Rate Limiting [express-rate-limit]
- Configuring custom rate limiters for diff. endpoints
- Handling Rate Limit Exceeded Errors and Responses

### High Throughput Systems
- Introduction to Redis
- Working with Redis Streams
- Building a Rate Limiter from Scratch using Redis and Distributed Locks
- Kafka – Append-Only Log System
- Kafka and Zookeeper Setup using Docker
- Kafka Consumers and Consumer Groups
- Building Pub/Sub, Queue, and CQRS Patterns

### Logging & Monitoring
- Need for Logging
- Structured Logging with Winston and Morgan
- Logging Levels (info, warn, error, debug)
- Storing Logs in Files and External Log Services
- Importance of Monitoring and Observability
- PM2 for Process Management and Performance Monitoring
- Setting Up OpenTelemetry (OTEL) with Axiom and SigNoz

### Deployment
- Deploying Node.js apps on Cloud [Heroku, AWS, DigitalOcen, etc]
- Setting up env variables for production, development and testing
- Configuring reverse proxies with Nginx or Caddy

---

## Building Modern Frontends

### Introduction to React
- What is React
- State of React in 2026
- Virtual DOM and React
- Setting up React App using Vite
- JSX or TSX Syntax
- Rendering

### Components and Props
- Class vs Functional Components
- Passing data using Props
- Children and Default Props
- Prop Drilling
- Building Reusable Components

### States in React
- State and Re-rendering
- Managing state using useState
- Lifting up state to parent
- Conditional Rendering

### React Lifecycle Methods
- Component lifecycles in class components
- React's lifecycle methods
- useEffect hook for side effects
- Data Fetching, Cleanup and DOM Manipulation

### Interactivity in React
- Event Handling (clicks, form submissions and user input)
- Binding Event Handlers in components
- Event Flow Control

### React Hooks
- Need of Hooks in Functional Components
- useContext, useReducer
- useCallback, useMemo
- useRef
- Best practices for working with hooks

### Routing in React Apps
- SPAs
- Client Side Routings
- Routing Libraries [React-Router, Tanstack Router]
- Navigating between components
- Dynamic Routing [URL Params, Query Strings]

### State Management
- Context API for Global State Management
- Creating Context, Providing It and Consuming it in components
- Access and Update Global State
- Avoiding Prop Drilling with Context API

### Forms in React
- Controlled and Uncontrolled Forms in React
- Handling Form Submissions
- Form Validation
- Building Complex forms with Multiple Input fields
- Popular Libraries [React Hook Forms, Tanstack Forms]

### Performance Optimization
- React rendering behaviour
- Performance Bottlenecks
- Memoization and Lazy Loading
- React.memo, useMemo and useCallback
- React Suspense

### Deployment
- Available Platforms - Vercel, Netlify, Heroku, Hostinger, AWS, etc.
- Configure environment variables
- Building react apps for production
- Setting up Continues Deployment

### React Advance Patterns
- Higher Order Components and Render Props
- Compound Components for Reusable logic
- Custom Hooks
- Context Providers and Consumers for State Management

### Scaling React Apps
- Structuring Large-scale React Apps
- Organizing components, hooks, and utilities for maintainability
- Breaking the app into features for better scalability
- Using Client Side state management libraries.

---

## Full Stack Development

### Full Stack Frameworks
- Introduction to Full Stack Frameworks
- What are full stack frameworks..?
- State of Frameworks in 2026

### Next.js Basics
- Why Next.js is so popular..
- Next.js vs React.js
- Setting up Next.js Project
- File Based Routing
- Layouts in Next.js

### Rendering Strategies
- SSG, SSR, ISR
- Server Site Rendering
- Static Site Generation
- Incremental Site Regeneration

### Building APIs in Next.js
- API Routes
- Get, Post, Put, Patch and Delete Operations
- Connecting with DB
- Structured Responses and Error Handling

### Server Actions
- Server Actions vs API Routes
- use server directive
- Implementing Server Actions

---

## AI Integrations

### AI Foundations
- State of AI in 2026
- What is GenAI..?
- LLMs
- Use cases

### Workflows and Agents
- Introduction to Workflows and Agents
- Understanding Workflows
- What are Agents..?
- How they are different from traditional ways

### Inngest
- Orchestration Engine
- Building Workflows using Inngest

### Vercel AI Workflows
- Step
- Sleep
- Hook
- Observability

### AI Agentic Workflows
- Patterns in Agentic Workflows
- Use Cases
- Examples

---

## DevOps for Developers

### Docker
- Docker and it's need
- Creating images and running containers
- Writing Dockerfiles
- Multi-container apps using Docker Compose

### Cloud Deployments
- What is Cloud Computing..?
- Overview of Cloud Providers
- High Availability, Scalability, Fault Tolerance in Cloud
- Cost and Performance

### AWS - EC2
- What is Elastic Compute Cloud
- Setting up an EC2 instance
- EC2 instance types, regions and availability zones
- Connecting using SSH
- Setting up Security Credentials

### Security Groups
- What is Security Groups..?
- Need for Security Groups
- Setting inbound and outbound rules
- Restricting access to your EC2 instance
- Best practices

### Load Balancers
- What is Load Balancers..?
- Need for Load Balancers
- Elastic Load Balancer in AWS
- Configuring Application Load Balancer (ALB)
- Setting up heath checks to monitor

### AWS Cloudfront
- Introduction to AWS Cloudfront
- Need for performance optimization
- Configuring Cloudfront distributions to server static assets
- Caching, Edge Locations, Fast Content Delivery

---

## Production Grade Projects

### Authentication & Authorization Systems
- Building an OIDC-Compatible Authentication Microservice
- System Architecture and Service Boundaries
- User Registration, Login, and Identity Management
- JWT Issuance, Refresh Tokens, and JWKS
- OAuth 2.0 and OIDC Flows (Authorization Code, PKCE)
- Security Hardening and Token Validation
- Logging, Monitoring, and Tracing with OpenTelemetry
- Dockerization and Production Deployment

### Advanced Authorization Systems
- Advanced Authorization System using Recursive Graph Traversal and Tuples
- Authorization Models and Permission Design
- Relationship Tuples and Access Semantics
- Recursive Graph Traversal for Permission Resolution
- Policy Evaluation and Caching Strategies
- Scalability and Performance Optimization
- Zanzibar-Inspired Authorization Design
- Integration with Microservices and APIs

### Scalable Backend Systems
- Build Scalable Backend APIs - Form Builder SASS
- Dynamic Form Schema Design and Validation with Zod
- Type-Safe APIs using tRPC
- MongoDB Data Modeling for Large-Scale Responses
- High-Throughput Form Response Ingestion
- Monorepo Setup using Turborepo
- Authentication and Rate Limiting
- API Documentation using OpenAPI Specification with Scalar

### AI-Powered Platforms
- AI-Powered Code Review
- Next.js Setup with Shadcn UI
- Authentication using BetterAuth
- Monetization using Polar
- GitHub Integration using Octokit
- AI-Powered Code Review using AI SDK
- Async Workflows using Inngest
- Prisma with PostgreSQL for Multi-Tenant SaaS
- Vercel Deployment and Webhook Handling

### Advanced AI Systems
- Build your own v0.dev
- Prompt-to-UI Generation with AI Models
- Server Actions and Secure Execution
- Agentic Workflows using Inngest AgentKit
- Secure Code Execution using E2B
- Clerk Authentication and Billing Integration
- Rate Limiting and Abuse Prevention

### RAG Systems
- Advance RAG System using Inngest
- RAG Architecture and Vector Search Fundamentals
- Document Ingestion and Chunking Pipelines
- Embedding Generation and Storage
- Context Retrieval and Prompt Augmentation
- Background AI Workflows using Inngest
- RAG Quality Evaluation and Guardrails