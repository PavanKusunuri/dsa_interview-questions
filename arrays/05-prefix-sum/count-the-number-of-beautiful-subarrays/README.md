# Count the Number of Beautiful Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 2588](https://leetcode.com/problems/count-the-number-of-beautiful-subarrays/)

## Problem

Count subarrays where every bit appears an even number of times.

## Example

```text
input:  [4, 3, 1, 2, 4]
output: 2
```

## Approach

Such a subarray has XOR zero: count **equal prefix XORs**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
