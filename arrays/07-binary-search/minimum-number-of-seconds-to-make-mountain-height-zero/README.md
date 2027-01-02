# Minimum Number of Seconds to Make Mountain Height Zero

**Difficulty:** Medium · **Source:** [LeetCode 3296](https://leetcode.com/problems/minimum-number-of-seconds-to-make-mountain-height-zero/)

## Problem

Fewest seconds for workers to lower a mountain together.

## Example

```text
input:  4, [2, 1, 1]
output: 3
```

## Approach

**Binary search the time**; a worker manages the largest `x` with `t * x(x+1)/2 <= T`.

## Complexity

- Time: O(w log(max time))
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
