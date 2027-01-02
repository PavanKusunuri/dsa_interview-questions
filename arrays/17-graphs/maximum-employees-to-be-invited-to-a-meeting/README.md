# Maximum Employees to Be Invited to a Meeting

**Difficulty:** Hard · **Source:** [LeetCode 2127](https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/)

## Problem

Most guests at a round table where each sits next to their favourite.

## Example

```text
input:  [2, 2, 1, 2]
output: 3
```

## Approach

Either **one long cycle**, or all mutual pairs together with their longest incoming chains.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
