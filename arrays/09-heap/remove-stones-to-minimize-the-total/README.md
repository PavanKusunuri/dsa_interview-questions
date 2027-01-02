# Remove Stones to Minimize the Total

**Difficulty:** Medium · **Source:** [LeetCode 1962](https://leetcode.com/problems/remove-stones-to-minimize-the-total/)

## Problem

Halve a pile `k` times to leave as few stones as possible.

## Example

```text
input:  [5, 4, 9], 2
output: 12
```

## Approach

Always halve the **largest pile**, using a max-heap.

## Complexity

- Time: O((n + k) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
