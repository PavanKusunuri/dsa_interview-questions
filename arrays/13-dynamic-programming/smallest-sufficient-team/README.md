# Smallest Sufficient Team

**Difficulty:** Hard · **Source:** [LeetCode 1125](https://leetcode.com/problems/smallest-sufficient-team/)

## Problem

Smallest team that covers every required skill.

## Example

```text
input:  ["java", "nodejs", "reactjs"], [["java"], ["nodejs"], ["nodejs", "reactjs"]]
output: [0, 2]   (other answers may also be valid)
```

## Approach

DP over **skill bitmasks**: extend each reachable set by one person and keep the smallest team.

## Complexity

- Time: O(people * 2^skills)
- Space: O(2^skills)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
