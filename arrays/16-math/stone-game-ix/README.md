# Stone Game IX

**Difficulty:** Medium · **Source:** [LeetCode 2029](https://leetcode.com/problems/stone-game-ix/)

## Problem

Players remove stones; whoever makes the removed sum divisible by 3 loses.

## Example

```text
input:  [2, 1]
output: true
```

## Approach

Only counts of each **remainder mod 3** matter: multiples of 3 just flip whose turn it is.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
