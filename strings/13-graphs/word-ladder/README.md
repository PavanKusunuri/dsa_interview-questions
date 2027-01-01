# Word Ladder

**Difficulty:** Hard · **Source:** [LeetCode 127](https://leetcode.com/problems/word-ladder/)

## Problem

Change one letter at a time, staying in the word list. Return the number of words in the shortest sequence, or 0.

## Example

```text
input:  "hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]
output: 5
```

## Approach

Words are nodes and one-letter changes are edges, so **BFS** finds the shortest path. Generate neighbours by trying all 26 letters at each position, and remove words once visited.

**Follow-up:** bidirectional BFS is much faster.

## Complexity

- Time: O(n * L * 26 * L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
