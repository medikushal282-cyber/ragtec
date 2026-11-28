# 📖 RAGSec: Files & Features Master Reference (Exhaustive Guide)
**Document ID:** `RAGSEC-DOC-02` | **Version:** `1.0.0 Production` | **Classification:** Master Technical Documentation & Viva Reference

---

## Guide Structure & Format
For every core file and feature across the RAGSec ecosystem, this document provides:
1. **Metadata & UI Binding:** File path, component role, and linked frontend views/endpoints.
2. **🎓 Viva-Answerable Technical Explanation:** Compact, authoritative, keyword-dense explanation (< 200 words) tailored for professors, examiners, and security architects.
3. **🧸 5-Year-Old Explanation (ELI5):** A simplified, jargon-free explanation using relatable everyday analogies (playroom, toy box, superhero, magic notebook).

---

# SECTION 1: Backend Infrastructure & Core Services

---

### 1.1 `ragsec/backend/run_server.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\run_server.py`
* **Role:** Server Entry Point, Port Arbiter & Subprocess Supervisor
* **Bound UI / API:** Binds FastAPI to `http://127.0.0.1:8000`

> 🎓 **Viva Explanation (< 200 words):**  
> `run_server.py` acts as the operational process supervisor for the RAGSec Python backend. Prior to bootstrapping Uvicorn, it executes defensive pre-flight network checks, inspecting socket availability on port 8000 using native `socket.bind()` probes. If orphaned processes or zombie listeners occupy the port, it invokes OS process cleanup to prevent `EADDRINUSE` collision exceptions. It then launches the FastAPI ASGI instance with asynchronous event loops and optimized thread pools, ensuring immediate availability of all telemetry endpoints.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> Think of this as the master key that turns on the lights in the clubhouse. Before opening the doors, the clubhouse guard checks if an unauthorized person is sitting in his chair. If someone is, he politely tells them to leave so the real club activities can begin smoothly!

---

### 1.2 `ragsec/backend/app.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\app.py`
* **Role:** FastAPI Application Factory, Middleware Pipeline & Route Hub
* **Bound UI / API:** Base router handling CORS, lifespan hooks, and routing table

> 🎓 **Viva Explanation (< 200 words):**  
> `app.py` initializes the central FastAPI application instance and orchestrates the service life-cycle. It configures permissive Cross-Origin Resource Sharing (CORS) middleware to facilitate seamless REST and streaming communication with the Next.js frontend running on port 3000. During its startup lifespan hook, it initializes the SQLite database schema, establishes the File Integrity Monitoring (FIM) background thread, and registers modular API routers across active threats, audit streams, fleet nodes, and CTI retrieval.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This is like the castle's grand reception hall. Every messenger who runs in with news from other rooms has to pass through this front desk, which makes sure only friendly messengers are allowed in and directs each note to the correct room.

---

### 1.3 `ragsec/backend/config.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\config.py`
* **Role:** Centralized Hyperparameter, Model Registry & Environment Store
* **Bound UI / API:** Injected across all backend services via `settings` singleton

> 🎓 **Viva Explanation (< 200 words):**  
> `config.py` employs Pydantic v2 `BaseSettings` to enforce strict type-safe configuration across the platform. It defines operational hyperparameters, including the dense embedding model (`BAAI/bge-small-en-v1.5`), vector dimensions (384), cross-encoder reranker (`cross-encoder/ms-marco-MiniLM-L-6-v2`), and Groq LPU models (`llama-3.3-70b-versatile`). It provides dynamic canonical path resolution for `monitored_workspace`, ensuring deterministic workspace directory tracking across diverse operating system hosts.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This is the castle rulebook. It contains the phone numbers of all the superheroes, the map showing where the toy box is kept, and the exact rules on when the guards should sound the alarm.

---

### 1.4 `ragsec/backend/models.py` & `domain/soc_models.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\models.py` & `domain/soc_models.py`
* **Role:** Domain Entities, Pydantic DTOs & Threat Enums
* **Bound UI / API:** Serialized into JSON payloads for all UI components

