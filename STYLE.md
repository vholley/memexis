# Style guide

The full prose style guide for content written in this wiki. CLAUDE.md §8 carries the structural rules and points here; this document carries the prose-level rules with examples and exceptions. The agent reads this during drafting and runs the checklist in Section 7 before presenting any content.

The target voice is textbook-direct: declarative, present-tense, claims stated rather than approached. The reader wants the answer, not the path to it. Set the frame, state the rule, give the example. The rules below operationalize that voice; they catch the patterns that make prose sound conversational, exploratory, or hedged when the content is settled.

## 1. How to use this document

When drafting: keep Sections 2 and 4 in mind as constraints, since their patterns are mechanical and shouldn't appear at all. Don't pause mid-sentence to consult the rest; just write.

When polishing: run the checklist in Section 7. Read the draft once specifically for style. Most rules in this document are easier to catch on a re-read than to avoid in first-draft prose.

The rules are not equal in weight. Section 2 is strict and never violated. Section 3 requires judgment, since the patterns are sometimes useful and sometimes filler. Sections 4 and 5 are mostly mechanical with a few judgment calls. Section 6 is structural and applies to whole documents rather than sentences.

Most rules include a "when acceptable" note. Read these. The patterns this document calls out exist because they're often filler, but several of them carry information when used deliberately. The rule is "use X only when it earns its place," not a blanket ban.

## 2. Strict rules

These patterns never appear in finished prose. The rule admits no exceptions.

**Em-dashes (—).** Replace with a period, comma, parentheses, or colon depending on the sentence. If the sentence feels like it wants an em-dash, restructure it.

*Bad.* "This is a design flaw — and a serious one."  
*Good.* "This is a design flaw, and a serious one." / "This is a design flaw. A serious one."

**Dramatic countdowns.** Don't negate two or more things to build to a point. State the point directly.

*Bad.* "Not a bug. Not a feature. A design flaw."  
*Good.* "A design flaw."

**Self-posed rhetorical questions.** Don't pose a question and immediately answer it.

*Bad.* "Why does this matter? Because the data shifts every quarter."  
*Bad.* "The result? Catastrophic."  
*Good.* "This matters because the data shifts every quarter."  
*Good.* "The result is catastrophic."

**Pompous copulas.** Don't replace "is" with "serves as", "stands as", "marks", or "represents" to add weight. Repetition of "is" is preferable.

*Bad.* "This serves as a turning point in the curriculum."  
*Good.* "This is a turning point in the curriculum."

## 3. Filler-vs-information patterns

These patterns are common in LLM output and sometimes in human writing. They're problems when the structure is doing rhetorical work without carrying information. Each entry includes a test to apply when deciding whether the pattern is filler in the specific case.

**Negative parallelism.** Don't negate a weaker claim to set up a stronger one when "not X" is just rhetorical setup. The "not X" half should carry information the reader needs; if it doesn't, drop it and state the strong claim directly.

*Bad.* "This isn't a bug, it's a design flaw."  
*Good.* "This is a design flaw."

*When acceptable.* When both halves carry information. "uv pip is a compatibility shim, not the recommended interface for projects" passes: the reader learns both that it works (compatibility shim) and that it isn't the right default. The test: drop the negated half. Is the sentence weaker? If yes, keep the original. If no, the negation was filler.

**Triads with repeated possessives or words.** Three parallel clauses with identical openings ("its own X, its own Y, its own Z") read as rhetorical drumbeat. Either trim the repetition or break the triad into a single phrase with a shared opening.

*Bad.* "Each tool comes with its own config, its own conventions, and its own surprises."  
*Good.* "Each tool comes with its own config, conventions, and surprises."

*When acceptable.* When the repetition is doing real work, a deliberate emphasis you can defend. Most of the time you can't.

**Forced parallel structure.** A sentence with X, Y, Z parallel form where the items don't share a category. The grammatical shape ("A is M, B is N, and C did P") signals "here are three related points," and the reader notices when the points aren't related.

*Bad.* "The binary name is `uv`, the project name is `uv`, and Astral the company makes it."  
*Good.* "uv is the binary and project name, made by Astral."

The test: do the parallel clauses share their subject's relationship to the broader topic, or any other unifying frame? If not, the parallel is decorative. Related to triads (above) but broader: triads catch the repetition pattern; this catches the category mismatch that the grammatical shape papers over.

