# Number of Atoms

**Difficulty:** Hard · **Source:** [LeetCode 726](https://leetcode.com/problems/number-of-atoms/)

## Problem

Given a chemical formula such as `K4(ON(SO3)2)2`, output each element with its total count, sorted by name.

## Example

```text
input:  "H2O"
output: "H2O"
```

## Approach

Read the formula **backwards**, keeping a stack of multipliers. A number applies to whatever comes before it: an element, or a group closed by `)`. This avoids merging maps.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
