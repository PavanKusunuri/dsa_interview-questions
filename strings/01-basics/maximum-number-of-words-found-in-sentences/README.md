# Most Words in a Sentence

**Difficulty:** Easy · **Source:** [LeetCode 2114](https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/)

## Problem

Return the largest word count among the sentences.

## Example

```text
input:  ["alice and bob love leetcode", "i think so too", "this is great thanks very much"]
output: 6
```

## Approach

Words are separated by single spaces, so count spaces and add one.

## Complexity

- Time: O(total length)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
