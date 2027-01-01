# Total Appeal of a String

**Difficulty:** Hard · **Source:** [LeetCode 2262](https://leetcode.com/problems/total-appeal-of-a-string/)

## Problem

The appeal of a string is its number of distinct characters. Sum it over all substrings.

## Example

```text
input:  "abbca"
output: 28
```

## Approach

Count each character once per substring, at its **first** occurrence inside it. Position `i` adds the substrings that start after the previous same character and end at or after `i`: `(i - last) * (n - i)`.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
