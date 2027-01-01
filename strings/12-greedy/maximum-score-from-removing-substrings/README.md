# Maximum Score From Removing Substrings

**Difficulty:** Medium · **Source:** [LeetCode 1717](https://leetcode.com/problems/maximum-score-from-removing-substrings/)

## Problem

Removing `ab` earns `x`, removing `ba` earns `y`. Maximise the score.

## Example

```text
input:  "cdbcbbaaabab", 4, 5
output: 19
```

## Approach

Remove the **more valuable** pair first (with a stack), then the other. Each removal of either pair uses one `a` and one `b`, so taking the richer one first never costs a removal.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
