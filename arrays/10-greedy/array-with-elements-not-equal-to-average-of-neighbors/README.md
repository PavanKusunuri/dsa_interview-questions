# Array With Elements Not Equal to Average of Neighbors

**Difficulty:** Medium · **Source:** [LeetCode 1968](https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/)

## Problem

Rearrange so no element is the average of its two neighbours.

## Example

```text
input:  [1, 2, 3, 4, 5]
output: [1, 4, 2, 5, 3]
```

## Approach

Put the smaller half in the even positions and the larger half in the odd ones, so every element is a **local minimum or maximum**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
