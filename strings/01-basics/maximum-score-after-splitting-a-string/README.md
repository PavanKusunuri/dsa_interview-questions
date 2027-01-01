# Maximum Score After Splitting

**Difficulty:** Easy · **Source:** [LeetCode 1422](https://leetcode.com/problems/maximum-score-after-splitting-a-string/)

## Problem

Split into two non-empty parts; score the zeros on the left plus the ones on the right.

## Example

```text
input:  "011101"
output: 5
```

## Approach

Start with all ones on the right and update both counts as the split moves.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
