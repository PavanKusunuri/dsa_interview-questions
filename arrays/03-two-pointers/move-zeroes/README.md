# Move Zeroes

**Difficulty:** Easy · **Source:** [LeetCode 283](https://leetcode.com/problems/move-zeroes/)

## Problem

Move all zeroes to the end in place, keeping the order of the rest.

## Example

```text
input:      [0, 1, 0, 3, 12]
after call: [1, 3, 12, 0, 0]
```

## Approach

**Swap each non-zero** into the next write position.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
