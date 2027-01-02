# Add Bold Tag in String

**Difficulty:** Medium · **Source:** [LeetCode 616](https://leetcode.com/problems/add-bold-tag-in-string/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Wrap every part of `s` covered by any word in `<b>` tags, merging overlapping or adjacent ranges.

## Example

```text
input:  "abcxyz123", ["abc", "123"]
output: "<b>abc</b>xyz<b>123</b>"
```

## Approach

Mark each covered index, then emit a tag only where coverage starts or ends. Merging is automatic.

## Complexity

- Time: O(n * total word length)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
