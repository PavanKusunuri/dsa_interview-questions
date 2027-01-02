# Word Squares from Four Words

**Difficulty:** Medium · **Source:** [LeetCode 3799](https://leetcode.com/problems/word-squares-ii/)

## Problem

Pick 4 distinct four-letter words as the top row, left column, right column and bottom row of a square so the four corners match. List every choice in sorted order.

## Example

```text
input:  ["able", "area", "echo", "also"]
output: [["able", "area", "echo", "also"], ["area", "able", "also", "echo"]]
```

## Approach

There are at most 15 words, so try every **ordered choice of four** from the sorted list and check the corners. The output then comes out already sorted.

## Complexity

- Time: O(n^4)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
