# Maximum Performance of a Team

**Difficulty:** Hard · **Source:** [LeetCode 1383](https://leetcode.com/problems/maximum-performance-of-a-team/)

## Problem

Pick at most `k` engineers to maximise total speed times minimum efficiency.

## Example

```text
input:  6, [2, 10, 3, 1, 5, 8], [5, 4, 3, 9, 7, 2], 2
output: 60
```

## Approach

Add engineers by **falling efficiency**, keeping the `k` fastest in a min-heap.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
