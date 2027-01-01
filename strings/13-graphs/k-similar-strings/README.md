# K-Similar Strings

**Difficulty:** Hard · **Source:** [LeetCode 854](https://leetcode.com/problems/k-similar-strings/)

## Problem

Find the fewest swaps that turn `s1` into its anagram `s2`.

## Example

```text
input:  "ab", "ba"
output: 1
```

## Approach

BFS over strings, pruned hard: at the **first** mismatched position, only consider swaps that put the correct letter there (and come from a position that is itself wrong).

## Complexity

- Time: Exponential worst case; fast for length 20
- Space: O(number of states)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
