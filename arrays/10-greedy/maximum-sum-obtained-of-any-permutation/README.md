# Maximum Sum Obtained of Any Permutation

**Difficulty:** Medium · **Source:** [LeetCode 1589](https://leetcode.com/problems/maximum-sum-obtained-of-any-permutation/)

## Problem

Order the array to maximise the total of all range requests.

## Example

```text
input:  [1, 2, 3, 4, 5], [[1, 3], [0, 1]]
output: 19
```

## Approach

Count how often each position is requested with a **difference array**, then give the largest values to the busiest positions.

## Complexity

- Time: O(n log n + m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
