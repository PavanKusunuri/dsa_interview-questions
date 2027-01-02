# Maximum Points After Enemy Battles

**Difficulty:** Medium · **Source:** [LeetCode 3207](https://leetcode.com/problems/maximum-points-after-enemy-battles/)

## Problem

Most points when defeating the weakest enemy repeatedly and absorbing the others.

## Example

```text
input:  [3, 2, 2], 2
output: 3
```

## Approach

Only the **weakest enemy is ever fought**; absorb all the rest.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