> 🎓 **Viva Explanation (< 200 words):**  
> These files define the strongly-typed domain model schemas governing all SOC data structures. Utilizing Pydantic, they declare data transfer objects (DTOs) for filesystem events, threat classifications, MITRE ATT&CK mappings, and remediation commands. Enums strictly delineate threat states (`BENIGN`, `THREAT`, `UNKNOWN`) and severity thresholds (`low`, `medium`, `high`, `critical`), ensuring zero serialization schema mismatches between Python backend services and TypeScript frontend interfaces.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> These are blank forms with neat little boxes. Whenever a guard finds something strange, they fill out this exact form: what it looks like, how dangerous it is, and what sticker (red for danger, green for safe) needs to be placed on it.

---

### 1.5 `ragsec/backend/db/database.py` & `ragsec.db`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\db\database.py` & `ragsec.db`
* **Role:** High-Concurrency SQLite Persistence Engine with WAL Mode
* **Bound UI / API:** Threat Center feed, audit log exports, historical velocity analytics

> 🎓 **Viva Explanation (< 200 words):**  
> `database.py` provides an asynchronous thread-safe persistence layer over SQLite (`ragsec.db`). It executes startup database migrations, creating indexed tables for file events, threat telemetry, quarantine actions, and analyst audit logs. To prevent database lock contention during high-velocity event ingestion, it enforces **Write-Ahead Logging (WAL) mode** (`PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL;`), allowing concurrent readers and writers without blocking.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This is a giant magic notebook that never runs out of pages. Ten guards can read from the notebook at the very same second another guard is writing down a new clue, and the pages never tear or get smudged!

---

# SECTION 2: File Ingestion & File Integrity Monitoring (FIM)

---

### 2.1 `ragsec/backend/ingestion/fim/watcher.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\ingestion/fim/watcher.py`
* **Role:** Real-Time Operating System Filesystem Hook & Debounce Engine
* **Bound UI / API:** Threat Center (`ThreatCenter.tsx`) live event feed

> 🎓 **Viva Explanation (< 200 words):**  
> `watcher.py` implements the autonomous File Integrity Monitoring (FIM) subsystem using the Python `watchdog` library. It hooks directly into Windows kernel `ReadDirectoryChangesW` APIs to intercept atomic filesystem modifications (`on_created`, `on_modified`, `on_deleted`). To handle non-atomic multi-part file writes, it incorporates an internal 500ms sliding-window debounce dictionary per file path, guaranteeing that analysis triggers only after file writes have fully concluded.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> Imagine a magic bell attached to your toy box. Every time someone touches a toy, the bell rings! But the guard waits half a second until the person finishes putting the toy down before running over to inspect it.

---

### 2.2 `ragsec/backend/ingestion/fim/scanner.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\ingestion/fim/scanner.py`
* **Role:** On-Demand Workspace Batch Scanner & Integrity Auditor
* **Bound UI / API:** Triggered by "Scan Workspace" button in topbar HUD

> 🎓 **Viva Explanation (< 200 words):**  
> While `watcher.py` observes streaming delta changes, `scanner.py` provides comprehensive on-demand directory walks across the entire target workspace. It enumerates all files, skipping excluded virtual environments and git metadata, computes cryptographic SHA-256 hashes, checks file size boundaries, and submits all discovered resources into the static analysis pipeline to establish a verified baseline of workspace integrity.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> When the teacher says "Inspection Time!", this guard walks around the entire classroom, checks every single backpack and drawer from top to bottom, and makes sure not a single dangerous toy is hiding anywhere.

---

### 2.3 `ragsec/backend/ingestion/live_threat_feed_service.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\ingestion/live_threat_feed_service.py`
* **Role:** Event Dispatcher & Real-Time Event Pipeline Bridge
* **Bound UI / API:** Serves `/api/fim/events` and Server-Sent Event (SSE) streams

> 🎓 **Viva Explanation (< 200 words):**  
> This service acts as the orchestration middleware between raw filesystem event handlers and downstream threat evaluation pipelines. It receives debounced file records, enriches them with OS metadata, assigns unique UUID tracking identifiers, persists the entry into SQLite, and pushes notifications to registered real-time listeners.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This guard takes the clue from the bell-ringer, puts a shiny numbered sticker on it, files a copy in the cabinet, and shouts through a megaphone so everyone in the room hears about it instantly.

---

# SECTION 3: Static Analysis, AST & Heuristic Classification

---

### 3.1 `ragsec/backend/analysis/static_analyzer.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\analysis/static_analyzer.py`
* **Role:** Abstract Syntax Tree (AST) Inspector, Shannon Entropy Calculator & Auto-Remediator
* **Bound UI / API:** File & Code Explorer (`FileThreatScannerView.tsx`)

