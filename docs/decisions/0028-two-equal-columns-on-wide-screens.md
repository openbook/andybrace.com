---
id: 0028
title: Wide screens split the page into two equal columns
status: accepted
date: 2026-12-09
impact: medium
area: design
related: [0010-page-order-problem-first, 0023-everything-accessible-and-performant]
supersedes:
superseded_by:
sources: []
---

# Wide screens split the page into two equal columns

**Decision.**
- From 70rem wide, the sections between the hero and the contact section sit in two equal columns with a gutter between them. Text takes 90% of its column.
- "What I bring" and "Experience" share a row, left and right. The other sections stay in the left column.
- Below 70rem the page is one column, in source order: Experience follows "What I bring".
- The hero, contact section and footer keep the single reading-width column.

**Why.**
- Experience is the evidence for "What I bring". Side by side, a visitor on a wide screen sees both without scrolling, and the page uses width that was empty.
- Equal columns with one shared text width keep every block's line length the same, so the row still reads as part of the same page.
- The breakpoint is in rem, so zooming in on a desktop returns to one column before lines get too short (WCAG 1.4.10).
- Source order matches the visual order, left then right, so keyboard and screen reader order follow what is on screen (WCAG 1.3.2 and 2.4.3).

**Consequences.**
- On very wide screens lines pass the 75 or so characters that read most comfortably. A cap on the page width is the fix if that becomes a problem.
- When one side of the row is longer, the shorter side leaves space below it.
- `Halves` makes the two columns, and `Section` takes `half="left"` or `half="right"`. A section outside `Halves` is unchanged.
- The page order in 0010 no longer describes the page. Order is a content choice and isn't tracked in decision records.