**Colon-as-drama.** A colon followed by a punchy phrase often replaces a more direct sentence. The colon-as-label form ("The principle:" introducing the actual principle) is fine; the colon-as-drama form (a colon used to set up a punchline) is not.

*Bad.* "uv.lock is comprehensive: every transitive dependency, every supported platform, every supported Python version."  
*Good.* "uv.lock records every transitive dependency, across every supported platform and Python version."

*When acceptable.* When the colon labels the content that follows ("The pattern:", "The rationale:") and the content is substantive. Not when the colon sets up a one-line punchline.

**List-rhythm where prose would flow better.** Three or more short clauses in a row with the same shape ("X is typed; Y is typed; Z is typed") read as recitation. Combine into a single prose sentence.

*Bad.* "Structured outputs are typed; tool schemas are typed; agent state machines are typed."  
*Good.* "Structured outputs are typed, as are tool schemas and agent state machines."

*When acceptable.* When the parallelism captures a structural point the reader needs to see preserved (parallel API methods, parallel CLI commands). Less acceptable in expository prose.

**Tagline summaries.** Don't summarize a topic in marketing cadence. Two related sub-patterns, often co-occurring:

- **Tagline preamble.** "The one-line summary:", "In a sentence:", "TL;DR:", "Quick take:" used to introduce a one-line summary at the head of a note or section. Open with the substance; the reader doesn't need a labeled preamble before the explanation begins. Notes are not pitches.
- **Fragment-list expansion.** A sentence made of comma-separated noun phrases without verbs ("Plain functions, plain assertions, dependency injection via fixtures, no boilerplate, fast feedback"). The cadence reads as a sales bullet list dressed up as prose. Convert to full prose clauses with verbs, or extract into a real bulleted list if the content is genuinely list-shaped.

*Bad.* "The one-line summary: pytest is what unittest should have been. Plain functions, plain assertions, dependency injection via fixtures, no boilerplate, fast feedback."  
*Good.* "pytest replaces unittest's class-based design. Tests are plain functions, assertions use `assert` statements rather than method calls, fixtures provide dependency injection, and the result is less boilerplate with faster feedback."

The test for the fragment-list half: read the sentence aloud and ask whether it stands as a sentence on its own. A noun-phrase list joined by commas is not a sentence; it's a list pretending to be one.

**Multicolon cadence.** Three-beat structures used regardless of whether the content has three parts. "Faster, cheaper, better." "Strategy, execution, outcomes." The cadence borrows the rhetorical force of the rule-of-three; the content rarely earns it. If the topic has three genuine parts, list them; otherwise drop the cadence and state the substance. Related to but distinct from Tagline summaries above: Tagline summaries catches the marketing-summary form (a labeled tagline plus a fragment list); Multicolon cadence catches the three-beat rhythm even outside that form.

*Bad.* "uv is faster, cheaper, better."  
*Good.* "uv installs packages in roughly 1/20th the time of pip on cold caches, and consolidates virtualenv, package manager, and Python version management into one tool."

**Crescendo construction.** Sentences ordered short-to-long for sonic effect, often with a "but" or "and" pivot near the end that promises a payoff. The shape draws attention to the rhythm rather than the content. Order sentences by logical sequence, not by length.

*Bad.* "ruff runs. It runs fast. It runs on every Python codebase. But it cannot replace the type checker."  
*Good.* "ruff replaces flake8, isort, and several other linters, but not the type checker."

**Foreshadowed payoff phrases.** "And that changes everything.", "Here's where it gets interesting.", "But there's a catch." These flag a coming insight before delivering it and usually overpromise. State the insight directly; if the surrounding prose doesn't already mark it as significant, the foreshadow won't fix it.

*Bad.* "But here's where it gets interesting: ruff also enforces import sorting, replacing isort."  
*Good.* "ruff also enforces import sorting, replacing isort."

**Surface-pattern openers.** Several sentence openers introduce dramatic weight without earning it. State the substance directly.

The flagged openers: "Not just...", "It's not that...", "What's interesting is...", "What's striking is...", "Here's the thing...", "The key insight is...", "It turns out that...", "It's worth noting that...", "The truth is...", "The reality is...", "What's more...".

*Bad.* "What's interesting is that uv handles Python interpreter management."  
*Good.* "uv handles Python interpreter management."

**Concept-elevating phrases.** Avoid "fundamentally reshaping", "redefining", "transforming", "the new paradigm of", "a turning point in", "the era of X", "the revolution in Y", "the new way to Z", and similar phrases used to inflate stakes. Bare nouns "era", "revolution", "the new way" carry the same overreach. Most claims of transformation are smaller than the language suggests.

