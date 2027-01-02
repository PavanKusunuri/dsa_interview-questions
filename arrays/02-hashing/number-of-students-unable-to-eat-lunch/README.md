# Number of Students Unable to Eat Lunch

**Difficulty:** Easy · **Source:** [LeetCode 1700](https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/)

## Problem

How many students are left unable to eat from the sandwich stack?

## Example

```text
input:  [1, 1, 0, 0], [0, 1, 0, 1]
output: 0
```

## Approach

Queue order does not matter; stop at the first sandwich **nobody left wants**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
