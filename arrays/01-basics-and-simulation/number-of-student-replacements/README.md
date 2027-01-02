# Number of Student Replacements

**Difficulty:** Medium · **Source:** [LeetCode 3616](https://leetcode.com/problems/number-of-student-replacements/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

The first student is selected; a later one replaces them if their rank is strictly better (smaller). Count the replacements.

## Example

```text
input:  [4, 1, 2]
output: 1
```

## Approach

Track the **best rank so far**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
