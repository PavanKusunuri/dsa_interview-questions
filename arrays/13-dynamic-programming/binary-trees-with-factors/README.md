# Binary Trees With Factors

**Difficulty:** Medium · **Source:** [LeetCode 823](https://leetcode.com/problems/binary-trees-with-factors/)

## Problem

Count binary trees in which each parent is the product of its children.

## Example

```text
input:  [2, 4]
output: 3
```

## Approach

Process values ascending: trees for a root are the sum over **factor pairs** of the product of their counts.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
