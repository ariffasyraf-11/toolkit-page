# Tool standards
Use stable slugs and the central registry. Only mark tools available after a functional route and tests exist. Use consistent input, output, copy, reset, error and accessible labeling controls. Process input locally; do not persist tool contents or secrets. Validate inputs and handle large files safely. Keep pure computation separate from React and test edge cases. Add unique page metadata and usage guidance. Use Web Crypto for secure random generation and hashing.

Document each new library or API in [the external dependency and API register](EXTERNAL-DEPENDENCIES.md). Remote processing requires explicit design approval and privacy review.

Use the shared ToolLayout workspace, accessible labels and focus styles, responsive controls and existing theme tokens. Persist only approved preference metadata, never utility inputs or outputs.
