# Apply Operations to Make String Empty

**Difficulty:** Medium · **Source:** [LeetCode 3039](https://leetcode.com/problems/apply-operations-to-make-string-empty/)

## Problem

The string left just before repeated letter-peeling empties it.

## Example

```text
input:  "aabcbbca"
output: "ba"
```

## Approach

Keep the **last occurrence** of every letter that has the highest count.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
