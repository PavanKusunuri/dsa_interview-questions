# Count Possible Text Messages

**Difficulty:** Medium · **Source:** [LeetCode 2266](https://leetcode.com/problems/count-number-of-texts/)

## Problem

Old phone keys were pressed to type text. Count the messages that give this key sequence, modulo 1e9+7.

## Example

```text
input:  "22233"
output: 8
```

## Approach

Climbing-stairs DP: the last letter uses up to 3 equal presses, or 4 for keys 7 and 9.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
