const licenseKeyGeneration = "---\ntitle: License Key Generation\nmodule: 12\norder: 1\nconcepts:\n  - crypto.randomBytes for secure keys\n  - license_keys table\n  - Generate on purchase (webhook or success)\n---\n\n## Key Concepts\n\n- **Secure random** — crypto.randomBytes(32).toString('hex')\n- **Format** — XXXX-XXXX-XXXX-XXXX for readability (optional)\n- **When** — In webhook after creating purchase\n- **Uniqueness** — One key per user per indicator\n\n## Hands-On\n\nCreate generateLicenseKey() in $lib/server/licenses.ts. In webhook, after purchase, generate and insert. Add unique constraint.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m \"Add license key generation\"\n```\n";
export {
  licenseKeyGeneration as default
};
