# Length of Last Word

**Difficulty:** Easy · **Source:** [LeetCode 58](https://leetcode.com/problems/length-of-last-word/)

## Problem

Return the length of the last word in `s`. Words are separated by spaces, and there is at least one word.

## Example

```text
input:  "Hello World"
output: 5
```

## Approach

Scan from the end: skip trailing spaces, then count until the next space. This avoids splitting the whole string.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
