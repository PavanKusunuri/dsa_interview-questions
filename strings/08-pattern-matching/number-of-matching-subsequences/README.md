# Number of Matching Subsequences

**Difficulty:** Medium · **Source:** [LeetCode 792](https://leetcode.com/problems/number-of-matching-subsequences/)

## Problem

Count the words that are subsequences of `s`.

## Example

```text
input:  "abcde", ["a", "bb", "acd", "ace"]
output: 3
```

## Approach

Process `s` once. Keep each word in a bucket keyed by the letter it is **waiting for**. On reading a letter, advance all words in that bucket.

## Complexity

- Time: O(len(s) + total word length)
- Space: O(number of words)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
