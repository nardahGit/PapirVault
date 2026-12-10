# PapirVault — PRD and Definition of Done

## Document purpose

In this document, I define and evaluate the Product Requirements Document
(PRD) and the Definition of Done (DoD) for my realised PapirVault project.

- Production site: https://nardahdev.web.app
- Hosting: Firebase Hosting
- Frontend source directory: `App/Body`
- Application type: multi-page web application

## Author responsibilities

On the first page of my final PDF, I list only the authors who genuinely
collaborated and describe the work completed by each person.

| Author | Responsibility |
|---|---|
| Fiderana Nardah Mamelphina | Deployment to Firebase Hosting, final integration coordination, and release verification |
| Md Abu Hasnat Hasnat | Client-side pages, client authentication, dashboard, and document-management workflow |
| Beka Davitashvili | Issuer-side pages, issuer authentication, document upload, and issuer workflow |
| Abhinav Kumar Parbat | Project analysis, sitemap/storyboard/use-case documentation, responsive wireframes, and accessibility evidence |

The responsibilities listed above represent the actual contributions to my
project. I have included only authors who genuinely collaborated, and I have
assigned each task according to the work completed by that author.

## 1. PRD definition

### 1.1 Product vision

PapirVault is a secure digital platform where authorised institutions publish
official documents, clients manage and share those documents, and a public
verifier checks authenticity using a verification code or QR link without
accessing the private document file.

### 1.2 Problem

Paper and PDF certificates can be forged, are slow to verify, and are difficult
to track after issue. PapirVault provides an issuer workflow, client document
area, and public verification process.

### 1.3 Users

| User | Goal | Main pages |
|---|---|---|
| Client/document owner | Manage documents, request documents, and share verification | Client Login, Client Dashboard, Client Documents, Client Verification |
| Official issuer | Register, upload, manage, and verify issued records | Issuer Login, Issuer Dashboard, Issuer Documents, Issuer Verification |
| Public verifier | Check validity without an account | Verify by Code |
| Teacher/evaluator | Verify realisation, accessibility, responsiveness, and documentation | All relevant pages and reports |

### 1.4 Scope

#### Included

- Multi-page navigation.
- Client and issuer authentication.
- Email verification and password reset.
- Client and issuer profile persistence.
- Issuer document upload and metadata.
- Client document requests.
- Verification codes and public verification.
- Responsive mobile, tablet, and desktop layouts.
- HTML5, WAI-ARIA, keyboard accessibility, and voice output helper.
- Technical SEO metadata.
- Firebase Hosting deployment.

#### Excluded or reserved for future development

- Production legal identity verification.
- Enterprise hardware MFA.
- Real payment processing.
- Native mobile applications.
- Unrestricted public access to private document files.

### 1.5 Functional requirements

| ID | Requirement | Acceptance criterion |
|---|---|---|
| FR-01 | Show project authors and teaching notice | Home page displays verified author names and the student-project notice |
| FR-02 | Provide separate role entry points | Home links to separate client and issuer login pages |
| FR-03 | Authenticate clients | Valid client credentials open the client area |
| FR-04 | Authenticate issuers | Verified issuer credentials open issuer pages |
| FR-05 | Persist profiles | Profile metadata is restored after another login |
| FR-06 | Upload issuer documents | Issuer can submit document metadata and a client reference |
| FR-07 | Generate verification codes | Successful publication produces a verification code/link |
| FR-08 | Verify documents publicly | Public verifier uses only a verification code or QR link and sees document, issuer, status, and validity; no client UID is required |
| FR-14 | Perform issuer legal review | Issuer-only verification form uses the internal owner UID together with reference, code, dates, legal basis, and consent |
| FR-09 | Request issuer verification/document appointment | Client selects an organization type, booking date, and requested document; the request is stored and routed to the matching issuer group through an in-app notification |
| FR-15 | Distinguish requesting from verifying | A client requests a missing document through the issuer workflow; an existing document is authenticated separately by code or QR link |
| FR-13 | Apply issuer validity policy | Documents beyond 180 days after issue are marked expired and allowed dates remain verified |
| FR-10 | Support responsive layouts | Main pages work at mobile, tablet, and desktop widths |
| FR-11 | Support keyboard access | Interactive controls can be reached and operated by keyboard |
| FR-12 | Provide optional voice output | Read page aloud and Stop reading work where supported |

