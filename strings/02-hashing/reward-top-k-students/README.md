# Top K Students by Feedback

**Difficulty:** Medium · **Source:** [LeetCode 2512](https://leetcode.com/problems/reward-top-k-students/)

## Problem

Positive words add 3 points and negative words subtract 1. Return the ids of the top `k`, ties by smaller id.

## Example

```text
input:  ["smart", "brilliant", "studious"], ["not"], ["this student is studious", "the student is smart"], [1, 2], 2
output: [1, 2]
```

## Approach

Score every report, then sort by score descending and id ascending.

## Complexity

- Time: O(total words + n log n)
- Space: O(words + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
