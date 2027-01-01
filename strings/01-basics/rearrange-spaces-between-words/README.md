# Rearrange Spaces Between Words

**Difficulty:** Easy · **Source:** [LeetCode 1592](https://leetcode.com/problems/rearrange-spaces-between-words/)

## Problem

Spread all spaces evenly between the words and put any remainder at the end.

## Example

```text
input:  "  this   is  a sentence "
output: "this   is   a   sentence"
```

## Approach

Count spaces and words, then divide. A single word gets all spaces after it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
