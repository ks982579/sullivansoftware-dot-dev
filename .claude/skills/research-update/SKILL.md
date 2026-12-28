---
name: research-update
description: Find new research on autism, ADHD or another neurodiversity topic, show a short list with draft sentences, and add only the papers the user approves to the neurodivergence pages. Use when the user asks to update, refresh or check the neurodivergence research, or uses /research-update.
argument-hint: "[topic, such as ADHD at work]"
---

# /research-update

Keep the pages in `src/content/about/neurodivergence/` current. Topic: `$ARGUMENTS`. With no topic, cover autism, ADHD and neurodiversity at work.

## 1. Find

1. Read the `reviewed` date in `src/content/about/neurodivergence/research-and-resources.md`, and the DOIs already in `src/lib/references.ts`.
2. Search Europe PMC and PubMed for work published since that date. Skip papers already listed.
   - `https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=core&query=...`
   - `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&term=...`
3. Prefer systematic reviews, meta-analyses, large studies and studies from Ireland. Label preprints as preprints. Never use a news story or blog as the source.
4. Never put the user's name, email or personal details in a search or request.

## 2. Read

Read the full paper when it is free. Otherwise use only what the abstract says, and tell the user so. Check each paper for a correction or retraction.

## 3. Propose, then stop

Show 3 to 5 papers. For each one give:

- the APA 7 reference with its DOI link
- why it matters, in one sentence
- the draft text for the page, including its limit
- the page it belongs on
- anything on the pages that it contradicts

If nothing is worth adding, say so. Ask which papers to add. **Do not edit any file until the user answers.**

## 4. Add what was approved

1. Work on a new branch.
2. Add the paper to `src/lib/references.ts`. Take authors, volume, issue and pages from `https://api.crossref.org/works/<DOI>`, never from memory.
3. Add the text to the page and the id to `references` in its frontmatter. On Research and Resources, newest goes first.
4. Set `reviewed` to today on every page that was checked. Check that the external links on those pages still work, and report any that do not.
5. Run `npm test`, `npm run typecheck` and `npm run build`. The tests fail if a citation and the reference list do not match.
6. Show the user the diff. The user merges.

## Writing rules

Follow "Writing About Research" in `CLAUDE.md`. Never write about the user's own experience or name their diagnoses unless they give the words.
