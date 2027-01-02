# Partition Array to Minimize XOR

**Difficulty:** Medium · **Source:** [LeetCode 3599](https://leetcode.com/problems/partition-array-to-minimize-xor/)

## Problem

Split into `k` parts minimising the largest part XOR.

## Example

```text
input:  [1, 2, 3], 2
output: 1
```

## Approach

DP over the number of parts using **prefix XORs**.

## Complexity

- Time: O(n^2 k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
