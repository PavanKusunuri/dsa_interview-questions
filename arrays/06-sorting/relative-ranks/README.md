# Relative Ranks

**Difficulty:** Easy · **Source:** [LeetCode 506](https://leetcode.com/problems/relative-ranks/)

## Problem

Give each athlete a medal name or placement number.

## Example

```text
input:  [5, 4, 3, 2, 1]
output: ["Gold Medal", "Silver Medal", "Bronze Medal", "4", "5"]
```

## Approach

**Sort indices by score** and write each rank back to its position.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