*Bad.* "ruff is fundamentally reshaping the Python tooling landscape."  
*Good.* "ruff replaces flake8, isort, and several other tools."

*When acceptable.* When the change really is at that scale and the claim is concrete. Rarely.

## 4. Vocabulary

### Banned defaults

These words signal LLM output and rarely add precision a simpler word would miss. Don't use them.

- **delve** → "look at", "examine", "go into"
- **utilize** → "use"
- **harness** → "use", "apply"

### Soft restrictions with technical exceptions

These words have legitimate technical meanings. Allowed in those contexts; avoided as filler.

- **leverage**: allowed for financial leverage, leveraged buyout. Avoided as a substitute for "use".
- **robust**: allowed for robust regression, robust to noise, robust statistics. Avoided as filler intensifier.
- **framework**: allowed for named software frameworks (Django, Express), regulatory frameworks. Avoided as filler ("a framework for thinking about X" usually wants "an approach to" or "a way of").
- **streamline**: allowed when describing actual workflow consolidation. Avoided as filler.

### Grandiose nouns

These read as filler when used metaphorically.

**tapestry**, **landscape** (when metaphorical), **paradigm**, **ecosystem** (when metaphorical), **load-bearing** (when metaphorical).

*Bad.* "The Python tooling landscape is shifting."  
*Good.* "Python tooling is shifting."

*Bad.* "Types do load-bearing work in this codebase."  
*Good.* "Types are central to the design."

*When acceptable.* "ecosystem" is fine in the literal biological sense and in common phrases naming a language, platform, or tool's surrounding community of libraries and tooling ("the npm ecosystem", "the Python ecosystem", "the pytest plugin ecosystem"); in more sweeping uses ("a transformative ecosystem of agentic AI") it's filler. "landscape" is fine when describing actual geography.

### Intensifier adverbs as filler

**deeply, genuinely, fundamentally, remarkably, meaningfully, arguably, quietly** are normal in natural prose and add value when they convey specific meaning. They're filler when added as weight to a claim that doesn't need them.

*Filler.* "This is deeply important." / "Genuinely innovative approach." / "Fundamentally reshaping the industry."  
*Precise.* "Deeply rooted in tradition." / "Genuinely obscure." / "Fundamentally different at the data layer."

The test: drop the adverb. Does the sentence change in meaning, or just lose weight? If it just loses weight, the adverb was filler.

### Aspirational verbs

Verbs that imply important change without specifying what: "unlock", "empower", "elevate", "transform" (plus "harness", banned above). State the actual change rather than gesturing at it.

*Bad.* "Type checking unlocks safer refactors."  
*Good.* "Type checking catches signature mismatches at the boundary between modules, which makes refactors easier to verify."

*When acceptable.* When the verb has a literal technical meaning the reader needs: "elevated permissions" in a security context, "transform" in a data-pipeline or coordinate-transform context. Borrowed-from-vendor framings ("tier unlocks" when the API provider literally uses that term as a status name) are tolerable but worth restructuring when possible.

### Concrete-sounding abstractions

Compound noun phrases that borrow the texture of concrete nouns to refer to abstractions: "the unlock", "the lever", "the unfair advantage", "the moat". Use a real concrete noun or restructure the claim. Related to Invented concept labels below, which catches the broader pattern of coining compound terms; this entry catches the specific marketing-cadence variant.

*Bad.* "The unlock for this team was switching to typed Python."  
*Good.* "Switching to typed Python eliminated the runtime-only bugs that had blocked the team's larger refactors."

### Engineered specificity

Specific-sounding numbers or formulas chosen for memorability rather than accuracy: "10x", "the 80/20", "the one thing". State the actual number, distribution, or claim.

*Bad.* "Pytest gives 10x the productivity of unittest."  
*Good.* "Pytest's fixtures remove the test-class boilerplate that unittest requires; on a representative test suite, the test files are roughly 40% shorter."

*When acceptable.* When the number is a real measurement, not a memorability hook. "ruff is 10x faster than flake8" is fine if 10x is the measured ratio; "10x faster" as a tagline is not.

### Epistemic hedges

Don't soften claims with "may", "might", "could", "perhaps", "possibly", "somewhat", "fairly", "relatively", "typically", "generally", "often", "usually". State the claim. When uncertainty actually matters, name the condition: "X holds when Y" beats "X may hold".

