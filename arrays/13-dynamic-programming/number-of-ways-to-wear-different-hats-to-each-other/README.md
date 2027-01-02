# Number of Ways to Wear Different Hats to Each Other

**Difficulty:** Hard · **Source:** [LeetCode 1434](https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/)

## Problem

Count ways to give every person a different hat they like.

## Example

```text
input:  [[3, 4], [4, 5], [5]]
output: 1
```

## Approach

There are few people, so **iterate over hats** and keep a bitmask of people already served.

## Complexity

- Time: O(40 n 2^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
