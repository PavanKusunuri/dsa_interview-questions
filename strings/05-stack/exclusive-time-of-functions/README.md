# Exclusive Time of Functions

**Difficulty:** Medium · **Source:** [LeetCode 636](https://leetcode.com/problems/exclusive-time-of-functions/)

## Problem

Logs are `"id:start|end:timestamp"` for nested calls on one CPU. Return each function's own running time.

## Example

```text
input:  2, ["0:start:0", "1:start:2", "1:end:5", "0:end:6"]
output: [3, 4]
```

## Approach

The stack top is the function currently running. At every event, credit it the time since the previous event. An `end` timestamp includes that whole unit, so the next interval starts at `time + 1`.

## Complexity

- Time: O(m) log entries
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
