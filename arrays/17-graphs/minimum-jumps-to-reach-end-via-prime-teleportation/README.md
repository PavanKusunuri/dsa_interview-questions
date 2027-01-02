# Minimum Jumps to Reach End via Prime Teleportation

**Difficulty:** Medium · **Source:** [LeetCode 3629](https://leetcode.com/problems/minimum-jumps-to-reach-end-via-prime-teleportation/)

## Problem

Fewest jumps to the end using steps and prime teleports.

## Example

```text
input:  [1, 2, 4, 6]
output: 2
```

## Approach

**BFS**; map every prime factor to its indices and use each prime once.

## Complexity

- Time: O(V log log V + n log V)
- Space: O(V + n log V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
