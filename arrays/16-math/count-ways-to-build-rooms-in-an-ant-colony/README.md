# Count Ways to Build Rooms in an Ant Colony

**Difficulty:** Hard · **Source:** [LeetCode 1916](https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/)

## Problem

Count valid orders to build rooms, each after its parent.

## Example

```text
input:  [-1, 0, 1]
output: 1
```

## Approach

For a tree the count is **n! divided by the product of all subtree sizes**.

## Complexity

- Time: O(n + log p)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
