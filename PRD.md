# PapirVault Product Requirements Document

## 1. Product and purpose

PapirVault is a multi-page web application for issuing, storing, sharing, and
verifying official documents. Authorised issuers publish document metadata and
generate verification codes. Clients manage their documents and can request
documents from issuers. A public verifier checks authenticity by code or QR
link without accessing the private document file.

The project is based on the approved prototype and is deployed at
https://nardahdev.web.app. The application is intended for educational use;
the home-page header identifies it as a student project.

## 2. Users and scope

| User | Goal |
|---|---|
| Client/document owner | Log in, manage documents, request documents, and share verification |
| Official issuer | Log in, upload and manage official documents, and generate codes |
| Public verifier | Check a document without creating an account |
| Teacher/evaluator | Review the realised prototype, quality, accessibility, and evidence |

**In scope:** multi-page navigation, Firebase Authentication, client and issuer
profiles, issuer document upload, client requests, public verification,
responsive layouts, accessibility improvements, voice output, and Firebase
Hosting deployment.

**Not in scope for this semester:** production legal identity verification,
enterprise hardware MFA, real payment processing, and a native mobile app.

## 3. Main requirements

1. The home page must show the verified authors and student-project notice.
2. Separate client and issuer pages must support authentication.
3. Issuers must be able to publish document metadata for a client.
4. The system must generate a verification code/link.
5. A public user must be able to verify a document by code.
6. A client must be able to open the document-request flow.
7. Main pages must work on desktop, tablet, and mobile layouts.
8. The interface must provide semantic HTML, labels, keyboard access, and
   optional “Read page aloud” support.

## 4. Success criteria

The project is successful when the main workflows work on the deployed site,
the five main page designs are demonstrated at three responsive widths, WAVE
and validator results are recorded, the PRD/DoD evidence is complete, and the
teacher can reproduce the documented tests.

## 5. Increments and acceptance criteria

### Increment 1 — Public navigation and accessible pages

**User story:** As a visitor, I want to understand PapirVault and choose a
role so that I can reach verification, client, or issuer functions.

- **When** I open the home page, **then** I see the project purpose, verified
  authors, student notice, and separate role links.
- **When** I use keyboard navigation, **then** I can reach the skip link,
  buttons, links, and forms with visible focus.
- **When** I select “Read page aloud,” **then** the main content is spoken and
  the status changes to “Reading page aloud” or “Reading stopped.”

### Increment 2 — Authentication and profiles

**User story:** As a client or issuer, I want to authenticate securely so that
I can access the correct area and preserve my profile information.

- **When** I submit valid client credentials, **then** I enter the client area.
- **When** I submit valid verified issuer credentials, **then** I enter the
  issuer area.
- **When** I open the account on another computer, **then** I can log in again
  and my profile metadata is restored.
- **When** credentials are invalid, **then** a clear accessible error is shown
  and the protected page is not opened.

### Increment 3 — Issuing and managing documents

**User story:** As an issuer, I want to publish a document for a client so that
the client can manage and share it.

- **When** I submit valid document metadata and a client reference, **then**
  the document appears in the issuer workflow.
- **When** publication succeeds, **then** a verification code/link is generated.
- **When** the client opens the document area, **then** the correct document
  and status are displayed.
- **When** a client is missing a document, **then** the client can open the
  verification appointment request form, choose the organization type, choose
  a booking date, and enter the requested document name.
- **When** the client submits the request, **then** it is stored in
  `verificationRequests` and an issuer notification is created with the same
  organization type so it reaches the appropriate issuer group.
- **When** the client submits the request, **then** the notification appears
  in the issuer dashboard; the current code does not send the client's UID or
  request details to the issuer's email inbox.
- **When** the issuer opens the dashboard, **then** the issuer can review the
  client and document details and accept or reject the request.
- **When** the issuer accepts a request, **then** the issuer deliberately
  performs the document upload as a human verification step rather than the
  system publishing a document automatically.
- **When** a verifier checks a document, **then** the verifier needs only the
  verification code or QR link; a client UID is not required.
- **When** an issuer uploads a document, **then** the client email can resolve
  the client UID internally, while a Client ID/UID can also be entered
  manually as an internal ownership reference. This is not an email-delivery
  flow.
- **When** an issuer performs internal legal verification, **then** the
  issuer-verification form uses the uploaded record's internal owner UID as a
  prefilled client reference; this is separate from public verification.
- **When** an issuer sets an expiry date beyond 180 days after issue, **then**
  the document is marked expired under the issuer validity policy.

### Increment 4 — Public verification and quality evidence

**User story:** As a client, I want to request a missing document, and as a
public verifier, I want to authenticate an existing document separately.

- **When** a client does not have a required document, **then** the client
  submits a request through `ClientVerification.html` for issuer review.
- **When** a document already exists, **then** the client shares its
  verification code or QR link instead of submitting another request.
- **When** a public verifier uses that code or QR link, **then** the verifier
  can check the document without a client account or client UID.

**User story:** As a verifier, I want to check a code without an account so
that I can confirm document authenticity quickly.

- **When** I enter a valid code, **then** the document, issuer, status, and
  validity information are shown.
- **When** I enter an invalid or expired code, **then** a clear result explains
  that the document is invalid or expired.
- **When** I view the main pages at desktop, tablet, and mobile widths,
  **then** content remains readable and controls remain usable.
- **When** the final accessibility test is run, **then** WAVE findings,
  validator results, screenshots, and corrective actions are documented.
