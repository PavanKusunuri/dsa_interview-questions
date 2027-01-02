# Range XOR Queries with Subarray Reversals

**Difficulty:** Hard · **Source:** [LeetCode 3526](https://leetcode.com/problems/range-xor-queries-with-subarray-reversals/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Process queries on an array: `[1, i, v]` sets an element, `[2, l, r]` asks the XOR of a range, `[3, l, r]` reverses a range. Return the XOR answers.

## Example

```text
input:  [1, 2, 3, 4, 5], [[2, 1, 3], [1, 2, 10], [3, 0, 4], [2, 0, 4]]
output: [5, 8]
```

## Approach

An **implicit treap**: split out the range, then read its XOR or flag it reversed.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
