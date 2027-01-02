# Max Chunks To Make Sorted II

**Difficulty:** Hard · **Source:** [LeetCode 768](https://leetcode.com/problems/max-chunks-to-make-sorted-ii/)

## Problem

Most chunks that can be sorted separately to sort the whole array (duplicates allowed).

## Example

```text
input:  [5, 4, 3, 2, 1]
output: 1
```

## Approach

Keep the **maximum of each chunk** on a stack; a smaller value merges every chunk whose maximum exceeds it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
