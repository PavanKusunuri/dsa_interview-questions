# Maximum Array Hopping Score II

**Difficulty:** Medium · **Source:** [LeetCode 3221](https://leetcode.com/problems/maximum-array-hopping-score-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

The same array hopping score for a large input: a jump from `i` to `j` scores `(j - i) * nums[j]`.

## Example

```text
input:  [1, 5, 8]
output: 16
```

## Approach

Sum the **suffix maxima** from right to left.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