### 1.6 Non-functional requirements

| ID | Requirement | Acceptance criterion |
|---|---|---|
| NFR-01 | Accessibility | Target WCAG 2.1 Level A; WAVE Errors and Contrast Errors are zero |
| NFR-02 | Semantic markup | HTML5 landmarks, headings, labels, and WAI-ARIA are used appropriately |
| NFR-03 | Valid frontend | Representative HTML5 and CSS3 validation is recorded |
| NFR-04 | Responsive design | Desktop, tablet, and mobile evidence is captured |
| NFR-05 | Performance | Loading and Lighthouse results are measured on the deployed site |
| NFR-06 | Technical SEO | Titles, descriptions, canonical URLs, language, and indexing policy are documented |
| NFR-07 | Maintainability | Shared styles/scripts and the data dictionary are documented |
| NFR-08 | Deployment | The final frontend is available through Firebase Hosting |

## 2. PRD evaluation

The evaluation below records the evidence used to verify each requirement,
including screenshots, validation reports, test results, and deployed URLs.

| ID | Evaluation result | Evidence required | Current evaluation |
|---|---|---|---|
| FR-01 | Pass / Partial / Fail | Home screenshot with names and notice | I verify the names and capture the evidence |
| FR-02 | Pass / Partial / Fail | Navigation screenshots from separate URLs | 22 separate HTML pages are present |
| FR-03 | Pass / Partial / Fail | Client test-account screenshot | I test this with a real test account |
| FR-04 | Pass / Partial / Fail | Issuer test-account screenshot | I test this with a verified test account |
| FR-05 | Pass / Partial / Fail | Cross-device profile evidence | I test and record the cross-device result |
| FR-06 | Pass / Partial / Fail | Issuer request review, client-reference entry, and upload screenshots | I verify that the issuer manually confirms the client before publishing |
| FR-07 | Pass / Partial / Fail | Generated-code screenshot | I test this after upload |
| FR-08 | Pass / Partial / Fail | Valid/invalid verification screenshots and QR/code test without client UID | I verify the public code lookup without requiring a client UID |
| FR-09 | Pass / Partial / Fail | Client request screen, stored request, issuer notification, accept/reject result, and issuer upload screenshot | I verify the human-in-the-loop process: the issuer reviews the request, accepts or rejects it, and deliberately selects the client before uploading |
| FR-15 | Pass / Partial / Fail | Use-case diagrams and screenshots for request and public verification | I verify that a missing-document request is not confused with authentication of an existing document |
| FR-13 | Pass / Partial / Fail | 180-day boundary test and status screenshots | I verify the expiry policy and read-time status synchronization |
| FR-14 | Pass / Partial / Fail | Issuer verification form and prefilled-record screenshot | I distinguish internal legal review from public code verification |
| FR-10 | Pass / Partial / Fail | 15 responsive screenshots | Five pages at three viewport sizes |
| FR-11 | Pass / Partial / Fail | Keyboard test record | Tab, Enter, Space, Escape, and skip link |
| FR-12 | Pass / Partial / Fail | Voice-helper screenshots | Read aloud, Stop reading, and status announcement |
| NFR-01 | Pass / Partial / Fail | WAVE reports | I record counts for every required deployed page |
| NFR-02 | Pass / Partial / Fail | Code excerpts and WAVE evidence | I check headings, labels, landmarks, and ARIA |
| NFR-03 | Pass / Partial / Fail | Validator reports | I record the actual HTML/CSS results |
| NFR-04 | Pass / Partial / Fail | Responsive screenshots | I include desktop, tablet, and mobile |
| NFR-05 | Pass / Partial / Fail | Lighthouse report | I record the date, browser, URL, and scores |
| NFR-06 | Pass / Partial / Fail | SEO metadata table | I check representative public/private pages |
| NFR-07 | Pass / Partial / Fail | Data dictionary and source references | I compare the documentation with the code |
| NFR-08 | Pass / Partial / Fail | Production URL/deployment evidence | I verify the Firebase Hosting response |