> 🎓 **Viva Explanation (< 200 words):**  
> `static_analyzer.py` implements multi-stage static analysis without executing target code. It calculates **Shannon Entropy** ($H = -\sum p_i \log_2 p_i$) across byte distributions; values exceeding $4.8$ denote obfuscated strings, while $H > 6.8$ detects packed shellcode. For Python code, it compiles the script into an Abstract Syntax Tree (AST) using `ast.parse()` and recursively visits nodes to flag dangerous operations (`os.system`, `subprocess.Popen`, raw SQL string concatenations). Crucially, it houses code generation logic to synthesize safe parameterized query replacements.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> Before reading a storybook, the guard uses an X-ray scanner on it. If the words are all scrambled in alien code or have hidden scissors glued inside, the X-ray spots them immediately! It also replaces bad scissors with safe, plastic safety scissors.

---

### 3.2 `ragsec/backend/analysis/file_classifier.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\analysis/file_classifier.py`
* **Role:** Deterministic Signal Aggregator & Threat Verdict Resolver
* **Bound UI / API:** Threat cards, severity badges (`low`, `medium`, `high`, `critical`)

> 🎓 **Viva Explanation (< 200 words):**  
> `file_classifier.py` synthesizes deterministic signals from the static analyzer (weighted AST findings, entropy flags, regex patterns) with neural LLM outputs. It computes a cumulative risk score ($0.0 - 100.0$) and maps the result to a discrete severity tier. If deterministic static rules find zero anomalies and entropy is low, it emits a `BENIGN` verdict in < 5ms, avoiding expensive LLM API invocations.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This guard looks at all the clues collected so far. If there are no sharp edges and no strange smells, he gives the toy a green "Safe to Play" badge so the kids can keep playing with it without waiting!

---

### 3.3 `ragsec/backend/pipeline/classifier.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\pipeline/classifier.py`
* **Role:** Rule-Based Regex Threat Signature Engine
* **Bound UI / API:** Fast-path categorization in Threat Center

> 🎓 **Viva Explanation (< 200 words):**  
> `classifier.py` houses the `RuleBasedClassifier`, a high-throughput pattern matching engine mapping text payloads against compiled regular expressions representing 10 MITRE/CWE categories: Ransomware (e.g., `vssadmin delete shadows`), Phishing (`credential harvest`), Spyware (`keylogger`), and Command Injection. It serves as an ultra-low latency fallback when neural inference is unavailable.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This is a quick lookup sheet with pictures of bad things—like sneaky traps or mean monsters. If something matches a picture on the sheet, the guard shouts the monster's name right away.

---

### 3.4 `ragsec/backend/analysis/controlled_replicator.py` & `threat_lab_engine.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\analysis/controlled_replicator.py`
* **Role:** Controlled Attack Simulation & Threat Lab Engine
* **Bound UI / API:** Diagnostics & Lab (`ActiveThreatReplicatorView.tsx`)

> 🎓 **Viva Explanation (< 200 words):**  
> Located under `analysis/`, these components power RAGSec's Threat Lab. They enable security engineers to safely inject simulated attack vectors (e.g., synthetic ransomware notes, reverse shells, SQL injection scripts) into an isolated test enclave (`monitored_workspace/threat_lab/`). The engine verifies that the entire autonomous FIM-to-Mitigation loop detects, categorizes, and alerts on the simulated threat without escaping the sandbox.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This is a safe practice zone—like a padded playroom. The guards practice catching pretend bad guys here to make sure their nets, walkie-talkies, and whistles are working perfectly before real trouble happens!

---

# SECTION 4: Dense Vector RAG & Transformer Models

---

### 4.1 `ragsec/backend/retrieval/embedder.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\retrieval/embedder.py`
* **Role:** Dense Vector Embedding Generator (`BAAI/bge-small-en-v1.5`)
* **Bound UI / API:** Injected into vector search pipelines and CTI retrieval

