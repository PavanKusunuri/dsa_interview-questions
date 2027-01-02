# Find the Smallest Balanced Index

**Difficulty:** Medium · **Source:** [LeetCode 3862](https://leetcode.com/problems/find-the-smallest-balanced-index/)

## Problem

First index whose left sum equals its right product.

## Example

```text
input:  [2, 1, 2]
output: 1
```

## Approach

Sweep from the right; **stop once the product exceeds the total sum**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