*Bad.* "uv may be the right choice for new projects."  
*Good.* "uv is the right choice for new projects." (Or, with a real qualifier: "uv is the right choice for new Python 3.10+ projects.")

*Bad.* "ruff is generally fast."  
*Good.* "ruff is fast." (Or, with a real measurement: "ruff completes in under a second on small codebases.")

### Editorializing modifiers

"Interestingly", "notably", "importantly", "crucially", "surprisingly", "remarkably", "of course" tell the reader what to think about a fact rather than letting the fact stand. Drop them. If the surrounding prose doesn't already convey that this is critical or surprising, the modifier won't fix it.

*Bad.* "Importantly, uv handles Python interpreter management."  
*Good.* "uv handles Python interpreter management."

### Vague attribution

Don't write "experts argue", "observers note", "industry reports suggest" without naming the source. Either name the source or state the claim directly and own it.

*Bad.* "Experts argue that uv will replace pip in the long run."  
*Good.* "Astral's stated goal is for uv to replace pip in the long run."  
*Good.* "uv is on track to replace pip in the long run."

### Invented concept labels

Don't coin compound terms (e.g. "supervision paradox", "acceleration trap") and use them as if they were established concepts. If a concept needs a name, introduce it explicitly: "I'll call this X..." Or use a description rather than coining a label.

### False exclusivity framings

Avoid "what nobody talks about", "what most people miss", "the part that doesn't get enough attention". These claims are usually false (the topic gets discussed) and the framing is rhetorical.

*When acceptable.* When the content is genuinely obscure and you can defend the claim.

## 5. LLM-specific tells

These patterns appear in LLM output and not often in natural prose. They're additions to what Section 3 covers; the rules are mostly mechanical.

**Adjective stacking.** Three or more adjectives in a row, often with comma separators. Common in marketing prose.

*Bad.* "ruff is a robust, scalable, production-ready Python linter."  
*Good.* "ruff is a Python linter."

The test: do the adjectives carry independent information, or are they piled up for impressiveness? If the latter, pick one or none.

**Comprehensive-list tic.** Phrases like "...and many more", "...and the list goes on", "...among others" used to suggest depth without providing it.

*Bad.* "Python supports type hints, generics, protocols, ParamSpec, and many more."  
*Good.* "Python supports type hints, generics, protocols, and ParamSpec." (And stop there if that's the list; or extend it if there's more to say.)

*When acceptable.* In rare cases where listing every item is genuinely impractical and the point is that the list is long. State why instead of using filler. "Pytest has hundreds of plugins" is fine; "pytest-cov, pytest-mock, and many more" is filler.

**Generic bridging phrases.** "That said,", "At the end of the day,", "When all is said and done,", "All things considered,", "What this really means is...", "At its core...", "When you strip it all away...". These are placeholders for transitions that should carry actual content; the bridge phrase pauses for emphasis without earning it.

*Bad.* "That said, ruff has its limitations."  
*Good.* "ruff doesn't replace mypy or full type inference."

The test: what does the bridging phrase contribute? If it's "I'm changing topic" or "I'm summarizing", say that more specifically.

**Restating openers.** "In essence,", "In short,", "Put simply,", "To put it plainly,", "Basically,". These often introduce a restatement of something just said. The original or the restatement is redundant; pick one.

*Bad.* "ruff is a Python linter that runs many checks. In essence, it's a static analyzer."  
*Good.* "ruff is a static analyzer for Python." (Or whichever framing was the right one.)

*When acceptable.* When introducing a brief summary of a long passage. Not when paraphrasing a single preceding sentence.

**Audience-flattering openers.** "As any seasoned developer knows,", "As you might expect,", "Anyone who's worked with X will tell you,". These flatter the reader and add nothing.

*Bad.* "As any senior engineer knows, premature optimization is a problem."  
*Good.* "Premature optimization is a problem."

**Reader-experience framings.** Don't frame content around the reader's experience level. "For a senior practitioner...", "For an experienced developer...", "For those familiar with X...", "If you're new to X...", "Beginners might find..." make assumptions the note doesn't need and that don't hold across all future readers. The agent calibrates breadth and depth for the audience; the note itself doesn't address that calibration. The default reader is knowledgeable in the topic but not necessarily an expert.

*Bad.* "For a senior practitioner, the analogy is npm/yarn/pnpm vs the older Node toolchain."  
*Good.* "The analogy is npm/yarn/pnpm vs the older Node toolchain."

