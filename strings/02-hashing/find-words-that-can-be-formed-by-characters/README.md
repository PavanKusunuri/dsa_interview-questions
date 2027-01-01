# Words Formed by Characters

**Difficulty:** Easy · **Source:** [LeetCode 1160](https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/)

## Problem

Sum the lengths of the words that can each be spelled from `chars` (each char used once per word).

## Example

```text
input:  ["cat", "bt", "hat", "tree"], "atach"
output: 6
```

## Approach

Compare every word's letter counts with the counts of `chars`.

## Complexity

- Time: O(total characters)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
