# Uncommon Words from Two Sentences

**Difficulty:** Easy · **Source:** [LeetCode 884](https://leetcode.com/problems/uncommon-words-from-two-sentences/)

## Problem

Return the words that appear exactly once across both sentences combined.

## Example

```text
input:  "this apple is sweet", "this apple is sour"
output: ["sweet", "sour"]
```

## Approach

"Exactly once in one sentence and absent from the other" is the same as "count of one overall".

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
