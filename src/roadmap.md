# Helsinki AI Full-Stack Engineer Roadmap

## Frontend

### 01. JavaScript (modern)

**P1 — learn now**
- [ ] ES6+ syntax
- [x] Destructuring
- [ ] Spread & rest operators
- [ ] Template literals
- [ ] Array methods (map, filter, reduce)
- [ ] Optional chaining (?.)
- [ ] Nullish coalescing (??)
- [ ] Promises & async/await
- [ ] fetch API & error handling
- [ ] ES modules (import/export)
- [ ] DOM basics

**P2 — learn next**
- [ ] Closures & scope
- [ ] Event loop & microtasks
- [ ] localStorage / sessionStorage
- [ ] Custom errors

**P3 — learn later**
- [ ] Generators & iterators
- [ ] Proxy & Reflect
- [ ] Web Workers

### 02. Modern CSS

**P1 — learn now**
- [ ] Flexbox
- [ ] CSS Grid
- [ ] Box model
- [ ] Responsive design (media queries)
- [ ] CSS variables
- [ ] Positioning (relative, absolute, sticky)
- [ ] rem / em / vh / vw units

**P2 — learn next**
- [ ] Transitions & animations
- [ ] Pseudo-classes (:hover, :focus)
- [ ] Dark mode with CSS variables
- [ ] clamp() fluid typography
- [ ] Overflow & scroll behaviour

**P3 — learn later**
- [ ] Container queries
- [ ] CSS @layer
- [ ] View Transitions API

### 03. Tailwind CSS + shadcn/ui

**P1 — Tailwind**
- [ ] Utility class mental model
- [ ] Layout (flex, grid, gap, p, m)
- [ ] Typography utilities
- [ ] Responsive prefixes (sm: md: lg:)
- [ ] State variants (hover: focus: dark:)
- [ ] tailwind.config basics
- [ ] @apply for reusable classes

**P1 — shadcn/ui**
- [ ] Installing & adding components
- [ ] Button, Input, Card, Dialog, Badge
- [ ] Form + react-hook-form
- [ ] Toast (Sonner)
- [ ] Theming with CSS variables

**P2 — learn next**
- [ ] DataTable (TanStack Table)
- [ ] Command palette
- [ ] Sheet & Drawer
- [ ] Skeleton components
- [ ] cn() utility (clsx + tailwind-merge)
- [ ] Custom theme tokens

**P3 — learn later**
- [ ] Tailwind plugins
- [ ] Radix UI primitives (direct)
- [ ] Storybook

### 04. TypeScript

**P1 — learn now**
- [ ] Basic types & interfaces
- [ ] Props typing in React
- [ ] API response typing
- [ ] async/await with types
- [ ] Union & optional types
- [ ] Type inference

**P2 — learn next**
- [ ] Generics basics
- [ ] Enums
- [ ] Type guards
- [ ] Utility types (Partial, Pick, Omit)

**P3 — learn later**
- [ ] Advanced generics
- [ ] Decorators
- [ ] Declaration files (.d.ts)

### 05. React

**P1 — learn now**
- [ ] useState & useEffect
- [ ] useContext
- [ ] Component composition
- [ ] Props & lifting state
- [ ] Loading & error states
- [ ] Lists & conditional rendering

**P2 — learn next**
- [ ] Custom hooks
- [ ] useReducer
- [ ] React Query / TanStack Query
- [ ] Zustand
- [ ] Reusable component patterns

**P3 — learn later**
- [ ] useMemo & useCallback
- [ ] Suspense & error boundaries
- [ ] Redux Toolkit

### 06. Next.js App Router

**P1 — learn now**
- [ ] App Router file structure
- [ ] Server vs client components
- [ ] API routes (route.ts)
- [ ] Loading & error pages
- [ ] Layouts & nested routes
- [ ] Environment variables

**P2 — learn next**
- [ ] Server actions
- [ ] Middleware
- [ ] Authentication (NextAuth / Clerk)
- [ ] Protected routes
- [ ] Vercel deployment

**P3 — learn later**
- [ ] SSG / ISR strategies
- [ ] Image & font optimization
- [ ] Edge runtime

### 07. UI/UX polish

**P1 — learn now**
- [ ] Loading skeletons
- [ ] Empty states
- [ ] Error states with retry
- [ ] Responsive layouts (mobile-first)
- [ ] Accessible form validation

**P2 — learn next**
- [ ] Toast notifications
- [ ] Optimistic UI updates
- [ ] Dark mode support
- [ ] Clean dashboard layout patterns

**P3 — learn later**
- [ ] Animation (Framer Motion)
- [ ] Accessibility audit (a11y)
- [ ] Design tokens & theming

