# Most Palindromes After Swapping

**Difficulty:** Medium · **Source:** [LeetCode 3035](https://leetcode.com/problems/maximum-palindromes-after-operations/)

## Problem

Characters can be swapped between any positions of any words. How many words can be palindromes?

## Example

```text
input:  ["abbb", "ba", "aa"]
output: 3
```

## Approach

Only the number of **matching pairs** matters. Fill the shortest words first, since they need the fewest pairs.

## Complexity

- Time: O(total length + n log n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
