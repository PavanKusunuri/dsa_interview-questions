# Number of Boomerangs

**Difficulty:** Medium · **Source:** [LeetCode 447](https://leetcode.com/problems/number-of-boomerangs/)

## Problem

Count ordered triples where `j` and `k` are the same distance from `i`.

## Example

```text
input:  [[0, 0], [1, 0], [2, 0]]
output: 2
```

## Approach

For each centre, group the others by squared distance; a group of `m` gives **m (m - 1)** ordered pairs.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
