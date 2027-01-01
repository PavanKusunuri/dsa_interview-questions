# Longest Path with Different Neighbours

**Difficulty:** Hard · **Source:** [LeetCode 2246](https://leetcode.com/problems/longest-path-with-different-adjacent-characters/)

## Problem

In a tree with a letter on each node, find the longest path where adjacent letters differ.

## Example

```text
input:  [-1, 0, 0, 1, 1, 2], "abacbe"
output: 3
```

## Approach

Process children before parents. At each node join the **two longest** child chains that start with a different letter.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
