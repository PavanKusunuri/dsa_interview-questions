# Longer Run of Ones than Zeros

**Difficulty:** Easy · **Source:** [LeetCode 1869](https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/)

## Problem

Is the longest run of `1`s strictly longer than the longest run of `0`s?

## Example

```text
input:  "1101"
output: true
```

## Approach

Split on the other bit and take the longest piece.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
