# Insert a Digit to Maximise the Value

**Difficulty:** Medium · **Source:** [LeetCode 1881](https://leetcode.com/problems/maximum-value-after-insertion/)

## Problem

Insert digit `x` into a number given as a string (possibly negative) to get the largest value.

## Example

```text
input:  "99", 9
output: "999"
```

## Approach

For positive numbers insert before the first **smaller** digit; for negative ones before the first **larger** digit.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
