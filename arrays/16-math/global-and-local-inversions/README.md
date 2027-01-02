# Global and Local Inversions

**Difficulty:** Medium · **Source:** [LeetCode 775](https://leetcode.com/problems/global-and-local-inversions/)

## Problem

Are all inversions of a permutation between neighbours?

## Example

```text
input:  [1, 0, 2]
output: true
```

## Approach

That holds exactly when **no value is more than one place** from its sorted position.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
