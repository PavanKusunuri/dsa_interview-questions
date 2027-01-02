# Maximum Matching of Players With Trainers

**Difficulty:** Medium · **Source:** [LeetCode 2410](https://leetcode.com/problems/maximum-matching-of-players-with-trainers/)

## Problem

Most players that can be matched to trainers strong enough for them.

## Example

```text
input:  [4, 7, 9], [8, 2, 5, 8]
output: 2
```

## Approach

Sort both; give each trainer, weakest first, **the weakest unmatched player** if possible.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
