# Candy

**Difficulty:** Hard · **Source:** [LeetCode 135](https://leetcode.com/problems/candy/)

## Problem

Give each child at least one candy, and more than a lower-rated neighbour. Minimise the total.

## Example

```text
input:  [1, 0, 2]
output: 5
```

## Approach

One pass **left to right** satisfies left neighbours; a pass **right to left** satisfies right ones, keeping the larger value.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
