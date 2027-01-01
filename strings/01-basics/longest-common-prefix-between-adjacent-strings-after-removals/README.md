# Best Neighbour Prefix after Removing a Word

**Difficulty:** Medium · **Source:** [LeetCode 3598](https://leetcode.com/problems/longest-common-prefix-between-adjacent-strings-after-removals/)

## Problem

For each removed index, find the longest common prefix among the remaining adjacent pairs.

## Example

```text
input:  ["jump", "run", "run", "jump", "run"]
output: [3, 0, 0, 3, 3]
```

## Approach

Precompute each pair's prefix length with **prefix and suffix maxima**, then add the one new pair formed around the gap.

## Complexity

- Time: O(total length)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
