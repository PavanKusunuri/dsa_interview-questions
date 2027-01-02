# Count Good Triplets in an Array

**Difficulty:** Hard · **Source:** [LeetCode 2179](https://leetcode.com/problems/count-good-triplets-in-an-array/)

## Problem

Count triples of values in the same order in both permutations.

## Example

```text
input:  [2, 0, 1, 3], [0, 1, 2, 3]
output: 1
```

## Approach

Fix the **middle value** and count compatible ones before and after with a Fenwick tree.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
