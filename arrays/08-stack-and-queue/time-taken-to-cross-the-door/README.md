# Time Taken to Cross the Door

**Difficulty:** Hard · **Source:** [LeetCode 2534](https://leetcode.com/problems/time-taken-to-cross-the-door/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Person `i` arrives at `arrival[i]` wanting to enter (`0`) or exit (`1`) one door. If the door was unused, exit goes first; otherwise the direction just used goes first. Return when each person crosses.

## Example

```text
input:  [0, 1, 1, 2, 4], [0, 1, 0, 0, 1]
output: [0, 3, 1, 2, 4]
```

## Approach

**Simulate** second by second with a queue per direction.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
