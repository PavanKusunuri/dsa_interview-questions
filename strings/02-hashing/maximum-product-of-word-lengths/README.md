# Maximum Product of Word Lengths

**Difficulty:** Medium · **Source:** [LeetCode 318](https://leetcode.com/problems/maximum-product-of-word-lengths/)

## Problem

Find the largest `len(a) * len(b)` over pairs of words that share no letters.

## Example

```text
input:  ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"]
output: 16
```

## Approach

Represent each word's letters as a **26-bit mask**. Two words are disjoint when `maskA & maskB == 0`, which makes the pair test O(1).

## Complexity

- Time: O(total characters + n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
