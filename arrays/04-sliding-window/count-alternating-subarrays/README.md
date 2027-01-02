# Count Alternating Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 3101](https://leetcode.com/problems/count-alternating-subarrays/)

## Problem

Count subarrays in which neighbours always differ.

## Example

```text
input:  [0, 1, 1, 1]
output: 5
```

## Approach

Each position adds the **length of the alternating run** ending there.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