### 08. Testing

**P2 — frontend**
- [ ] Vitest — unit tests
- [ ] React Testing Library
- [ ] Mocking API calls
- [ ] Playwright — E2E basics

**P2 — backend**
- [ ] pytest unit tests
- [ ] FastAPI TestClient
- [ ] Integration tests with test DB
- [ ] Fixtures & mocking

**P3 — learn later**
- [ ] Coverage reporting
- [ ] Contract testing
- [ ] Load testing (Locust)

## Backend

### 09. Python

**P1 — learn now**
- [ ] Type hints
- [ ] Pydantic models
- [ ] async / await
- [ ] List comprehensions
- [ ] Virtual envs / Poetry
- [ ] OOP basics

**P2 — learn next**
- [ ] pytest
- [ ] Dataclasses
- [ ] Error handling patterns
- [ ] Logging
- [ ] Pandas basics

**P3 — learn later**
- [ ] Design patterns
- [ ] Performance profiling

### 10. FastAPI

**P1 — learn now**
- [ ] Path & query params
- [ ] Request / response models
- [ ] Async endpoints
- [ ] Dependency injection
- [ ] JWT authentication
- [ ] CORS setup
- [ ] OpenAPI auto docs

**P2 — learn next**
- [ ] SQLAlchemy ORM
- [ ] Background tasks
- [ ] File uploads
- [ ] WebSockets
- [ ] Middleware & error handlers

**P3 — learn later**
- [ ] Rate limiting
- [ ] GraphQL integration

### 11. API design

**P1 — REST**
- [ ] RESTful principles
- [ ] HTTP methods & status codes
- [ ] URL structure & naming
- [ ] Pagination (cursor & offset)
- [ ] Error response format
- [ ] OpenAPI / Swagger docs
- [ ] Versioning (/v1/)

**P2 — learn next**
- [ ] GraphQL schema & queries
- [ ] WebSockets basics
- [ ] SSE (streaming AI responses)
- [ ] GraphQL vs REST trade-offs

**P3 — learn later**
- [ ] gRPC basics
- [ ] API gateway patterns
- [ ] OWASP API security top 10

### 12. Authentication systems

**P1 — learn now**
- [ ] JWT access tokens
- [ ] Refresh token rotation
- [ ] Password hashing (bcrypt)
- [ ] Protected route middleware
- [ ] Role-based permissions (RBAC)

**P2 — learn next**
- [ ] OAuth 2.0 flow
- [ ] Google login (NextAuth / Clerk)
- [ ] Session management
- [ ] Token blacklisting

**P3 — learn later**
- [ ] SAML / SSO
- [ ] Multi-factor authentication
- [ ] Attribute-based access control

### 13. Background jobs & queues

**P3 — learn later**
- [ ] Queue concepts (producer / consumer)
- [ ] Celery basics with Redis broker
- [ ] Async workers for AI tasks
- [ ] Scheduled jobs (cron)
- [ ] Dramatiq (simpler alternative)
- [ ] Task retries & failure handling

## Database

### 14. PostgreSQL

**P1 — learn now**
- [ ] Schema design
- [ ] SELECT, JOIN, WHERE
- [ ] Indexes
- [ ] Migrations (Alembic)
- [ ] JSONB fields
- [ ] Transactions

**P2 — learn next**
- [ ] Views & materialized views
- [ ] EXPLAIN / ANALYZE
- [ ] Connection pooling (PgBouncer)
- [ ] Row-level security

**P3 — learn later**
- [ ] Partitioning
- [ ] Replication basics
- [ ] Stored procedures

### 15. pgvector

**P1 — learn now**
- [ ] Vector column setup
- [ ] Storing embeddings
- [ ] Cosine similarity search
- [ ] Hybrid search with SQL

**P2 — learn next**
- [ ] HNSW index
- [ ] IVFFlat index
- [ ] L2 & dot product similarity

**P3 — learn later**
- [ ] Scaling vectors at production
- [ ] Partitioned vector tables

### 16. Redis

**P2 — learn next**
- [ ] Key-value basics (GET, SET, TTL)
- [ ] Caching API responses
- [ ] Session storage
- [ ] Rate limiting with Redis
- [ ] Redis with FastAPI

**P3 — learn later**
- [ ] Pub/sub messaging
- [ ] Redis Streams
- [ ] Redis Cluster basics

## AI Engineering

### 17. RAG systems

**P1 — learn now**
- [ ] Embedding models (OpenAI, HuggingFace)
- [ ] Chunking strategies
- [ ] Semantic search
- [ ] Context injection into prompts
- [ ] Basic retrieval pipeline

