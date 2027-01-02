# Make Costs of Paths Equal in a Binary Tree

**Difficulty:** Medium · **Source:** [LeetCode 2673](https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/)

## Problem

Fewest increments to make every root-to-leaf path cost the same.

## Example

```text
input:  7, [1, 5, 2, 2, 3, 3, 1]
output: 6
```

## Approach

Bottom up, **level each pair of siblings** and pass the larger total to the parent.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
