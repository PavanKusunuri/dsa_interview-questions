# Next Beautiful String

**Difficulty:** Hard · **Source:** [LeetCode 2663](https://leetcode.com/problems/lexicographically-smallest-beautiful-string/)

## Problem

A string over the first `k` letters is beautiful with no palindrome of length 2 or more. Return the next one after `s`, or `""`.

## Example

```text
input:  "abcz", 26
output: "abda"
```

## Approach

Increase the rightmost position that can take a larger letter **different from the two before it**, then fill the rest with the smallest allowed letters.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
