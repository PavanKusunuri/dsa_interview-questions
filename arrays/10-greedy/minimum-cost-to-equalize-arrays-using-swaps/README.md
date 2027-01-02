# Minimum Cost to Equalize Arrays Using Swaps

**Difficulty:** Medium · **Source:** [LeetCode 3868](https://leetcode.com/problems/minimum-cost-to-equalize-arrays-using-swaps/)

## Problem

Fewest cross swaps that make two arrays identical as multisets.

## Example

```text
input:  [10, 20], [20, 10]
output: 0
```

## Approach

Every value needs an even total; move **half of each surplus** across.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
