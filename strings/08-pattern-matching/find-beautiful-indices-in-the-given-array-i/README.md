# Beautiful Indices I

**Difficulty:** Medium · **Source:** [LeetCode 3006](https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-i/)

## Problem

Return the indices where `a` starts and some occurrence of `b` starts within distance `k`.

## Example

```text
input:  "isawsquirrelnearmysquirrelhouseohmy", "my", "squirrel", 15
output: [16, 33]
```

## Approach

Find all occurrences of both, then check them against each other. Fine for lengths up to 10 patterns in short text.

## Complexity

- Time: O(n * m + |A| * |B|)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
