# Open the Lock

**Difficulty:** Medium · **Source:** [LeetCode 752](https://leetcode.com/problems/open-the-lock/)

## Problem

A 4-wheel lock starts at `0000`. Avoiding deadends, find the fewest single-wheel turns to reach the target.

## Example

```text
input:  ["0201", "0101", "0102", "1212", "2002"], "0202"
output: 6
```

## Approach

BFS over 10,000 states, each with 8 neighbours. Put the deadends into the visited set up front.

## Complexity

- Time: O(10^4 * 8)
- Space: O(10^4)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
