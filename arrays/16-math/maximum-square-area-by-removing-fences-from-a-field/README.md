# Maximum Square Area by Removing Fences From a Field

**Difficulty:** Medium · **Source:** [LeetCode 2975](https://leetcode.com/problems/maximum-square-area-by-removing-fences-from-a-field/)

## Problem

Largest square field formed by removing fences.

## Example

```text
input:  4, 3, [2, 3], [2]
output: 4
```

## Approach

Collect **all distances between fences** in each direction and take the largest shared one.

## Complexity

- Time: O(h^2 + v^2)
- Space: O(h^2 + v^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
