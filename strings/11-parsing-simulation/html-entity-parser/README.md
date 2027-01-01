# HTML Entity Parser

**Difficulty:** Medium · **Source:** [LeetCode 1410](https://leetcode.com/problems/html-entity-parser/)

## Problem

Decode `&quot;`, `&apos;`, `&amp;`, `&gt;`, `&lt;` and `&frasl;` to their characters.

## Example

```text
input:  "&amp; is an entity but &ambassador; is not."
output: "& is an entity but &ambassador; is not."
```

## Approach

Replace in a **single pass**. Chained replacements would decode `&amp;gt;` twice.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
