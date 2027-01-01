# Maximum Odd Binary Number

**Difficulty:** Easy · **Source:** [LeetCode 2864](https://leetcode.com/problems/maximum-odd-binary-number/)

## Problem

Rearrange the bits into the largest odd number. There is at least one `1`.

## Example

```text
input:  "010"
output: "001"
```

## Approach

One `1` must go last; all other ones go first.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
