# Elements in Array After Removing and Replacing Elements

**Difficulty:** Medium · **Source:** [LeetCode 2113](https://leetcode.com/problems/elements-in-array-after-removing-and-replacing-elements/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each minute the leftmost element is removed until the array is empty, then they return one per minute in the same order, forever. Answer queries `[time, index]` with the element there, or `-1`.

## Example

```text
input:  [0, 1, 2], [[0, 2], [2, 0], [3, 2], [5, 0]]
output: [2, 2, -1, 0]
```

## Approach

The pattern repeats every `2n` minutes, so **compute the position directly**.

## Complexity

- Time: O(q)
- Space: O(1) extra

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
