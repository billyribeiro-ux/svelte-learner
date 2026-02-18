const scrubbedTimeline = '---\ntitle: Scrubbed Timeline\nmodule: 22\norder: 2\nconcepts:\n  - scrub: true\n  - Scroll-driven animation progress\n---\n\n## Key Concepts\n\n- **scrub** — Animation progress tied to scroll position\n- **OnboardingReveal** — Step-by-step reveal as user scrolls\n\n## Step 1: OnboardingReveal Component\n\nScrollTrigger with scrub; timeline advances as user scrolls through sections.\n\n## Expected Output\n\n- Scrolling drives animation (e.g. elements reveal in sequence)\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add scrubbed timeline"\n```\n';
export {
  scrubbedTimeline as default
};
