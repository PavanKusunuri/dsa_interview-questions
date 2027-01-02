# Maximum Good People Based on Statements

**Difficulty:** Hard · **Source:** [LeetCode 2151](https://leetcode.com/problems/maximum-good-people-based-on-statements/)

## Problem

Most people who can be truthful given their statements about each other.

## Example

```text
input:  [[2, 1, 2], [1, 2, 2], [2, 0, 2]]
output: 2
```

## Approach

**Try every set of good people** and check that their statements agree with it.

## Complexity

- Time: O(2^n n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
