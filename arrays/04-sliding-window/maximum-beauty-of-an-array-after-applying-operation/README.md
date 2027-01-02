# Maximum Beauty of an Array After Applying Operation

**Difficulty:** Medium · **Source:** [LeetCode 2779](https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/)

## Problem

Most elements that can be made equal by moving each at most `k`.

## Example

```text
input:  [4, 6, 1, 2], 2
output: 3
```

## Approach

Sort; find the largest window whose **spread is at most `2k`**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
