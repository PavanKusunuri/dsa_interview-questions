# Number of Arithmetic Triplets

**Difficulty:** Easy · **Source:** [LeetCode 2367](https://leetcode.com/problems/number-of-arithmetic-triplets/)

## Problem

Count triples spaced exactly `diff` apart.

## Example

```text
input:  [0, 1, 4, 6, 7, 10], 3
output: 2
```

## Approach

With a set, check whether **`x + diff` and `x + 2 * diff`** exist.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
