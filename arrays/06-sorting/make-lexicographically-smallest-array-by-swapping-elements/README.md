# Make Lexicographically Smallest Array by Swapping Elements

**Difficulty:** Medium · **Source:** [LeetCode 2948](https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/)

## Problem

Smallest arrangement when values within `limit` of each other may be swapped.

## Example

```text
input:  [1, 5, 3, 9, 8], 2
output: [1, 3, 5, 8, 9]
```

## Approach

Sorted values split into **chains with small gaps**; sort each chain's values into its own indices.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
