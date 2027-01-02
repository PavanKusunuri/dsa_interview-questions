# Palindrome Checks on Tree Paths with Updates

**Difficulty:** Hard · **Source:** [LeetCode 3841](https://leetcode.com/problems/palindromic-path-queries-in-a-tree/)

## Problem

A tree has a letter on every node. Support changing a letter, and asking whether the letters on the path between two nodes can be rearranged into a palindrome.

## Example

```text
input:  3, [[0, 1], [1, 2]], "aac", ["query 0 2", "update 1 b", "query 0 2"]
output: [true, false]
```

## Approach

A path works if **at most one letter has an odd count**, so XOR one bit per letter. The XOR from the root to `u` and to `v`, plus the letter at their ancestor, gives the path. Changing a node affects its whole subtree, which is a range in the **Euler tour**: use a Fenwick tree. Find the ancestor with **heavy-light decomposition**.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
