# Count Subarrays With More Ones Than Zeros

**Difficulty:** Medium · **Source:** [LeetCode 2031](https://leetcode.com/problems/count-subarrays-with-more-ones-than-zeros/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count subarrays of a binary array with more ones than zeros, modulo `10^9 + 7`.

## Example

```text
input:  [0, 1, 1, 0, 1]
output: 9
```

## Approach

With `+1/-1` prefix sums, each step changes the sum by one, so the **count of smaller earlier prefixes** updates in constant time.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
