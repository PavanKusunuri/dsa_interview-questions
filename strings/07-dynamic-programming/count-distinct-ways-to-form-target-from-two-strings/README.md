# Ways to Interleave a Target from Two Words

**Difficulty:** Hard · **Source:** [LeetCode 3981](https://leetcode.com/problems/count-distinct-ways-to-form-target-from-two-strings/)

## Problem

Form `target` by taking characters from two words, keeping the order within each, and using both at least once. Count the ways modulo 1e9+7.

## Example

```text
input:  "abc", "bac", "abc"
output: 5
```

## Approach

`ways[i][j]` counts the ways to build the current prefix using only the first `i` letters of `word1` and `j` of `word2`. The next target letter comes from one of the two words, so keep **running sums** along rows and columns. Finally subtract the ways that used only one word.

## Complexity

- Time: O(t * m * n)
- Space: O(m * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
