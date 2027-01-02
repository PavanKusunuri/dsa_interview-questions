# Maximum OR

**Difficulty:** Medium · **Source:** [LeetCode 2680](https://leetcode.com/problems/maximum-or/)

## Problem

Largest OR of the array after doubling elements at most `k` times in total.

## Example

```text
input:  [12, 9], 1
output: 30
```

## Approach

Give **all doublings to one element**; combine it with prefix and suffix ORs.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