> 🎓 **Viva Explanation (< 200 words):**  
> `embedder.py` generates 384-dimensional unit-normalized dense embeddings from text strings using the `BAAI/bge-small-en-v1.5` transformer model via the `sentence-transformers` library. It maintains an in-memory embedder cache to eliminate model re-initialization penalties. For environments lacking GPU acceleration or internet connectivity, it features a deterministic seed-hashed feature vectorizer fallback, ensuring continuous mathematical vector generation.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This turns words and sentences into a secret map with numbers. Sentences that mean the same thing get numbers that sit very close together on the map, making them super easy to find!

---

### 4.2 `ragsec/backend/retrieval/reranker.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\retrieval/reranker.py`
* **Role:** Cross-Encoder Semantic Relevance Refinement Model
* **Bound UI / API:** Vector retrieval refinement before prompt construction

> 🎓 **Viva Explanation (< 200 words):**  
> While bi-encoders produce independent query and document vectors, `reranker.py` applies the `cross-encoder/ms-marco-MiniLM-L-6-v2` model to perform joint cross-attention over `[Query, Candidate]` pairs. It computes raw logit relevance scores, reordering candidate CTI chunks to ensure that only the most contextually relevant attack techniques are presented to the LLM context window.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> After pulling out the 10 closest storybooks, a very smart reader looks at each book side-by-side with the question and picks the absolute best 2 books to read first.

---

### 4.3 `ragsec/backend/retrieval/vector_store.py` & `retriever.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\retrieval/vector_store.py`
* **Role:** Vector Database Abstraction & Similarity Search Engine
* **Bound UI / API:** Powers CTI lookup tools in Copilot and Groq reasoning

> 🎓 **Viva Explanation (< 200 words):**  
> `vector_store.py` and `retriever.py` implement the vector indexing and retrieval infrastructure. They interface with ChromaDB or an in-memory cosine similarity store, indexing chunked CTI knowledge documents from `ragsec/data/raw/demo_corpus.json`. The retriever enforces configurable similarity thresholds (e.g., $0.65$ for high severity) and source diversity policies to guarantee reliable context injection.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This is a giant bookshelf organized with magical bookmarks. When you ask a question, the bookshelf hands you the exact 3 pages that give the right answer!

---

# SECTION 5: Autonomous AI Reasoning & Governance

---

### 5.1 `ragsec/backend/analysis/groq_threat_agent.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\analysis/groq_threat_agent.py`
* **Role:** Autonomous Groq LPU Threat Reasoning Agent & Tool Caller
* **Bound UI / API:** Threat Center AI reasoning, Copilot Chat

> 🎓 **Viva Explanation (< 200 words):**  
> `groq_threat_agent.py` is RAGSec's autonomous reasoning core. It connects to Groq's Language Processing Units (LPUs) executing `llama-3.3-70b-versatile` with sub-180ms latency. The agent is endowed with four autonomous security tools: `tool_calculate_entropy`, `tool_search_threat_kb`, `tool_decode_payload` (Base64/Hex unmasking), and `tool_scan_pe_imports` (Windows API injection detection). It iteratively calls tools to deconstruct suspicious files, producing explainable JSON threat verdicts.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This is our superhero detective! When something strange happens, he uses his four detective tools—a magnifying glass for secret codes, a library card to look up monster books, and an X-ray machine. He solves the mystery faster than a blink!

---

### 5.2 `ragsec/backend/governance/policy.py`, `abstention.py` & `confidence.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\governance/`
* **Role:** AI Hallucination Guardrails, Abstention & Confidence Calibration
* **Bound UI / API:** Governance Lab (`GovernanceLabView.tsx`)

> 🎓 **Viva Explanation (< 200 words):**  
> These modules implement the AI governance framework. If the vector retrieval similarity score falls below the required threshold for a given severity tier (e.g., $< 0.65$), `abstention.py` triggers an **autonomous abstention**, preventing the model from hallucinating a false diagnosis. Instead, the system marks the incident as `UNKNOWN - MANUAL_TRIAGE_REQUIRED`, guaranteeing dependable enterprise compliance.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> If the detective is not 100% sure what kind of monster it is, this rule forbids him from guessing! Instead, he raises his hand and says: "I don't know for sure, let's call the senior teacher to take a look."

---

# SECTION 6: Fleet Management, Mitigation & Remediation

---

### 6.1 `ragsec/backend/api/fleet_routes.py` & `fleet_registry.json`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\api/fleet_routes.py` & `data/fleet_registry.json`
* **Role:** Distributed Sentinel Mesh Registry & Node Coordinator
* **Bound UI / API:** Fleet & SIEM View (`FleetFimView.tsx`)