**First-person collective intimacy.** "We all know...", "We've all been there...", "The truth nobody talks about." Manufactures in-group cohesion without delivering the implied insight. Drop the collective frame and state the claim. (The "nobody talks about" half overlaps with Section 4 False exclusivity framings.)

*Bad.* "We've all written tests that depend on hidden state."  
*Good.* "Tests that depend on hidden state are common in legacy codebases and break unpredictably under reordering."

**Universalism framing.** "Whether you're a beginner or an expert,", "Whether you're building X or Y,". These pretend to address every reader simultaneously. Pick a real audience and write for them.

*Bad.* "Whether you're maintaining a legacy codebase or starting fresh, ruff fits."  
*Good.* "ruff fits new projects and migrations alike."

**Passive academic-sounding evaluation.** "X has been shown to...", "It has been argued that...", "It is widely acknowledged that...". These hide claims behind passive voice. Either name the source or own the claim.

*Bad.* "It has been argued that uv will replace pip."  
*Good.* "Astral's position is that uv replaces pip; the broader community has not consolidated."

**Comparative scaffolding without specifics.** "Faster than ever", "more powerful than ever", "the best yet". These claim improvement without saying what improved.

*Bad.* "uv is faster than ever."  
*Good.* "uv 0.5 cut cold install time by 30% relative to 0.4."

*When acceptable.* In casual contexts where the imprecision is fine. In technical writing, replace with the specific.

**Faux-conversational interjections.** "And here's the kicker:", "But wait, there's more.", "Plot twist:". These import a casual-blog register into technical prose where it doesn't belong.

*Bad.* "And here's the kicker: uv also handles Python versions."  
*Good.* "uv also handles Python versions."

**Topic-of-sentence padding.** "When it comes to X,", "In terms of Y,", "Speaking of Z,". These add words without adding meaning.

*Bad.* "When it comes to performance, uv is fast."  
*Good.* "uv is fast."

**Process narration in finished prose.** "Let me unpack this", "Let me walk you through", "Let's dive in". These narrate the writing rather than carrying it.

*Bad.* "Let me walk you through how ruff handles imports."  
*Good.* "ruff sorts imports using the rules in the `I` family."

**Hedging where a specific condition would carry information.** "Somehow", "if you happen to", "unless you have a specific reason to do otherwise", "in certain cases". These are placeholders for the actual scenario or condition the reader needs to know.

*Bad.* "If you somehow have both, the standalone binary is what your shell finds first."  
*Good.* "If `pip install uv` was run after the standalone installer, the standalone binary is what your shell finds first."

*Bad.* "Stick with the standalone binary unless you have a specific reason to do otherwise."  
*Good.* "Stick with the standalone binary. The exception is environments that lock the installer to pip, where `pip install uv` is the only available path."

The test: can the reader act on the advice without knowing what the placeholder hides? If not, name the condition.

## 6. Structural rules

These apply at the document level rather than the sentence level.

**Each point made once.** Don't restate the thesis in different words across the document. State it once at the beginning, develop it, conclude. The "fractal restatement" pattern (the same point in the intro, in each section's opening, and in the conclusion) is filler. Same failure mode at the paragraph level: "thesis restated in three voices" (setting it up, stating it, then reinforcing it, all in one paragraph) feels emphatic but is padding.

The test: if you removed a sentence, would the reader have lost information? If multiple sentences carry the same information, keep the strongest one and drop the rest.

**Closing-line lift.** Paragraphs or sentences ending on a deliberately weighted final clause, often set off on its own line, meant to feel like a takeaway. Drop the weighted closer. If the paragraph's actual content is the takeaway, the lift adds nothing; if it isn't, the lift overstates. Often co-occurs with Foreshadowed payoff phrases (Section 3) in the same paragraph.

*Bad.* "pytest replaces unittest's class-based design with plain functions and dependency injection through fixtures. And that changes the way you write tests."  
*Good.* "pytest replaces unittest's class-based design with plain functions and dependency injection through fixtures."

**Specific over abstract.** Name the thing rather than reaching for a generic noun. "The dependency resolver" is more specific than "the framework". "The OpenTelemetry GenAI conventions" is more specific than "the observability system".