### 2.1 My evaluation summary

I record the following totals after completing my testing:

| Category | Count |
|---|---:|
| Passed | [ ] |
| Partially passed | [ ] |
| Failed | [ ] |
| Not tested | [ ] |

For every partial, failed, or not-tested item, I include an explanation,
evidence filename, and corrective action or future-scope decision.

## 3. Definition of Done

A feature in my project is **Done** only when all applicable conditions below
are satisfied:

1. The feature is mapped to a PRD requirement ID.
2. The correct page and user role are identified.
3. HTML5 structure is semantic and valid for the tested page.
4. Form controls have labels or accessible names.
5. Keyboard focus and operation work.
6. Mobile, tablet, and desktop layouts are checked.
7. Loading, success, empty, and error states are handled.
8. Firebase/authentication behavior is checked where applicable.
9. No credentials, tokens, private files, or service-account keys appear in evidence.
10. JavaScript syntax and relevant validation checks pass.
11. A screenshot or test report is stored with a descriptive filename.
12. The feature is available at the deployed production URL.
13. The data dictionary and documentation are updated.
14. Another person can reproduce the result from the documented steps.

## 4. DoD evaluation

| Feature | PRD ID | Code | Responsive | Accessible | Tested | Deployed | Documented | Result |
|---|---|---|---|---|---|---|---|---|
| Home, authors, and teaching notice | FR-01 | [ ] | [ ] | [ ] | [ ] | [x] | [ ] | [ ] |
| Client authentication | FR-03 | [ ] | [ ] | [ ] | [ ] | [x] | [ ] | [ ] |
| Issuer authentication | FR-04 | [ ] | [ ] | [ ] | [ ] | [x] | [ ] | [ ] |
| Profile persistence | FR-05 | [ ] | [ ] | [ ] | [ ] | [x] | [ ] | [ ] |
| Issuer document upload | FR-06 | [ ] | [ ] | [ ] | [ ] | [x] | [ ] | [ ] |
| Verification code generation | FR-07 | [ ] | [ ] | [ ] | [ ] | [x] | [ ] | [ ] |
| Public verification | FR-08 | [ ] | [ ] | [ ] | [ ] | [x] | [ ] | [ ] |
| Client request flow | FR-09 | [ ] | [ ] | [ ] | [ ] | [x] | [ ] | [ ] |
| Responsive realization | FR-10 | [x] | [ ] | [x] | [ ] | [x] | [ ] | [ ] |
| Keyboard accessibility | FR-11 | [x] | [ ] | [x] | [ ] | [x] | [ ] | [ ] |
| Voice helper | FR-12 | [x] | [ ] | [x] | [ ] | [x] | [ ] | [ ] |

I replace each `[ ]` with `[x]` only after recording the corresponding
evidence. Every `[x]` in my final document can be traced to a screenshot,
validator result, test record, or deployed URL.

## 5. Final evaluation statement

I consider PapirVault ready for final evaluation when:

- all PRD requirements have a Pass, Partial, or documented Future Scope result;
- all applicable DoD criteria are checked;
- WAVE findings are recorded and accessibility errors are resolved;
- responsive evidence covers mobile, tablet, and desktop;
- the deployed Firebase Hosting URL is verified;
- the author list and responsibilities are confirmed;
- the final documentation is complete and contains no misleading “planned”
  labels for finished features.

## 6. Evidence references

1. PapirVault production website: https://nardahdev.web.app
2. PapirVault issuer login: https://nardahdev.web.app/IssuerLogin.html
3. W3C Web Content Accessibility Guidelines 2.1:
   https://www.w3.org/TR/WCAG21/
4. WebAIM WAVE Evaluation Tool: https://wave.webaim.org/
5. W3C HTML Validator: https://validator.w3.org/
6. W3C CSS Validator: https://jigsaw.w3.org/css-validator/
7. Firebase Hosting documentation: https://firebase.google.com/docs/hosting
8. Firebase Authentication documentation: https://firebase.google.com/docs/auth
