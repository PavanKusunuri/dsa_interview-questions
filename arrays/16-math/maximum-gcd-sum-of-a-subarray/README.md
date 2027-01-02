# Maximum GCD-Sum of a Subarray

**Difficulty:** Hard · **Source:** [LeetCode 2941](https://leetcode.com/problems/maximum-gcd-sum-of-a-subarray/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Score a subarray of at least `k` elements as (its sum) times (its GCD). Return the best score.

## Example

```text
input:  [2, 1, 4, 4, 4, 2], 2
output: 48
```

## Approach

For each end keep the **distinct GCDs with their earliest start**; there are only about `log V` of them.

## Complexity

- Time: O(n log^2 V)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
