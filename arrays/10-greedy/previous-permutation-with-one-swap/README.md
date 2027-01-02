# Previous Permutation With One Swap

**Difficulty:** Medium · **Source:** [LeetCode 1053](https://leetcode.com/problems/previous-permutation-with-one-swap/)

## Problem

Largest permutation smaller than the array using one swap.

## Example

```text
input:  [3, 2, 1]
output: [3, 1, 2]
```

## Approach

Find the rightmost **descent**; swap it with the largest smaller value to its right, taking the leftmost copy.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
