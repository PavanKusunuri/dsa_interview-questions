# Verify Preorder Serialization

**Difficulty:** Medium · **Source:** [LeetCode 331](https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/)

## Problem

Is `"9,3,4,#,#,..."` a valid preorder serialization, without rebuilding the tree?

## Example

```text
input:  "9,3,4,#,#,1,#,#,2,#,6,#,#"
output: true
```

## Approach

Count **open slots**. The root needs 1. Every node fills one; a non-null node opens two more. Slots must never run out early and must end at zero.

## Complexity

- Time: O(n)
- Space: O(n) for splitting

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
