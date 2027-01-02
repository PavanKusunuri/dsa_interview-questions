# Minimize the Total Price of the Trips

**Difficulty:** Hard · **Source:** [LeetCode 2646](https://leetcode.com/problems/minimize-the-total-price-of-the-trips/)

## Problem

Cheapest total for all trips after halving the price of some non-adjacent nodes.

## Example

```text
input:  4, [[0, 1], [1, 2], [1, 3]], [2, 2, 10, 6], [[0, 3], [2, 1], [2, 3]]
output: 23
```

## Approach

**Count how often each node is used**, then do a halve-or-not DP on the tree.

## Complexity

- Time: O(n * trips)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
