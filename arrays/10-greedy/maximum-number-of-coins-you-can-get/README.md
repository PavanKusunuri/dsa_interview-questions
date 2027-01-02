# Maximum Number of Coins You Can Get

**Difficulty:** Medium · **Source:** [LeetCode 1561](https://leetcode.com/problems/maximum-number-of-coins-you-can-get/)

## Problem

Most coins you can collect when you always get the second largest of three piles.

## Example

```text
input:  [2, 4, 1, 2, 7, 8]
output: 9
```

## Approach

Give Bob the smallest third; from the rest take **every second pile** from the top.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
