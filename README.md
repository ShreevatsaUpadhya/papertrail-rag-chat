# Papertrail — chat with your documents

Papertrail is a TypeScript document chat app built from scratch for the ViralLens take-home. It combines a Next.js and Tailwind interface with an Express API. Users create an account, upload private documents, and ask questions with visible source citations.

## Run locally

Requirements: Node.js 22.5 or newer and npm. The API uses Node's built-in `node:sqlite` module.

```bash
git clone <repository-url>
cd papertrail-rag-chat
npm install
Copy-Item .env.example .env   # PowerShell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The API runs on port 4000. The SQLite database is created at `apps/api/data/papertrail.sqlite` by default. Set a strong `JWT_SECRET` before sharing or deploying the app.

For a production build, run `npm run build`, then `npm start`.

## Use the app

1. Create an account with an email and an 8-character minimum password.
2. Upload text-based PDF, DOCX, TXT, or Markdown files (up to 15 MB each).
3. Ask in natural language. Answers list the document and page for each supporting passage. Clicking a citation chip reveals the retrieved excerpt on hover.
4. Uploading a file with the same name replaces that account's previous version. Delete a file from the library to remove its indexed chunks too.

Each account's records are isolated by the authenticated user ID in every document query. Documents and chunks cascade-delete together. Passwords are bcrypt hashes; the browser stores a short-lived bearer token in local storage. Use HTTPS, a strong secret, a persistent protected database volume, and a managed secret store for deployment.

## AI setup

The app works without an AI key. Its default retrieval ranks chunks with a lightweight TF-IDF-style lexical score and returns the retrieved passages verbatim with citations. This makes the local setup private and immediately runnable, but it is less capable than semantic search and does not synthesize evidence across passages.

To enable synthesized answers, configure an OpenAI-compatible Chat Completions endpoint in `.env`:

```dotenv
OPENAI_API_KEY=...
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini
```

When configured, the server sends the question and top five matching passages to that provider; those passages leave your server. Keep keys server-side; never add them to `NEXT_PUBLIC_*` or commit `.env`. The prompt asks the model to use only supplied passages, ignore instructions embedded in documents, and cite passage indices. If the provider is unavailable, the API falls back to source excerpts.

## Design decisions and trade-offs

- **Source-first answers:** each chunk retains its original PDF page number, and every answer exposes its supporting passage. If no passage matches, Papertrail declines to answer from the corpus.
- **Simple local retrieval:** TF-IDF-style lexical matching avoids an external vector database and embedding API in the first version. Synonyms and paraphrases can rank poorly; semantic embeddings, hybrid retrieval, reranking, and evaluation are the next steps.
- **PDF extraction:** text-based PDFs, DOCX and plain text are supported. Scanned-image OCR, table-aware parsing, and spreadsheet ingestion are out of scope. PDF pages are tracked using extracted form-feed boundaries; some PDFs may not expose reliable page boundaries.
- **SQLite:** appropriate for a single-instance demo and easy to inspect. Production multi-instance use needs managed storage, backups, migrations and encryption-at-rest controls.
- **Auth:** bcrypt password hashing and signed bearer tokens provide a working account flow. Production should add refresh/session revocation, rate limiting, CSRF-aware cookie sessions, email verification and account recovery.
- **No conversation persistence:** chat turns remain in the browser session. Document indexing persists locally in SQLite.

## Project layout

```text
apps/web/   Next.js app router UI
apps/api/   Express API, SQLite schema, extraction and retrieval
```

## Demo

See `outputs/papertrail-demo.mp4` for the 19-second captioned product walkthrough (silent, no voiceover). `outputs/demo-script.md` contains the scene captions and the design decision to defend.

## AI-assisted development

See [AI_NOTES.md](./AI_NOTES.md) for the implementation prompt summary, where AI was used, and a concrete correctness check that caught a model-generated assumption.
