# Maximum Array Hopping Score I

**Difficulty:** Medium · **Source:** [LeetCode 3205](https://leetcode.com/problems/maximum-array-hopping-score-i/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

From index 0, jump forward to the end; a jump from `i` to `j` scores `(j - i) * nums[j]`. Return the best total.

## Example

```text
input:  [1, 5, 8]
output: 16
```

## Approach

Each unit step can earn the **largest value at or beyond it**: sum the suffix maxima.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
