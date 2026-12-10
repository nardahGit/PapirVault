# PRD and DoD Reflection

The PRD helped divide PapirVault into four increments: public navigation,
authentication, document management, and public verification. The “When…
then…” criteria made the expected result of each workflow clear and testable.

The most important criterion was the document-verification flow. It required
more than displaying a page: an issuer must publish document data, a client
must be able to manage or request it, and a verifier must receive a clear
valid, invalid, or expired result.

The DoD caught gaps that a visual review alone could miss. In particular, it
required responsive evidence, keyboard and accessibility checks, loading and
error states, deployed-URL testing, and documentation that matches the code.
The voice-helper status/live region was added so assistive technology receives
clear “Reading page aloud” and “Reading stopped” feedback.

The final code review also clarified the document flow. A client request is
stored with the selected organization type and creates an issuer notification
for the matching issuer group. Public document verification does not require a
client UID: the verifier uses the verification code or QR link. The UID is
used internally for client ownership and can be resolved from the client's
email during issuer upload. The 180-day issuer validity policy is evaluated
from the issue and expiry dates and synchronized when records are read.

The issuer-only legal review page is a separate workflow: it currently uses a
prefilled internal owner UID together with the document reference, verification
code, legal basis, dates, and consent. Therefore I distinguish this internal
review from the public verification page, which does not require the client UID.
The manual upload after request acceptance is intentional human verification:
the issuer reviews the request, accepts or rejects it, and deliberately chooses
the client reference before publishing the document. This avoids automatic
assignment to the wrong client.

During final testing, any failed WAVE, validator, responsive, account, or
performance result must be recorded as evidence rather than silently marked
complete. This makes the PRD and DoD useful for finding bugs and for showing
the teacher exactly what was tested.
