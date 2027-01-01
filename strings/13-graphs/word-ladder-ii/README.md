# Word Ladder II

**Difficulty:** Hard · **Source:** [LeetCode 126](https://leetcode.com/problems/word-ladder-ii/)

## Problem

Return **all** shortest transformation sequences.

## Example

```text
input:  "hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]
output: [["hit", "hot", "dot", "dog", "cog"], ["hit", "hot", "lot", "log", "cog"]]
```

## Approach

Two phases:
1. BFS level by level, recording each word's parents from the previous level. Remove a whole level from the pool only after processing it.
2. DFS from the end word back through the parents to list the paths.

## Complexity

- Time: O(n * L * 26 * L) plus the size of the output
- Space: O(n * L) plus the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
