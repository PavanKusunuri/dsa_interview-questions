# Print Words Vertically

**Difficulty:** Medium · **Source:** [LeetCode 1324](https://leetcode.com/problems/print-words-vertically/)

## Problem

Read the words column by column, removing trailing spaces.

## Example

```text
input:  "HOW ARE YOU"
output: ["HAY", "ORO", "WEU"]
```

## Approach

For each column index take that character from every word, or a space, then trim the right side.

## Complexity

- Time: O(words * longest)
- Space: O(words * longest)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
