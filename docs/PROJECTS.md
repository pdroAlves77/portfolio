# Selected projects — implementation roadmap

The portfolio describes planned work, not completed achievements. Use synthetic data, no employer source code, no proprietary client data, and no real card or banking details.

## Pet Scheduling (existing MVP)

Preserve the existing JavaScript browser MVP. Migrate incrementally to React/TypeScript, Node.js, PostgreSQL and Prisma. Implement authenticated appointment CRUD, availability and overlap prevention, accessibility and error handling. Retain the real existing repository link. Replace the concept visual with a real screenshot once implemented.

## Payment Processing Platform — Java backend (planned)

**Goal:** demonstrate backend engineering and reliable state transitions rather than merely another CRUD.

- Java / Spring Boot modular monolith, PostgreSQL, Docker Compose; start with API and OpenAPI documentation, not a large UI.
- Simulated payment provider and fictional accounts. Lifecycle: created, pending, succeeded, failed and refunded. Store monetary amounts in integer minor units or exact decimals with explicit currencies; never use floating point.
- Enforce idempotency keys, transactional ledger invariants, concurrency-safe balance/state updates and provider event deduplication. Authenticate webhooks, handle retries and reconcile provider status. No real funds, no card data.
- Validate using unit/integration tests covering duplicate requests, concurrent requests, rollback, duplicate callbacks and invalid state transitions. Document architecture, request examples, failure modes and tradeoffs. Add queue infrastructure only if a concrete need arises.

## Enterprise AI Copilot — applied AI / FDE (planned)

**Goal:** demonstrate integrating AI with a concrete customer workflow, rather than building a generic chatbot.

- Use a fictitious support/operations team. Ingest synthetic documents; answer with retrieved evidence and citations. Define an evaluation dataset with groundedness and task completion checks.
- Python / FastAPI backend, React interface, PostgreSQL persistence and optional pgvector extension for retrieval. Implement one provider adapter initially; Ollama or a model API can be selected at implementation time.
- Add LangGraph orchestration only when tool routing or multi-step state needs it; n8n can connect approved workflows. Start with read-only tools, then introduce a human-approved mock ticket action. Validate permissions, tool schemas, injection-resistant handling of untrusted documents, and audit trails. Treat retrieved text as untrusted data, not instructions.
- Provide configurable integration settings, a simulated customer onboarding path, evaluation results and reproducible setup. Measure retrieval quality and latency against a fixed test set; do not invent metrics. Demonstrate the problem, integration, outcome and iteration process in the case study.
