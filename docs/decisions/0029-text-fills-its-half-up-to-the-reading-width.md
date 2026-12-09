---
id: 0029
title: In two columns, text fills its half up to the reading width
status: accepted
date: 2026-12-09
impact: low
area: design
related: [0028-two-equal-columns-on-wide-screens]
supersedes:
superseded_by:
sources: []
---

# In two columns, text fills its half up to the reading width

**Decision.**
- In the two-column layout from 0028, text fills its column until the column is wider than the 42rem reading width. On larger screens it takes 90% of the column, as before.
- This replaces "Text takes 90% of its column" in 0028. The rest of 0028 stands.

**Why.**
- On laptop screens each column is already narrower than the reading width the page used in one column. Taking 90% of that made lines shorter than they need to be and left an uneven gap between the columns.
- On large screens the columns are much wider than the reading width, and the 90% keeps some space between the two blocks of text.