**P2 — learn next**
- [ ] Hybrid search (BM25 + vector)
- [ ] Reranking
- [ ] Metadata filtering
- [ ] Context window management
- [ ] RAGAs evaluation

**P3 — learn later**
- [ ] HyDE
- [ ] Parent-child chunking
- [ ] Adaptive RAG

### 18. LangChain

**P1 — learn now**
- [ ] LCEL
- [ ] Prompt templates
- [ ] Document loaders & splitters
- [ ] Retrievers
- [ ] Basic chains

**P2 — learn next**
- [ ] Memory modules
- [ ] Tool calling
- [ ] LangSmith (tracing & eval)
- [ ] Output parsers

**P3 — learn later**
- [ ] Custom retriever classes
- [ ] Callbacks & streaming

### 19. AI agents

**P1 — learn now**
- [ ] Tool / function calling
- [ ] ReAct pattern
- [ ] Short-term memory
- [ ] Single-agent loop
- [ ] LangGraph basics

**P2 — learn next**
- [ ] Long-term memory (vector store)
- [ ] Planning & task decomposition
- [ ] Multi-step workflows
- [ ] Agent observability (LangSmith)
- [ ] CrewAI

**P3 — learn later**
- [ ] Multi-agent systems
- [ ] Hierarchical agents
- [ ] Agent evaluation frameworks

### 20. MCP (Model Context Protocol)

**P1 — learn now**
- [ ] MCP concepts & architecture
- [ ] MCP server setup
- [ ] Tool definitions & schemas

**P2 — learn next**
- [ ] Connecting LLMs to external APIs
- [ ] Building a custom MCP server
- [ ] Auth & security in MCP

**P3 — learn later**
- [ ] Multi-server orchestration
- [ ] MCP with LangGraph

### 21. Vector databases

**P1 — learn now**
- [ ] Chroma (local dev)
- [ ] Collections & metadata filtering
- [ ] Similarity search

**P2 — learn next**
- [ ] Pinecone (production)
- [ ] Qdrant
- [ ] Index types (HNSW, IVF)

**P3 — learn later**
- [ ] Weaviate
- [ ] Multi-tenancy

### 22. AI cost optimisation

**P1 — learn now**
- [ ] Token counting & budget limits
- [ ] Streaming responses (SSE)
- [ ] Model selection (cost vs quality)
- [ ] Prompt length optimisation

**P2 — learn next**
- [ ] Prompt caching
- [ ] Caching embeddings (Redis)
- [ ] Batching embedding requests
- [ ] Fallback models

**P3 — learn later**
- [ ] Fine-tuning for cost reduction
- [ ] LLM routing
- [ ] Cost monitoring dashboards

## DevOps & Tooling

### 23. Git & team workflow

**P1 — learn now**
- [ ] Git branching strategy
- [ ] Pull requests & code reviews
- [ ] Merge vs rebase
- [ ] Resolving merge conflicts
- [ ] Conventional commits
- [ ] .gitignore & secrets hygiene

**P2 — learn next**
- [ ] GitHub Actions basics
- [ ] Branch protection rules
- [ ] Squash commits
- [ ] Git stash & cherry-pick

**P3 — learn later**
- [ ] Monorepo setup
- [ ] Git hooks (husky)
- [ ] Semantic versioning

### 24. Docker + deployment

**P1 — learn now**
- [ ] Dockerfile basics
- [ ] docker-compose (multi-service)
- [ ] Environment variables
- [ ] Containerise FastAPI + Postgres
- [ ] Deploy to Railway / Render

**P2 — learn next**
- [ ] GitHub Actions CI/CD
- [ ] Docker image layers & caching
- [ ] Secrets management
- [ ] Health checks

**P3 — learn later**
- [ ] Kubernetes basics
- [ ] Multi-stage builds
- [ ] Container registries (ECR, ACR)

### 25. File storage
category: cl

**P1 — learn now**
- [ ] File uploads in FastAPI
- [ ] S3 / Azure Blob Storage basics
- [ ] Presigned URLs
- [ ] Storing file metadata in DB

**P2 — learn next**
- [ ] Image optimisation & resize
- [ ] CDN basics
- [ ] Public vs private buckets
- [ ] Multipart uploads

**P3 — learn later**
- [ ] Virus scanning uploads
- [ ] Storage lifecycle policies

## Cloud

### 26. AWS — startups & scale-ups

> Dominant cloud for Helsinki startups, scale-ups and product companies (Wolt, Smartly.io). Learn this first if targeting startup roles.

