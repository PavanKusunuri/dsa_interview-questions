# DSA interview questions

## Arrays

2008 array problems solved here in **Python** and **JavaScript**, and 247 more that are both array and string problems are in the strings folder.

| Start here | What it is |
|---|---|
| [Array index](arrays/README.md) | Problems grouped by pattern and sorted from easy to hard |
| [Array cheat sheet](arrays/CHEATSHEET.md) | How to spot each pattern, templates in both languages, and 40 problems to do if time is short |
| [Also in strings](arrays/ALSO-IN-STRINGS.md) | Array problems whose single copy lives under `strings/` |
| [Array coverage](arrays/COVERAGE.md) | What is solved and what is still missing from LeetCode's `Array` tag |

Array folders have the same layout as string folders.

## Strings

970 string interview problems, each solved in **Python** and **JavaScript**, with a short explanation, complexity and test cases.

| Start here | What it is |
|---|---|
| [Problem index](strings/README.md) | All problems, grouped into 13 patterns and sorted from easy to hard |
| [Cheat sheet](strings/CHEATSHEET.md) | How to spot each pattern, templates in both languages, and 40 problems to do if time is short |
| [Coverage](strings/COVERAGE.md) | Which string-tagged LeetCode problems are solved here, and how far each group was checked |

Each problem has its own folder:

```text
strings/<pattern>/<problem>/     (arrays/ is laid out the same way)
  README.md      problem, example, approach, complexity
  solution.py
  solution.js
  tests.json     shared by both languages
```

Problem statements are short paraphrases. Follow the source link for the full statement and constraints.

## Running the tests

No packages to install. Developed with Python 3.13 and Node 22.

```bash
python3 scripts/run_tests.py             # every Python solution
node scripts/run_tests.js                # every JavaScript solution
python3 scripts/run_tests.py anagram     # only paths containing "anagram"
python3 scripts/run_tests.py arrays/     # only the array problems
node scripts/run_tests.js 05-stack       # one pattern
```

## Suggested order

For arrays or strings:

1. Read the cheat sheet ([arrays](arrays/CHEATSHEET.md), [strings](strings/CHEATSHEET.md)).
2. Do its list of 40.
3. Then go pattern by pattern, in the order of the index ([arrays](arrays/README.md), [strings](strings/README.md)).

For each problem: try it for 20 to 30 minutes, read only the **Approach** section if stuck, then write the code yourself.

## How the list was put together

There is no official list of interview questions, so no collection can promise to have all of them.

The array checklist is LeetCode's own list of problems tagged `Array`. The [array coverage page](arrays/COVERAGE.md) shows what is missing and how the solutions were checked.

The string set draws on:

- [Tech Interview Handbook: strings](https://www.techinterviewhandbook.org/algorithms/string/)
- [Striver's A2Z sheet](https://dsa.shootingspeed.com/striver-a2z)
- [Love Babbar's DSA sheet](https://www.geeksforgeeks.org/dsa/dsa-sheet-by-love-babbar/)
- [GeeksforGeeks: string data structure](https://www.geeksforgeeks.org/dsa/string-data-structure/)
- [InterviewBit: strings](https://www.interviewbit.com/courses/programming/strings)
- [NeetCode 250 by topic](https://thita.ai/blog/dsa/neetcode-250-complete-list-by-topic)
- [Most asked LeetCode problems](https://www.dsaprep.dev/blog/most-asked-leetcode-problems-2026)
- [JavaScript string polyfills](https://dev.to/satyasootar/string-polyfills-and-common-interview-methods-in-javascript-5bhn)

These were read as search result summaries, not as full pages, and much of the selection rests on general knowledge of common interview questions. The set was then completed against LeetCode's own list of problems tagged `String`. The [coverage page](strings/COVERAGE.md) shows the few that are missing and how far the solutions were checked.
