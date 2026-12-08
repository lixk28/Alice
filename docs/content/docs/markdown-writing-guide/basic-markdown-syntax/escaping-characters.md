---
title: "Escaping Characters"
description: "Display Markdown characters literally by escaping them with a backslash."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 31
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

To display a literal character that would otherwise be used to format text in a Markdown document, add a backslash (`\`) in front of the character.

```markdown
\* Without the backslash, this would be a bullet in an unordered list.
```

The rendered output looks like this:

\* Without the backslash, this would be a bullet in an unordered list.

## Characters You Can Escape

You can use a backslash to escape the following characters.


- `\` — backslash
- `` ` `` — backtick (see also <a href="../code/#escaping-backticks">escaping backticks in code</a>)
- `*` — asterisk
- `_` — underscore
- `{ }` — curly braces
- `[ ]` — brackets
- `< >` — angle brackets
- `( )` — parentheses
- `#` — pound sign
- `+` — plus sign
- `-` — minus sign (hyphen)
- `.` — dot
- `!` — exclamation mark
- `|` — pipe (see also <a href="https://www.markdownguide.org/extended-syntax/#escaping-pipe-characters-in-tables">escaping pipe in tables</a>)

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/basic-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
