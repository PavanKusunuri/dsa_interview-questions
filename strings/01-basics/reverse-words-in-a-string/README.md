# Reverse Words in a String

**Difficulty:** Medium · **Source:** [LeetCode 151](https://leetcode.com/problems/reverse-words-in-a-string/)

## Problem

Reverse the order of the words in `s`. The input may have leading, trailing or repeated spaces; the output must have single spaces only.

## Example

```text
input:  "the sky is blue"
output: "blue is sky the"
```

## Approach

Split into words (dropping empty pieces), reverse the list, join with one space.

**Follow-up (O(1) extra space, mutable string):** reverse the whole character array, then reverse each word back, then squeeze the extra spaces.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
