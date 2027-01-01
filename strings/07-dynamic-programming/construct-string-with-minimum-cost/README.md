# Cheapest Way to Build a Target from Words

**Difficulty:** Hard · **Source:** [LeetCode 3213](https://leetcode.com/problems/construct-string-with-minimum-cost/)

## Problem

Concatenate words (reusable, each with a cost) to form `target`. Return the minimum cost, or -1.

## Example

```text
input:  "abcdef", ["abdef", "abc", "d", "def", "ef"], [100, 1, 1, 10, 5]
output: 7
```

## Approach

DP over prefixes. Group by **distinct word length**: since the lengths add up to at most the total size, there are only about `sqrt(total)` of them to try at each position.

## Complexity

- Time: O(n * sqrt(W)) lookups
- Space: O(n + W)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
