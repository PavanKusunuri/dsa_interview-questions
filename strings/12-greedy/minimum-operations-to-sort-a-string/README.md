# Operations to Sort by Partial Sorts

**Difficulty:** Medium · **Source:** [LeetCode 3863](https://leetcode.com/problems/minimum-operations-to-sort-a-string/)

## Problem

One operation sorts any proper substring. Return the fewest operations to sort the string, or -1.

## Example

```text
input:  "dog"
output: 1
```

## Approach

Sorted needs 0; length 2 is impossible. One works if the smallest is already first or the largest last. Three are needed only when the **sole smallest is last and the sole largest first**; otherwise two.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
