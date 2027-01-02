# Most Frequent IDs

**Difficulty:** Medium · **Source:** [LeetCode 3092](https://leetcode.com/problems/most-frequent-ids/)

## Problem

Highest frequency after each batch of additions and removals.

## Example

```text
input:  [2, 3, 2, 1], [3, 2, -3, 1]
output: [3, 3, 2, 2]
```

## Approach

**Max-heap with lazy deletion** of outdated counts.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
