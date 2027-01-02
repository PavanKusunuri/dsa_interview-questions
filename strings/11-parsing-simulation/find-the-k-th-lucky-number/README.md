# K-th Number Made of 4 and 7

**Difficulty:** Medium · **Source:** [LeetCode 2802](https://leetcode.com/problems/find-the-k-th-lucky-number/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

List the numbers with only digits 4 and 7 in increasing order. Return the `k`-th.

## Example

```text
input:  4
output: "47"
```

## Approach

Write `k + 1` in binary, **drop the leading 1**, and read 0 as 4 and 1 as 7.

## Complexity

- Time: O(log k)
- Space: O(log k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
