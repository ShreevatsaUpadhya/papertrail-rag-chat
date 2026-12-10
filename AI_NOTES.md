# AI-assisted development notes

## Tools and prompts

AI assistance was used to scaffold and implement the application from the ViralLens take-home. The working prompt was: “Build a complete TypeScript RAG document chat app with a Next.js/Tailwind frontend and Express backend. Support private accounts, PDF/DOCX/TXT/Markdown ingestion, source citations, replacement and deletion, an optional AI provider, readable run instructions, and clear trade-offs.” Follow-up prompts asked for per-user authorization checks, grounded abstention, an offline fallback, and the README and demo materials.

The product UI, retrieval design, API routes, and written materials were generated with AI assistance and then reviewed against the brief. No document-chat template or hosted product was used.

## Where AI can be wrong

The initial implementation treated PDF text as one continuous document and attached a generic page number. That assumption is unsafe for source citations: a reader could be sent to the wrong page. The ingestion path was changed to split the parser output on PDF form-feed page separators before chunking, so each passage carries its originating page. The browser walkthrough verified a source-backed citation for the sample text document; a multi-page PDF citation check should be added before production. PDFs with missing/incorrect page separators remain a known limitation.

The browser also caught a UI error in AI-generated code: the scroll-to-bottom effect used an expression body that returned the result of `scrollIntoView`. The runtime treated that return value as an invalid effect cleanup and the chat crashed when an answer was added. I changed the effect to a block body with no return value, rebuilt, and confirmed the actual answer and citation rendered in the chat.

AI-generated retrieval code can also overstate lexical matching as semantic RAG. Papertrail explicitly labels the default as TF-IDF-style lexical retrieval and documents that paraphrases can be missed. The optional provider synthesizes from passages selected by that retrieval; it does not make retrieval semantic.

## Human review

The security-sensitive query paths scope document listing, retrieval, replacement and deletion to the authenticated user. Keep API credentials out of source control. Before production, review the security and storage limitations in the README and add automated cross-account and citation regression coverage.