**P1 — learn now**
- [ ] EC2 & Lambda
- [ ] S3 & IAM
- [ ] RDS / Aurora (Postgres)
- [ ] API Gateway
- [ ] ECS (containers)
- [ ] AWS SAA-C03 certification

**P2 — learn next**
- [ ] Bedrock (AI models)
- [ ] CloudFront CDN
- [ ] Secrets Manager
- [ ] CloudWatch logging

**P3 — learn later**
- [ ] EKS (Kubernetes)
- [ ] Step Functions
- [ ] SQS / SNS

### 27. Azure — enterprise & public sector

> Preferred cloud for Finnish enterprise, government and public-sector projects. #1 most-mentioned cloud skill in Helsinki job postings (2026).

**P1 — learn now**
- [ ] Azure OpenAI Service
- [ ] Azure App Service
- [ ] Azure Blob Storage
- [ ] AZ-900 certification

**P2 — learn next**
- [ ] Azure AI Search
- [ ] Azure Functions
- [ ] Azure DevOps / CI-CD
- [ ] Managed identities & IAM

**P3 — learn later**
- [ ] AKS (Kubernetes)
- [ ] Azure Monitor
- [ ] AZ-204 developer cert

## Platforms

### 28. Odoo

> Open-source ERP built on Python. Widely used by Helsinki SMEs and enterprises. Strong in Finnish consulting & integration roles (Reaktor, Vincit, local Odoo partners). Python skills transfer directly.

**P1 — learn now**
- [ ] Odoo architecture (modules, models, views)
- [ ] ORM & model inheritance
- [ ] Custom module development
- [ ] XML views & QWeb templates
- [ ] Python controllers & routes
- [ ] Security rules & access control
- [ ] PostgreSQL integration

**P2 — learn next**
- [ ] RPC / JSON API (Odoo API)
- [ ] Odoo REST API (v16+)
- [ ] Automated actions & scheduled jobs
- [ ] Report generation (QWeb PDF)
- [ ] Multi-company setup
- [ ] Community vs Enterprise differences
- [ ] Module upgrade & migration basics

**P3 — learn later**
- [ ] OWL (Odoo Web Library)
- [ ] Custom dashboards
- [ ] Third-party API integrations
- [ ] Docker deployment of Odoo
- [ ] Odoo.sh hosting

### 29. Medusa.js

> Open-source headless commerce platform (Node.js + TypeScript). Modern alternative to Shopify for product companies. Pairs naturally with Next.js + PostgreSQL — skills you already have.

**P1 — learn now**
- [ ] Medusa v2 architecture
- [ ] Project setup & folder structure
- [ ] Products, variants & inventory
- [ ] Orders & cart flow
- [ ] Customers & authentication
- [ ] Admin API & Storefront API
- [ ] PostgreSQL + Medusa ORM

**P2 — learn next**
- [ ] Custom modules (workflows)
- [ ] Payment provider integration (Stripe)
- [ ] Shipping provider integration
- [ ] Next.js storefront (Medusa starter)
- [ ] Webhooks & events system
- [ ] Multi-region & multi-currency
- [ ] Medusa Admin customisation

**P3 — learn later**
- [ ] Custom fulfillment providers
- [ ] B2B commerce features
- [ ] AI product recommendations (RAG + Medusa)
- [ ] Redis caching with Medusa
- [ ] Docker deployment

## Career & Portfolio

### 30. Communication skills

**P1 — daily habit**
- [ ] Explain architecture in plain language
- [ ] Write clear PR descriptions
- [ ] Document trade-off decisions
- [ ] Give async project updates
- [ ] Ask precise technical questions

**P2 — build over time**
- [ ] Architecture diagram in README
- [ ] Write a blog / LinkedIn post about a project
- [ ] Record a short demo video
- [ ] Present project in mock interview

### 31. Portfolio & GitHub

> Build ONE strong project (AI Travel Assistant or similar) rather than five small ones. Target local companies: Reaktor, Solita, Vincit, Silo AI, Wolt, Hostaway.

**P1 — do now**
- [ ] Proper README (what, why, how to run)
- [ ] Architecture diagram
- [ ] Live demo link
- [ ] Clean commit history
- [ ] Screenshots / GIF of the UI

**P2 — build over time**
- [ ] Tech stack badge list
- [ ] Deployment instructions
- [ ] Pinned repos on GitHub profile
- [ ] GitHub profile README
- [ ] Network on LinkedIn (Reaktor, Solita, Vincit, Silo AI)

**P3 — nice to have**
- [ ] Open source contributions
- [ ] Dev.to / Hashnode blog post
- [ ] Contribution graph activity
