# Maximum Number of Distinct Elements After Operations

**Difficulty:** Medium · **Source:** [LeetCode 3397](https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/)

## Problem

Most distinct values after shifting each element by at most `k`.

## Example

```text
input:  [1, 2, 2, 3, 3, 4], 2
output: 6
```

## Approach

Sort, and give each element the **smallest unused value** it can reach.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
