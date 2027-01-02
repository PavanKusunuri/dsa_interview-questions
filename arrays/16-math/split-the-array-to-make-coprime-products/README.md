# Split the Array to Make Coprime Products

**Difficulty:** Hard · **Source:** [LeetCode 2584](https://leetcode.com/problems/split-the-array-to-make-coprime-products/)

## Problem

First split where the products of both sides share no factor.

## Example

```text
input:  [4, 7, 8, 15, 3, 5]
output: 2
```

## Approach

Record the **last index of every prime**; a split is valid once no prime seen so far reaches past it.

## Complexity

- Time: O(n sqrt(max))
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
