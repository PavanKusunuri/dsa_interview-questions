# Beautiful Arrangement

**Difficulty:** Medium · **Source:** [LeetCode 526](https://leetcode.com/problems/beautiful-arrangement/)

## Problem

Count permutations of `1..n` where each value and its position divide one way or the other.

## Example

```text
input:  2
output: 2
```

## Approach

DP over the **bitmask of used numbers**; the next position is the count of bits set.

## Complexity

- Time: O(n 2^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
