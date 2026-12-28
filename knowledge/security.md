# UI Security

- Never expose secrets in client-side code or public environment variables.
- Treat user-provided text as untrusted.
- Avoid unsafe HTML injection.
- Validate URLs before rendering or opening them.
- Do not expose internal stack traces or sensitive server details.
- Enforce authorization on the server; hiding a button is not access control.
- Avoid logging tokens, session identifiers, or personal data.
- Follow the application's authentication, authorization, and CSRF protections.
