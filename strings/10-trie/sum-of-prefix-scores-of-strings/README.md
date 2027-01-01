# Sum of Prefix Scores

**Difficulty:** Hard · **Source:** [LeetCode 2416](https://leetcode.com/problems/sum-of-prefix-scores-of-strings/)

## Problem

A prefix scores the number of words that start with it. For each word, total the scores of its non-empty prefixes.

## Example

```text
input:  ["abc", "ab", "bc", "b"]
output: [5, 4, 3, 2]
```

## Approach

A **trie** that counts how many words pass through each node; walk each word again and add the counts.

## Complexity

- Time: O(total length)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
