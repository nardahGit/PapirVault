# PapirVault

## About the app

PapirVault is an educational web application for issuing, managing, and
verifying official documents. Its goal is to make document verification
straightforward: an issuer publishes a document for a client, and a verifier
can check its record using a unique code or QR link without accessing the
client's private file.

### Users and main workflows

- **Clients** sign in, view their issued document records, request a missing
  document from an issuer, and share a verification code or QR link.
- **Issuers** sign in, review client requests, accept or reject them, and
  upload documents for the correct client account.
- **Public verifiers** enter a code or scan a QR link to check a document's
  issuer, status, and validity without needing an account.

### Technology stack

- **Frontend:** multi-page HTML5, CSS3, and JavaScript.
- **UI framework and icons:** Bootstrap 5 and Bootstrap Icons, loaded from
  jsDelivr.
- **Backend services:** Firebase Authentication, Cloud Firestore, and
  Firebase Storage.
- **Hosting:** Firebase Hosting.
- **Accessibility:** semantic HTML, keyboard-accessible controls, ARIA support,
  and optional browser text-to-speech through the Web Speech API.

The current app is not built with React or Tailwind.

### Production site

[https://nardahdev.web.app](https://nardahdev.web.app)

## Automated smoke tests

Install the test dependency once with `npm ci`, then run `npm test`.
The Vitest suite checks the HTML structure of every hosted page, verifies local
page and asset references, and guards key client-request, issuer-upload,
verification, and voice-helper accessibility controls.

These are static smoke tests. They do not sign in to Firebase, upload documents,
or replace real-account end-to-end testing, WAVE, or Lighthouse checks.

## Changelog

Use this format for future updates:

```md
## [vX.Y.Z] - YYYY-MM-DD

### Added
- ...

### Changed
- ...

### Fixed
- ...

### Pending
- ...
```

## [v0.1.2] - 2026-03-11

### Added
- Global animation system across app pages using:
	- `App/Styles/animations.css`
	- `App/Main/animations.js`
- Family-based motion profiles:
	- Client pages: softer/calm motion profile
	- Issuer pages: sharper enterprise-style motion profile
	- Landing page: enhanced hero choreography
- Landing page public quick action:
	- `Verify by Code` button on `App/Body/index.html` linking to `App/Body/VerifyStatus.html`
- Public live verification-by-code flow:
	- New verification form on `App/Body/VerifyStatus.html`
	- Firestore-backed lookup by code in `App/Main/firebase-documents.js` (`getDocumentByVerificationCode`)

### Changed
- Sidebar identity sync generalized across client/issuer pages in `App/Main/script.js`.
- Client profile update flow upgraded on `App/Body/ClientSettings.html`:
	- Added profile form IDs and feedback state
	- Uses `PapirVaultAuth` helper when available
	- Includes runtime fallback update path for stale cached auth bundle
- Issuer settings modernized with editable Issuer Profile section on `App/Body/IssuerSettings.html`:
	- Organization name/type/email/contact fields
	- Save flow persists profile and refreshes sidebar identity instantly
- Receipt UX/security updates on `App/Body/IssuerDocuments.html`:
	- Receipt preview/HTML now emphasizes verification code
	- Full client UID replaced with masked client reference
	- Receipt selector label switched to include verification code

### Fixed
- Issuer document upload path now uploads actual files instead of metadata-only records:
	- `App/Body/IssuerDocuments.html` now uses `uploadIssuerDocument(...)`
	- Prevents blank/missing file behavior caused by old no-file registration mode
- Added visible warning badge for legacy records with empty `fileUrl`:
	- "No file attached - re-upload required" shown in issuer list/modals
- Improved PDF receipt generation reliability by rendering from a safe invisible DOM container (reduces blank PDF export cases).
- Resolved client settings runtime error path:
	- `window.PapirVaultAuth.updateCurrentUserDisplayName is not a function`
	- Fallback implementation now handles this safely.

### Pending
- Re-upload legacy issuer records created before file-upload fix (records with empty `fileUrl`).
- Optionally add direct document download/view action for issuer/client lists using `fileUrl` where available.

## [v0.1.1] - 2026-03-10

### Added
- Reusable global search wiring in `App/Main/script.js` for search inputs across pages using `data-search-*` attributes.
- Working dynamic recent-uploads search on `App/Body/IssuerDocuments.html` (`issuerUploadsSearch`) for live row filtering.

### Changed
- Search behavior enabled and configured on key pages:
	- `App/Body/ClientDocuments.html`
	- `App/Body/ClientVerification.html`
	- `App/Body/ClientSettings.html`
	- `App/Body/HelpCenter.html`
	- `App/Body/IssuerHelp.html`
- Preserved custom page-level search handlers where already implemented:
	- `App/Body/ClientDashboard.html`
	- `App/Body/IssuerDashboard.html`
	- verify/code modal searches in `App/Body/IssuerDocuments.html`
- Landing page (`App/Body/index.html`) visual polish:
	- `Landing.png` background integration with tuned overlay opacity
	- Improved hero text readability/weight and highlighted description panel
	- Header subtle color tint and adjusted left alignment for logo/title block
	- Footer contrast/readability improvements (stronger panel + white text)

### Fixed
- Search bars that previously had no effective filtering behavior now perform real content filtering based on page context.

### Pending
- Finalize Firebase reset-email delivery/provider configuration in console-level settings.

## [v0.1.0] - 2026-03-10

### Added
- Issuer verification-code modal with search, copy, and proper empty states.
- Legal receipt flow with preview, print, HTML download, and PDF export.
- Shared password reset page (`App/Body/PasswordReset.html`).
- Issuer support `mailto:` compose flow in `App/Body/IssuerHelp.html`.
- Client support `mailto:` compose flow in `App/Body/HelpCenter.html`.

### Changed
- Issuer documents page now starts with real empty state for new issuers (no demo rows).
- Client and issuer forgot pages now use Firebase reset request flow.

### Fixed
- Runtime expiration/status and QR payload synchronization on document fetch in `App/Main/firebase-documents.js`.
- Prevented legacy simulated forgot handlers from conflicting with Firebase reset flow.

### Pending
- Firebase email/password reset-link delivery validation and provider configuration.

## Update Log (March 10, 2026)

This section records the working changes completed today, including how each feature was implemented and the resulting behavior.

### 1) Issuer verification codes modal (working)

What was done:
- In `App/Body/IssuerDocuments.html`, the quick action was improved to show a real "View Verification Codes" modal.
- Added search/filter support and copy action for code entries.
- Added correct empty states when no records exist.

Result:
- Issuers can open a dedicated modal to view and manage verification codes.
- New issuers with no uploads see a clean empty state (no fake/demo data).

### 2) Legal receipt generation + export (working)

What was done:
- In `App/Body/IssuerDocuments.html`, implemented receipt workflow:
- Select document -> preview legal receipt -> print / download HTML / download PDF.
- Added row-level "Receipt" shortcut in recent uploads to open receipt flow with preselected document.

Result:
- Issuers can generate and export legal receipts directly from the page.
- Receipt access is faster via row-level shortcut.

### 3) New issuer empty-state behavior (working)

What was done:
- Removed static sample rows and demo placeholders from issuer document listings.
- Enforced real-data-first rendering in `App/Body/IssuerDocuments.html`.

Result:
- New issuer accounts do not see fake records before first upload.
- Table state accurately reflects actual account data.

### 4) Expiration status + QR sync on read (working)

What was done:
- In `App/Main/firebase-documents.js`, added runtime status re-evaluation when documents are fetched.
- Added read-time synchronization of status, reason, and QR payload when drift is detected.

Result:
- Expired documents are consistently reflected even if time passes after upload.
- Verification/QR payload stays aligned with current document validity.

### 5) Client request routed to the correct issuer group (working)

What was done:
- `App/Body/ClientVerification.html` lets an authenticated client select an
  organization type, booking date, and requested document name.
- The request is saved in the `verificationRequests` collection with the
  client's authenticated UID, email, selected organization type, normalized
  organization key, booking date, and requested document name.
- An `issuer-request` notification is saved in `notifications` with the same
  organization key and request ID.
- The issuer dashboard listens for live requests and lets the issuer review,
  accept, or reject the request.

Result:
- A client request is routed by the selected organization type to the matching
  issuer notification group. The client does not need to know an issuer UID.
- The issuer notification currently appears in the PapirVault issuer dashboard.
  The code does not send the client's UID or request details to the issuer's
  email inbox.
- This separation is intentional: the issuer is a human reviewer who checks
  the request before accepting it and then deliberately selects the client
  reference during document upload.
- The client can view their request history through the authenticated
  `clientUid` filter.

### 6) Verification without a client UID (working)

Public verification does not use a client UID. `VerifyStatus.html` accepts the
verification code and calls `getDocumentByVerificationCode()` in
`App/Main/firebase-documents.js`. Firestore searches the `documents` collection
by `verificationCode`, recalculates the status, and returns the document title,
issuer, validity date, status, and code. The verifier only needs the code or QR
link.

During issuer upload, the client reference is used only to assign ownership.
The issuer may enter the client's email address; `resolveClientReference()`
looks up the matching client profile and obtains the UID internally. The
issuer can also enter a Client ID/UID manually. Neither option sends a UID by
email, and neither is required for public verification.

The separate issuer legal-verification form in `IssuerVerification.html` still
shows a Client ID field and requires it together with the reference ID,
verification code, document details, legal basis, and consent. That is an
internal issuer review form, not the public verification flow. Its Client ID is
prefilled from the internal `ownerUid` when the issuer opens verification from
an uploaded record.

### 7) Issuer 180-day validity policy (working)

`evaluateDocumentStatus()` in `App/Main/firebase-documents.js` allows an
expiry date up to 180 days after the issue date. It marks a document `Expired`
when the expiry date exceeds that limit or is already in the past. It marks a
document `Verified` when it is within the policy or when no expiry date is
provided. The status, reason, and QR payload are synchronized again when a
document is read.

### 5) Password reset flow pages and logic (working in app flow)

What was done:
- Added reset request and reset confirmation initializers in `App/Main/firebase-auth.js`.
- Updated `App/Body/ClientForgot.html` and `App/Body/IssuerForgot.html` to use Firebase reset request flow.
- Added shared reset page: `App/Body/PasswordReset.html`.
- Guarded legacy simulated forgot handlers in `App/Main/script.js` to avoid conflict.

Result:
- App-side forgot/reset flow is wired for both roles.
- Reset page correctly requires a valid Firebase `oobCode` from email link.

### 6) Issuer support form mailto flow (working)

What was done:
- In `App/Body/IssuerHelp.html`, replaced simulated submit behavior with real `mailto:` compose flow.
- Added topic, optional reference ID, request ID generation, and prefilled email body.
- Added fallback notice if local mail app does not auto-open.

Result:
- Issuer support requests now open user email client addressed to support mailbox.
- No insecure fake "admin inbox" behavior in frontend-only flow.

### 7) Client support form mailto flow (working)

What was done:
- In `App/Body/HelpCenter.html`, wired the contact form to `mailto:`.
- Added required topic/message inputs, request ID generation, and prefilled subject/body.
- Added fallback notice if mail app does not auto-open.

Result:
- Client support requests now use real email client workflow.
- `ClientUpgrade` -> `HelpCenter` support path now lands on functional contact flow.

## Pending / Next Step

### Email link delivery and provider configuration (pending)

Status:
- Pending Firebase-side configuration and account-provider validation.

Notes:
- Password reset email delivery can fail or appear inconsistent when account provider is Google-only (not email/password).
- `PasswordReset.html` directly opened without `oobCode` is expected to show "invalid/missing link".
- Next session should finalize Firebase Auth provider/email action settings and test end-to-end on a true email/password account.

## Operational Notes

- Support destination emails are currently placeholders and should be replaced with real mailboxes:
- `App/Body/IssuerHelp.html`: `SUPPORT_EMAIL`
- `App/Body/HelpCenter.html`: `SUPPORT_EMAIL`

- Latest diagnostics for edited files during this session returned no syntax/lint errors in VS Code problems check.