> 🎓 **Viva Explanation (< 200 words):**  
> This subsystem tracks all distributed endpoints across corporate subnets. `fleet_registry.json` persists node attributes (Hostname, IP address, MAC, Segment, Agent Version, Active Threats). `fleet_routes.py` exposes REST endpoints enabling remote laptops (e.g., "Hari's Laptop") to enroll into the sentinel mesh, undergo asynchronous ping/health audits, and synchronize sandboxed isolation enclaves.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This is a walkie-talkie roster. Every guard in every room in the school signs their name and room number on this board. That way, the main guard knows who is on duty and can call them instantly!

---

### 6.2 `ragsec/backend/domain/mitigation.py` & `api/soc_mitigation_routes.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\domain/mitigation.py`
* **Role:** Safe Quarantine Enclave, Permission Stripper & Rollback Manager
* **Bound UI / API:** Mitigation & Playbooks (`MitigationPlaybooksView.tsx`)

> 🎓 **Viva Explanation (< 200 words):**  
> These components execute containment actions under Human-In-The-Loop (HITL) authorization. When an analyst approves a quarantine action, `mitigation.py` calculates an SHA-256 and CRC32 manifest, strips all execution bits (`chmod 0o444`), appends `.quarantine`, and moves the file to `monitored_workspace/threat_lab/quarantine/`. If remediation is triggered, it writes the AST-remediated secure patch while maintaining a backup for instant **1-Click Rollback**.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> When a dangerous toy is found, this guard picks it up with rubber gloves and puts it into a locked glass timeout box so nobody can get hurt. If it turns out it was just a regular toy, the guard can unlock the box and put it right back!

---

### 6.3 `ragsec/backend/domain/audit.py`
* **Path:** `C:\Projects\RAGTEC\ragsec\backend\domain/audit.py`
* **Role:** Tamper-Evident Audit Ledger & Compliance Logging
* **Bound UI / API:** "Export SOC Audit" button in topbar HUD

> 🎓 **Viva Explanation (< 200 words):**  
> `audit.py` records every analytical decision, human approval, quarantine action, and rule modification into an append-only audit trail in the SQLite WAL store. It supports exporting compliance reports in JSON and CSV formats matching SOC2 and ISO-27001 audit standards.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> A lockbox diary where the guards write down every single decision they made today. Nobody is allowed to erase anything, so the principal can verify that everyone followed the rules.

---

# SECTION 7: Frontend Core Architecture & State

---

### 7.1 `ragsec/ragsec-soc/client/src/pages/Home.tsx`
* **Path:** `C:\Projects\RAGTEC\ragsec\ragsec-soc\client\src\pages\Home.tsx`
* **Role:** Master SOC Dashboard Shell & Real-Time Telemetry Aggregator
* **Bound UI / API:** Mounts all 6 core workspaces, HUD topbar, and real-time polling loops

> 🎓 **Viva Explanation (< 200 words):**  
> `Home.tsx` is the primary React container for the SOC platform. It manages application state, including active threat counters, monitored event feeds, quarantined totals, and connected fleet nodes. It hosts the responsive Topbar HUD with event velocity sparklines, search bar, and action triggers. It handles seamless switching across active views (`threat-center`, `threat-scanner`, `file-explorer`, `fleet-siem`, `mitigation`, `ai-copilot`).
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> This is the big, glowing command desk in the spaceship where the captain sits! It has all the buttons, flashing lights, and screens that show what is happening across the entire ship.

---

### 7.2 `ragsec/ragsec-soc/client/src/lib/api.ts`
* **Path:** `C:\Projects\RAGTEC\ragsec\ragsec-soc\client\src\lib\api.ts`
* **Role:** Strongly-Typed Axios REST Client & Backend Connector
* **Bound UI / API:** Bridges UI to FastAPI backend on `http://127.0.0.1:8000`

> 🎓 **Viva Explanation (< 200 words):**  
> `api.ts` defines all HTTP client communication contracts using Axios. It encapsulates endpoints for fetching FIM events (`/api/fim/events`), running on-demand code scans (`/api/analysis/scan-content`), querying fleet nodes (`/api/soc/devices`), triggering quarantine/rollback mitigations, and requesting executive briefings. It handles network retry logic and response normalization.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> The super-fast pneumatic tube that shoots messages between the captain's desk and the engine room downstairs in less than a second!

