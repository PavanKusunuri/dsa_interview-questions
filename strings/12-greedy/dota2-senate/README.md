# Dota2 Senate

**Difficulty:** Medium · **Source:** [LeetCode 649](https://leetcode.com/problems/dota2-senate/)

## Problem

Senators act in order; each bans an opponent. Which party (`Radiant` or `Dire`) wins?

## Example

```text
input:  "RD"
output: "Radiant"
```

## Approach

Greedy: ban the **next** opposing senator. Keep a queue of positions per party; the earlier one wins the exchange and re-queues at `position + n`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
