# Words You Can Type with Broken Keys

**Difficulty:** Easy · **Source:** [LeetCode 1935](https://leetcode.com/problems/maximum-number-of-words-you-can-type/)

## Problem

Count the words that use none of the broken letters.

## Example

```text
input:  "hello world", "ad"
output: 1
```

## Approach

Put the broken letters in a set and test each word.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
