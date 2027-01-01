# Goat Latin

**Difficulty:** Easy · **Source:** [LeetCode 824](https://leetcode.com/problems/goat-latin/)

## Problem

Transform each word: if it starts with a consonant, move that letter to the end. Append `ma`, then append `a` repeated by the word's 1-based position.

## Example

```text
input:  "I speak Goat Latin"
output: "Imaa peaksmaaa oatGmaaaa atinLmaaaaa"
```

## Approach

Direct simulation over the words.

## Complexity

- Time: O(n + w^2), where w is the number of words
- Space: O(n + w^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
