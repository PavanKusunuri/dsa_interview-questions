# Last Stone Weight II

**Difficulty:** Medium · **Source:** [LeetCode 1049](https://leetcode.com/problems/last-stone-weight-ii/)

## Problem

Smallest possible weight left after smashing stones in any order.

## Example

```text
input:  [2, 7, 4, 1, 8, 1]
output: 1
```

## Approach

Equivalent to splitting the stones into **two groups as equal as possible**: a subset-sum.

## Complexity

- Time: O(n * sum)
- Space: O(sum)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
