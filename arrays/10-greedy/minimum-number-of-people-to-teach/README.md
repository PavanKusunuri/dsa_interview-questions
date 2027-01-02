# Minimum Number of People to Teach

**Difficulty:** Medium · **Source:** [LeetCode 1733](https://leetcode.com/problems/minimum-number-of-people-to-teach/)

## Problem

Fewest users to teach one language so that every pair of friends can talk.

## Example

```text
input:  2, [[1], [2], [1, 2]], [[1, 2], [1, 3], [2, 3]]
output: 1
```

## Approach

Only friends **with no shared language** matter: teach them the language most of them already know.

## Complexity

- Time: O(friendships * n + users * n)
- Space: O(users)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
