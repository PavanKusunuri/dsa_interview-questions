# Reverse Words in a String II (In Place)

**Difficulty:** Medium · **Source:** [LeetCode 186](https://leetcode.com/problems/reverse-words-in-a-string-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Reverse the order of words in a character array using O(1) extra space. Words are separated by single spaces.

## Example

```text
input:      ["t", "h", "e", " ", "s", "k", "y", " ", "i", "s"]
after call: ["i", "s", " ", "s", "k", "y", " ", "t", "h", "e"]
```

## Approach

Reverse the **whole array**, then reverse each word back.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
