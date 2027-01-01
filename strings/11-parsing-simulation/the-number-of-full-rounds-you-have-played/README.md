# Full Quarter-Hour Rounds Played

**Difficulty:** Medium · **Source:** [LeetCode 1904](https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/)

## Problem

Rounds start every 15 minutes. Count the full rounds between login and logout, possibly across midnight.

## Example

```text
input:  "09:31", "10:14"
output: 1
```

## Approach

Round the login **up** and the logout **down** to quarter hours.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