---

# SECTION 8: Frontend UI Components & Workspaces

---

### 8.1 `ThreatCenter.tsx` (Threat Center Workspace)
* **Path:** `C:\Projects\RAGTEC\ragsec\ragsec-soc\client\src\components\ThreatCenter.tsx`
* **Role:** Real-Time FIM Feed, 24-Hour Velocity Histogram & Threat Cards
* **Features:** Live event cards, severity filter tabs (`All`, `Threats`, `Audit`, `AI Code`), expandable analysis drawer

> 🎓 **Viva Explanation (< 200 words):**  
> `ThreatCenter.tsx` displays streaming telemetry from monitored workspaces. It features a responsive 24-Hour Event Velocity histogram visualizing benign operations vs. threat anomalies. Each event is rendered in an Apple glass card displaying filename, SHA-256 hash, Shannon entropy, detection timestamp, and verification badge. Expanding a card displays the Groq LPU rationale, retrieved MITRE technique IDs, and recommended playbooks.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> A giant movie screen showing a list of every single toy that moves. Green cards mean the toy is safe, and bright red cards mean a naughty toy was spotted with instructions on how to handle it!

---

### 8.2 `FileThreatScannerView.tsx` (AI Threat Scanner)
* **Path:** `C:\Projects\RAGTEC\ragsec\ragsec-soc\client\src\components\FileThreatScannerView.tsx`
* **Role:** On-Demand Code Vulnerability Scanner & AST Visualizer
* **Features:** Code editor, AST signal tree, one-click patch review, Groq LPU trigger

> 🎓 **Viva Explanation (< 200 words):**  
> This workspace provides deep static and AI code inspection. Analysts paste or load source code files to view immediate AST parsing results, line-by-line syntax flags (e.g., CWE-89 SQL injection on line 8), Shannon entropy metrics, and Groq LPU semantic analysis. It includes a side-by-side diff viewer displaying the original vulnerable code alongside the auto-remediated AST patch.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> An inspection microscope! You slide a piece of paper under it, and it highlights any misspelled words or bad drawings in yellow, while offering a neat sticker to fix them.

---

### 8.3 `FileCodeExplorer.tsx` (File & Code Explorer)
* **Path:** `C:\Projects\RAGTEC\ragsec\ragsec-soc\client\src\components\FileCodeExplorer.tsx`
* **Role:** Interactive Monitored Directory Tree & Metadata Viewer
* **Features:** Directory tree, file size, hash display, live syntax-highlighted code preview

> 🎓 **Viva Explanation (< 200 words):**  
> Provides an interactive explorer view of the target `monitored_workspace/`. It presents a recursive file directory tree, file metadata (creation date, permissions, byte size, cryptographic hash), and syntax-highlighted file viewing. Allows security analysts to inspect suspicious scripts in a protected read-only viewer without opening them locally.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> A transparent glass filing cabinet where you can look at all your drawings and notebooks without having to touch them or get your fingers dirty.

---

### 8.4 `FleetFimView.tsx` (Fleet & SIEM Grid)
* **Path:** `C:\Projects\RAGTEC\ragsec\ragsec-soc\client\src\components\FleetFimView.tsx`
* **Role:** Multi-Endpoint Distributed Node Management
* **Features:** Endpoint cards, latency gauges, OS details, remote enrollment modal trigger

> 🎓 **Viva Explanation (< 200 words):**  
> `FleetFimView.tsx` visualizes distributed endpoints connected across enterprise subnets. Each node card displays hostname, IP, operating system, sentinel agent version, network latency, active threats, and isolation status. Clicking "Connect Remote Laptop" opens an enrollment wizard to pair new endpoints into the mesh.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> A map showing all your friend's playhouses in the neighborhood, letting you know if their treehouse door is locked and if everyone is safe.

---

### 8.5 `MitigationPlaybooksView.tsx` (Mitigation & Playbooks)
* **Path:** `C:\Projects\RAGTEC\ragsec\ragsec-soc\client\src\components\MitigationPlaybooksView.tsx`
* **Role:** Human-In-The-Loop Remediation, Quarantine Vault & Rollbacks
* **Features:** Pending action approvals, quarantine vault list, 1-Click Rollback trigger

