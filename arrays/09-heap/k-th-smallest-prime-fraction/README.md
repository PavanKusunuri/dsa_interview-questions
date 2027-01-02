# K-th Smallest Prime Fraction

**Difficulty:** Medium · **Source:** [LeetCode 786](https://leetcode.com/problems/k-th-smallest-prime-fraction/)

## Problem

`k`-th smallest fraction `arr[i] / arr[j]` with `i < j` from a sorted list.

## Example

```text
input:  [1, 2, 3, 5], 3
output: [2, 5]
```

## Approach

Each denominator gives a sorted row of fractions; **merge the rows with a min-heap** and pop `k` times.

## Complexity

- Time: O(k log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
