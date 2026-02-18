const pdfSummaryGeneration = '---\ntitle: PDF or Summary Generation\nmodule: 29\norder: 3\nconcepts:\n  - Optional genpdf in Rust\n  - JSON summary for client\n---\n\n## Key Concepts\n\n- **PDF** — Optional: use genpdf or similar in Rust\n- **JSON** — Simpler: return summary; client renders or prints\n\n## Step 1: Summary Response\n\nExtend quote response with formatted summary. Optionally add PDF generation.\n\n## Expected Output\n\n- Quote includes print-friendly summary\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add quote summary"\n```\n';
export {
  pdfSummaryGeneration as default
};
