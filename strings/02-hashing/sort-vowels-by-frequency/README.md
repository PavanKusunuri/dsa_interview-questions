# Sort Vowels by Frequency

**Difficulty:** Medium · **Source:** [LeetCode 3913](https://leetcode.com/problems/sort-vowels-by-frequency/)

## Problem

Rearrange the vowels by decreasing count, ties by first appearance; consonants stay put.

## Example

```text
input:  "leetcode"
output: "leetcedo"
```

## Approach

Count in order of first appearance, sort **stably** by count and refill.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
