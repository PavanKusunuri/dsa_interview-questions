# Number of Times Binary String Is Prefix-Aligned

**Difficulty:** Medium · **Source:** [LeetCode 1375](https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/)

## Problem

Count the moments when exactly the first `i` bits have been flipped.

## Example

```text
input:  [3, 2, 4, 1, 5]
output: 2
```

## Approach

After `i` flips the prefix is full exactly when the **largest position flipped is `i`**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
