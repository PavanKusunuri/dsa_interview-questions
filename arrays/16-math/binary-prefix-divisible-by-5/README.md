# Binary Prefix Divisible By 5

**Difficulty:** Easy · **Source:** [LeetCode 1018](https://leetcode.com/problems/binary-prefix-divisible-by-5/)

## Problem

For each binary prefix, is its value divisible by 5?

## Example

```text
input:  [0, 1, 1]
output: [true, false, false]
```

## Approach

Keep only the **value modulo 5**.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