> 🎓 **Viva Explanation (< 200 words):**  
> Implements Human-In-The-Loop (HITL) incident containment. It queues automated recommendations generated by the AI reasoning engine and requires analyst authorization before executing file quarantine, process termination, or code patching. Analysts can inspect quarantined artifacts in the vault and execute an instant **1-Click Rollback** to restore original files if deemed benign.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> The teacher's permission desk. Even if the robot thinks a toy should be locked in the timeout box, the teacher has to press the green "Approve" button first!

---

### 8.6 `AICopilotChatView.tsx` (AI Copilot Chat)
* **Path:** `C:\Projects\RAGTEC\ragsec\ragsec-soc\client\src\components\AICopilotChatView.tsx`
* **Role:** Interactive Natural Language Security Analyst Copilot
* **Features:** Streaming chat responses, CTI citations, threat triage prompt shortcuts

> 🎓 **Viva Explanation (< 200 words):**  
> An interactive AI conversational interface grounded in RAG threat intelligence. Analysts query the copilot regarding active workspace events, MITRE techniques, or remediation procedures. Responses stream in real-time, backed by explicit citations from the CTI vector knowledge base to eliminate unsupported claims.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> A friendly robot helper you can talk to with your voice. You can ask him: "Why was that red toy dangerous?" and he explains it gently with storybook examples!

---

### 8.7 `ExecutiveBriefModal.tsx` (Executive Briefing Debrief)
* **Path:** `C:\Projects\RAGTEC\ragsec\ragsec-soc\client\src\components\ExecutiveBriefModal.tsx`
* **Role:** C-Suite Executive Summary Modal (Dual-Mode: Visual & Markdown)
* **Features:** Apple Glass design, containment metrics, MITRE breakdown, Markdown export

> 🎓 **Viva Explanation (< 200 words):**  
> Synthesizes complex operational telemetry into high-level executive summaries suitable for CISOs and board members. It features dual presentation modes: a visual card interface showcasing overall threat containment ratios, event velocity, and MITRE distributions, and a raw Markdown view with 1-click clipboard copy and `.md` file download.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> A shiny gold report card made for the school principal! It summarizes everything that happened today in simple, big numbers so the principal knows the school is 100% safe.

---

### 8.8 `UniversalCommandPalette.tsx` (Spotlight Command Palette)
* **Path:** `C:\Projects\RAGTEC\ragsec\ragsec-soc\client\src\components\UniversalCommandPalette.tsx`
* **Role:** Quick-Action Spotlight Palette (`Ctrl+K` / `Cmd+K`)
* **Features:** Keyboard navigation, fuzzy search, scenario triggers, view jumping

> 🎓 **Viva Explanation (< 200 words):**  
> Provides keyboard-driven navigation (`Ctrl+K`). Analysts search across workspace views, initiate workspace scans, trigger simulated threat scenarios in the Threat Lab, open the Executive Brief, or jump to specific endpoint diagnostics without taking their hands off the keyboard.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> A magic search wand! Press two keys and type what you want to do, and whoosh—it teleports you right there instantly!

---

# SECTION 9: Monitored Workspaces & Testing Enclaves

---

### 9.1 `monitored_workspace/`
* **Path:** `C:\Projects\RAGTEC\monitored_workspace/`
* **Role:** Target Monitored Filesystem Root
* **Bound UI / API:** Watched continuously by `watcher.py`

> 🎓 **Viva Explanation (< 200 words):**  
> The root directory under continuous surveillance. Any developer file creation, modification, or deletion occurring within this path triggers low-level FIM kernel events. It houses production scripts, configurations, and isolated testing directories.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> The main playroom floor where all our toys and books live!

---

### 9.2 `monitored_workspace/threat_lab/`
* **Path:** `C:\Projects\RAGTEC\monitored_workspace\threat_lab/`
* **Role:** Live Threat Simulation & Quarantine Isolation Vault
* **Bound UI / API:** Diagnostics & Lab, Quarantine Playbooks

> 🎓 **Viva Explanation (< 200 words):**  
> A dedicated testing directory used for attack injection experiments and quarantine containment. Quarantined artifacts are relocated into `threat_lab/quarantine/` with stripped execution permissions and `.quarantine` extensions.
>
> 🧸 **5-Year-Old Explanation (ELI5):**  
> The corner of the room with the locked glass timeout box where bad toys are put so they can never hurt anyone!
