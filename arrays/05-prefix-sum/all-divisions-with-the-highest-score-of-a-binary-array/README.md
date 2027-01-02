# All Divisions With the Highest Score of a Binary Array

**Difficulty:** Medium · **Source:** [LeetCode 2155](https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/)

## Problem

Split points maximising zeros on the left plus ones on the right.

## Example

```text
input:  [0, 0, 1, 0]
output: [2, 4]
```

## Approach

Start with all ones on the right and **update the score** element by element.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
