# Maximum Number of Removal Queries That Can Be Processed I

**Difficulty:** Hard · **Source:** [LeetCode 3018](https://leetcode.com/problems/maximum-number-of-removal-queries-that-can-be-processed-i/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

You may first reduce `nums` to a subsequence. Then each query in order must remove the first or last element that is at least the query. Return the most queries processed.

## Example

```text
input:  [1, 2, 3, 4, 5], [1, 2, 3, 4, 6]
output: 4
```

## Approach

**Interval DP**: the most queries handled by the time only `nums[i..j]` is left; more handled is always better.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