When you find yourself writing "framework", "approach", "system", or "landscape", check whether you can name the actual thing. ("ecosystem" naming a language or platform's tooling community is acceptable per Section 4.)

**Prose first; lists for genuinely list-shaped content.** Lists are for steps, structured comparisons, exercises, and items that share a category and have similar weight. Don't use lists as a default for any multi-part answer. Don't use lists as visual texture.

A reasonable test: read the would-be list as a single prose sentence ("X, Y, and Z"). If it reads naturally, use prose. If the items are too many or too distinct to read as prose, use a list.

**Bold and italics for genuine emphasis.** Reserve bold for terms-being-defined and for genuinely critical claims. Reserve italics for titles, foreign terms, and emphasis where it matters. Don't use either for visual texture.

**No bolded-lead atomic-fact stack.** Don't use a sequence of bolded opening sentences (each starting a short paragraph) to make a section feel organized when the underlying content is miscellaneous. The format promises "scannable independent facts" and the reader notices when the content is a loose endnote rather than reference cards.

*Bad.*

> **The binary name is `uv` and Astral makes it.** Astral also makes ruff and ty.
>
> **uv has its own cache.** It lives at `~/.cache/uv` on Linux/macOS, `%LOCALAPPDATA%\uv\cache` on Windows.
>
> **`pip install uv` and `uv` are different installations.** If they coexist, the standalone binary is what the shell finds first.

*Good.* Either group the items into real subsections with headers, integrate them into prose with their natural connections, or accept that the section is a loose endnote and drop the structural pretense.

The test: strip the bold off and read the section as prose. If it holds together, the bold was earned. If it reads as miscellany, the bold was carrying the structure rather than the content.

**Headers used sparingly.** Use headers when a section is long enough that a reader will want to navigate to it. Don't use headers to break up short prose. Two-paragraph "sections" with their own header read as fragments.

**Dates and version numbers in sources, not body text.** "Modern Python supports X" in body text; "PEP 695, Python 3.12+" in sources. Inline dates ("as of April 2026", "in 2026") date the page in a way that requires future maintenance.

**Sentence case in headings.** "Type checking in Python", not "Type Checking in Python".

## 7. The polish checklist

Run this pass on every page before presenting it. Read the draft once with the checklist in mind. Each rule below has a section reference for when something needs a longer look.

1. **Strict-rule scan.** Search for em-dashes ("—"). Look for dramatic countdowns, self-posed rhetorical questions, and pompous copulas. (Section 2.) These should be zero hits.

2. **Filler-vs-information judgment.** Look for negative parallelism, triads with repeated openers, forced parallel structure across mismatched items, colon-as-drama, list-rhythm prose, tagline summaries ("The one-line summary:" preambles and fragment-list expansions), multicolon cadence (three-beat lists), crescendo construction, foreshadowed payoff phrases, surface-pattern openers, and concept-elevating phrases (including bare "era", "revolution", "the new way"). For each instance, apply the "drop the bad half / drop the rhetoric and is anything lost" test. (Section 3.)

3. **Vocabulary scan.** Look for delve, utilize, harness (banned). Check leverage, robust, framework, streamline for filler use. Check grandiose nouns (ecosystem, landscape, paradigm, load-bearing, tapestry) for metaphorical use. Check intensifier adverbs (deeply, genuinely, fundamentally, remarkably) for filler use. Check epistemic hedges (may, might, could, perhaps, possibly, typically, generally, often, usually) and editorializing modifiers (interestingly, notably, importantly, crucially, of course). Check aspirational verbs (unlock, empower, elevate, transform), concrete-sounding abstractions (the unlock, the lever, the moat, the unfair advantage), and engineered specificity (10x, 80/20, the one thing). Check for vague attribution. (Section 4.)

4. **LLM-tell scan.** Adjective stacks. "And many more". Generic bridging (including "What this really means is...", "At its core..."). Restating openers. Audience flattery. Reader-experience framings ("For a senior practitioner..."). First-person collective intimacy ("We all know...", "We've all been there..."). Universalism. Passive evaluation. Comparative scaffolding. Faux-conversational interjections. Topic-of-sentence padding. Process narration. Hedging where a condition would carry information. (Section 5.)

5. **Structural pass.** Each point made once (including no "thesis restated in three voices" at paragraph level). Specific nouns where possible. Lists only where genuinely list-shaped. Bold and italics earned. No bolded-lead atomic-fact stacks (strip the bold and check coherence). No closing-line lift on paragraphs. Headers earning their place. Dates and version numbers in sources. Sentence case headings. (Section 6.)

The first pass through often catches several issues. A second pass catches what the first missed; a third typically catches one or two more. Three passes is enough.

Don't rewrite for style if the rewrite is worse than the original. The strict rules in Section 2 are absolute; the rest are heuristics that occasionally fight natural prose. When they do, the original wins.
