# House Robber V

**Difficulty:** Medium · **Source:** [LeetCode 3840](https://leetcode.com/problems/house-robber-v/)

## Problem

Most money when adjacent houses of the same colour cannot both be robbed.

## Example

```text
input:  [1, 4, 3, 5], [1, 1, 2, 2]
output: 9
```

## Approach

House robber with two states; the **skip is only forced when colours match**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
