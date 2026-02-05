# Node-RED Invoice Watcher

A ready-to-import Node-RED flow that watches an email inbox (IMAP), detects invoices, and saves invoice attachments locally. A GitHub Actions workflow keeps the project version bumped automatically (minor for new features, patch for fixes, major only on demand).

## Quick start
1) Install Node.js 18+.
2) Install dependencies:
   ```bash
   npm install
   ```
3) Copy `.env.example` to `.env` and fill in your mail settings:
   ```bash
   cp .env.example .env
   # edit values for IMAP_HOST, IMAP_USER, IMAP_PASS, etc.
   ```
4) Start Node-RED with this project:
   ```bash
   npm start
   ```
   The editor is at http://localhost:1880/admin (flows run at `/`).

## Flow overview
- **IMAP Inbox** (`e-mail in`): polls `${IMAP_HOST}:${IMAP_PORT}` every `${POLL_SECONDS}` seconds, reading `${IMAP_MAILBOX}`.
- **Detect invoice**: marks a message as an invoice when the subject/body matches common keywords or when attachment names look invoice-like (`invoice`, `rechnung`, `facture`, `*.pdf/xml/doc/docx`).
- **Invoice? switch**: routes invoice vs. non-invoice mail.
- **Split attachments**: iterates all attachments on invoice mail.
- **Prepare file write**: picks the attachment buffer, sanitises the filename, and targets `${INVOICE_SAVE_DIR}` (defaults to `./invoices`).
- **Save attachment**: writes the binary file (creates directories automatically). A debug node logs the saved path. Non-invoice mail is logged separately.

Flow file: `flows/flows.json`. Settings file pins the flow location and turns on project mode: `settings.js`.

### Environment variables
| Name | Purpose | Default |
| --- | --- | --- |
| `IMAP_HOST` | IMAP server hostname | — |
| `IMAP_PORT` | IMAP port | 993 |
| `IMAP_USER` | IMAP username | — |
| `IMAP_PASS` | IMAP password | — |
| `IMAP_MAILBOX` | Mailbox/folder to watch | INBOX |
| `POLL_SECONDS` | Poll interval in seconds | 300 |
| `INVOICE_SAVE_DIR` | Folder to store attachments | ./invoices |
| `NR_CREDENTIAL_SECRET` | Secret for encrypted credentials | change-this-secret |

### Dependencies used by the flow
- `node-red` (runtime and editor)
- `node-red-node-email` (IMAP/POP email nodes)
- `dotenv` (loads `.env` into settings)

## Versioning & automation
- Semantic-ish: **major.minor.patch** where
  - Major is manual only (run `npm run bump:major` or push a commit containing `#major`).
  - Minor for features (`feat:` in commit message or `#minor` keyword).
  - Patch for fixes (`fix:` commits) or default when other changes land.
- GitHub Action: `.github/workflows/bump-version.yml` bumps `package.json` version, tags, and pushes the change back to the repo using `GITHUB_TOKEN` on every push to `main`.
- Local bump helpers: `npm run bump:minor` / `npm run bump:patch` / `npm run bump:major` wrap `npm version`.

## Running in production
- Set a strong `NR_CREDENTIAL_SECRET`.
- Ensure `${INVOICE_SAVE_DIR}` is on persistent storage and backed up.
- Consider tightening IMAP access (app passwords/OAuth, read-only service account).
- Add downstream steps (e.g., upload to S3, forward to an AP system) by extending the flow after the "Invoice stored" node.

## Importing into an existing Node-RED instance
If you already have Node-RED running elsewhere, open the editor, choose **Import > Clipboard**, and paste the contents of `flows/flows.json`.

## License
MIT
