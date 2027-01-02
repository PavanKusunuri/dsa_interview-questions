# Number of Subarrays With AND Value of K

**Difficulty:** Hard · **Source:** [LeetCode 3209](https://leetcode.com/problems/number-of-subarrays-with-and-value-of-k/)

## Problem

Count subarrays whose AND equals `k`.

## Example

```text
input:  [1, 1, 1], 1
output: 6
```

## Approach

Carry the **distinct ANDs of subarrays ending here** with their multiplicities.

## Complexity

- Time: O(30n)
- Space: O(30)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
