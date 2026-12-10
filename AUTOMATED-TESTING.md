# PapirVault automated testing

## Run the tests

From the repository root, install the locked test dependencies and run the
suite:

```sh
npm ci
npm test
```

The suite uses Vitest and currently contains four automated smoke tests. On
2026-12-10, all four passed.

## Coverage

- Checks every hosted HTML page for a language declaration, page title, one
  main landmark, and one primary heading.
- Checks local page, script, and stylesheet references resolve to files.
- Checks that client request, issuer review, and issuer upload controls remain
  present.
- Checks the public verification form and key accessibility attributes for
  the optional read-aloud control.

## Limitations

These are static smoke tests. They do not authenticate with Firebase, submit
client requests, upload real documents, or verify a live document code. They
also do not replace manual account-based end-to-end testing, WAVE accessibility
evaluation, or Lighthouse performance testing.
