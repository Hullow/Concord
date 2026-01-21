# ARCHITECTURE.md — Transcendence (Discord Clone)

## 1. Context and Objectives

Transcendence is a real-time web application inspired by modern communication platforms.  
The project aims to design a distributed system that allows authenticated users to interact through text and voice exchanges, while managing social relationships (profiles, friends, statuses).

The primary objective is **architectural**: to build a complete, **modular, and maintainable** web application with a clear separation of responsibilities between:
- Frontend
- Application Backend
- Real-time Services
- Persistence

In an academic context, the project involves:
- technology choices imposed by the subject
- a team without formal hierarchy
- a strong need for architectural clarity to enable efficient parallel development

The architecture prioritizes:
- clear and readable module boundaries
- simple integration between components
- the ability to evolve without global refactoring

---

## 2. General Conventions

- The frontend must contain **no critical business logic**
- Business logic and application security are **centralized in the Backend API**
- Only the Persistence Layer may access databases directly
- Internal modules must not expose services to the frontend
- Each module’s responsibilities must remain strictly limited to its scope

---

## 3. Module Breakdown

### 3.1 Frontend — Web Client

**Responsibility / Role**
- Manage the user interface and visual state
- Capture user actions
- Consume application APIs and real-time streams

**Exposes**
- No services (consumer-only module)

---

### 3.2 Backend API — Application Server

**Responsibility / Role**
- Implement core business logic
- Manage users, profiles, and social relationships
- Validate business actions
- Orchestrate interactions between services

**Exposes**
- Documented HTTP API
- Application data schemas (DTOs)

---

### 3.3 Auth / Identity — Identity Management

**Responsibility / Role**
- Authenticate users
- Manage sessions or tokens
- Validate access rights

**Exposes**
- Authentication endpoints or services
- Proofs of identity (tokens, sessions)

---

### 3.4 Realtime Service — Real-Time Communication

**Responsibility / Role**
- Manage persistent connections (WebSocket or equivalent)
- Transmit real-time messages and events
- Manage user presence

**Exposes**
- Real-time communication protocol
- Standardized events and messages

---

### 3.5 Session Management — Connection Management (internal)

**Responsibility / Role**
- Maintain the logical state of active connections
- Associate user ↔ connection
- Coordinate network transport and application logic

**Exposes**
- Nothing (strictly internal module)

---

### 3.6 Persistence Layer — Data Access

**Responsibility / Role**
- Store and retrieve user data, messages, and relationships
- Ensure data consistency and transaction management

**Exposes**
- Data access interfaces (repositories, DAOs)

---

### 3.7 Infrastructure / Configuration

**Responsibility / Role**
- Application deployment, configuration, and execution
- Environment management and startup support

**Exposes**
- Configuration files and tools

---

## 4. Module Relationships and Communication

The main interactions are as follows:

- Frontend -> Backend API: HTTP requests to execute business actions
- Frontend -> Realtime Service: WebSocket connections for real-time exchanges
- Realtime Service -> Auth / Identity: token validation
- Realtime Service -> Backend API: validation of actions according to business logic
- Backend API -> Auth / Identity: access rights verification
- Backend API -> Persistence Layer: access to and storage of application data
- Realtime Service <-> Session Management: connection lifecycle management
- Backend API -> Realtime Service: broadcasting of application events

---

## 5. Technology Families (Examples)

### 5.1 Frontend
- Languages: JavaScript, TypeScript
- Paradigm: Single Page Application (SPA)
- Possible tools: component-oriented UI frameworks

### 5.2 Backend API
- Languages: Node.js, Python, Go, Java, Rust
- Paradigm: REST API or equivalent
- Application server–oriented frameworks

### 5.3 Auth / Identity
- Protocols: JWT, OAuth2, sessions
- Integrated backend implementation or dedicated service
- Security-focused libraries

### 5.4 Realtime Service
- Protocols: WebSocket or equivalent
- Languages: Node.js, Go, Rust, C++
- Paradigm: event-driven programming

### 5.5 Session Management
- Internal implementation within the real-time service
- State- and event-oriented structures

### 5.6 Persistence Layer
- Relational databases (SQL)
- Key-value cache
- Abstract data access tools (ORMs, query builders)

### 5.7 Infrastructure / Configuration
- Containerization
- Automation scripts
- Configuration management tools

