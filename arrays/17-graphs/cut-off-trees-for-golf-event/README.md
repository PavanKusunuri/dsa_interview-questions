# Cut Off Trees for Golf Event

**Difficulty:** Hard · **Source:** [LeetCode 675](https://leetcode.com/problems/cut-off-trees-for-golf-event/)

## Problem

Total steps to cut every tree from shortest to tallest, starting at the top-left.

## Example

```text
input:  [[1, 2, 3], [0, 0, 4], [7, 6, 5]]
output: 6
```

## Approach

Sort the trees by height and run a **BFS between consecutive targets**.

## Complexity

- Time: O((mn)^2)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
