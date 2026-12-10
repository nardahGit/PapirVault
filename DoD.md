# PapirVault Definition of Done

This global Definition of Done applies to every PapirVault increment and
feature. Each item must have a clear **Yes/No** answer.

## Global DoD checklist

| # | Completion criterion | Yes/No |
|---:|---|:---:|
| 1 | The requirement is linked to a PRD increment and user story. | [ ] Yes / [ ] No |
| 2 | The implementation works on the deployed Firebase Hosting URL. | [ ] Yes / [ ] No |
| 3 | The page works at desktop, tablet, and mobile widths. | [ ] Yes / [ ] No |
| 4 | HTML5 structure, labels, accessible names, keyboard focus, and feedback are present. | [ ] Yes / [ ] No |
| 5 | Valid, empty, loading, and error states have been tested. | [ ] Yes / [ ] No |
| 6 | JavaScript/CSS checks and relevant HTML/CSS validation have been completed. | [ ] Yes / [ ] No |
| 7 | A screenshot or test report proves the result, with URL/date/viewport recorded. | [ ] Yes / [ ] No |
| 8 | The data dictionary and project documentation match the implemented code. | [ ] Yes / [ ] No |

For the client request workflow, completion also requires evidence that the
selected organization type is stored with the request, an issuer notification
is created, and the matching issuer dashboard displays the request for review.
The manual step after acceptance is intentional: the issuer must review the
request and deliberately choose the client email or UID before publishing a
document. The system must not attach an uploaded document to a client without
that issuer action.

For document verification, completion requires evidence that a public verifier
can enter only the verification code or use the QR link and receive the
document result without entering a client UID. For issuer upload, the client
email-to-profile lookup must be tested; Client ID/UID is an internal ownership
input, not the public verification method. The evidence must not claim that a
UID is delivered to the issuer by email because that functionality is not
implemented.

For expiry handling, completion requires a test showing that a date beyond the
180-day issue-date policy is marked `Expired`, while an allowed date is marked
`Verified`.

## Applying the DoD

An increment is complete only when all eight criteria are answered **Yes**.
If any answer is **No**, the increment remains incomplete or must be recorded
as a documented limitation with a corrective action.

## Evidence record

| Increment | Evidence filenames | Result |
|---|---|---|
| Public navigation and accessibility | [ ] | [ ] Complete / [ ] Incomplete |
| Authentication and profiles | [ ] | [ ] Complete / [ ] Incomplete |
| Issuing and managing documents | [ ] | [ ] Complete / [ ] Incomplete |
| Public verification and quality evidence | [ ] | [ ] Complete / [ ] Incomplete |
