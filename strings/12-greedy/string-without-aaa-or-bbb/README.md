# String Without AAA or BBB

**Difficulty:** Medium · **Source:** [LeetCode 984](https://leetcode.com/problems/string-without-aaa-or-bbb/)

## Problem

Build a string with exactly `a` letters `a` and `b` letters `b` with no three in a row.

## Example

```text
input:  1, 2
output: "bab"   (other answers are also valid)
```

## Approach

Write the more plentiful letter twice when it has strictly more left, otherwise once; alternate with the other.

## Complexity

- Time: O(a + b)
- Space: O(a + b)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
