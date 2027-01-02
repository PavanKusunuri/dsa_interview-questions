# Bricks Falling When Hit

**Difficulty:** Hard · **Source:** [LeetCode 803](https://leetcode.com/problems/bricks-falling-when-hit/)

## Problem

After each brick is erased, how many bricks fall?

## Example

```text
input:  [[1, 0, 0, 0], [1, 1, 1, 0]], [[1, 0]]
output: [2]
```

## Approach

Go **backwards**: remove all hit bricks, then add them back with union-find. The growth of the group touching the roof is what fell.

## Complexity

- Time: O((mn + hits) α)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
