# Find the Difference

**Difficulty:** Easy · **Source:** [LeetCode 389](https://leetcode.com/problems/find-the-difference/)

## Problem

`t` is `s` shuffled with one extra letter added. Find that letter.

## Example

```text
input:  "abcd", "abcde"
output: "e"
```

## Approach

XOR every character code together. Pairs cancel, leaving only the added one.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
