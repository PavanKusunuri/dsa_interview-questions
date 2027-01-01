# Cricket Score Validator

**Difficulty:** Easy · **Source:** [LeetCode 3921](https://leetcode.com/problems/score-validator/)

## Problem

Runs add to the score, `W` is a wicket, `WD` and `NB` add one. Stop after the tenth wicket.

## Example

```text
input:  ["1", "4", "W", "6", "WD"]
output: [12, 1]
```

## Approach

Simulate event by event.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
