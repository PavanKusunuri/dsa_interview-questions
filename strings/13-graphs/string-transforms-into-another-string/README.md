# Convert by Replacing Whole Letters

**Difficulty:** Hard · **Source:** [LeetCode 1153](https://leetcode.com/problems/string-transforms-into-another-string/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each operation changes **all** copies of one letter into another. Can `str1` become `str2`?

## Example

```text
input:  "aabcc", "ccdee"
output: true
```

## Approach

Each source letter must map to one target. A cycle of changes needs a spare letter, so unless the strings are already equal, `str2` must use **fewer than 26** letters.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
