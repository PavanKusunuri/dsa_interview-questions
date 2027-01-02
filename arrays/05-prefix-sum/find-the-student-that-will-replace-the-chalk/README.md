# Find the Student that Will Replace the Chalk

**Difficulty:** Medium · **Source:** [LeetCode 1894](https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/)

## Problem

Which student runs out of chalk first?

## Example

```text
input:  [5, 1, 5], 22
output: 0
```

## Approach

Full rounds change nothing, so reduce **`k` modulo the total**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
