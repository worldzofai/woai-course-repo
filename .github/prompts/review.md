<!-- .github/prompts/review.md -->
Review the attached diff (pr.diff) against the code in this repository.
Reply with ONLY a JSON object, no prose and no code fences, in this shape:
{"verdict": "approve" | "comment" | "request_changes",
 "summary": "<two sentences>",
 "findings": [{"severity": "high" | "medium" | "low", "file": "<path>", "line": <number>, "issue": "<one sentence>"}]}
Use an empty findings array if there is nothing to report.
