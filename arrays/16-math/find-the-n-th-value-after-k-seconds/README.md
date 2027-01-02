# Find the N-th Value After K Seconds

**Difficulty:** Medium · **Source:** [LeetCode 3179](https://leetcode.com/problems/find-the-n-th-value-after-k-seconds/)

## Problem

Last element after `k` rounds of prefix sums on an array of ones.

## Example

```text
input:  4, 5
output: 56
```

## Approach

It is the binomial coefficient **C(n + k - 1, k)**.

## Complexity

- Time: O(nk)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
