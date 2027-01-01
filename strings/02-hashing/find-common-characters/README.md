# Find Common Characters

**Difficulty:** Easy · **Source:** [LeetCode 1002](https://leetcode.com/problems/find-common-characters/)

## Problem

Return the characters present in every word, repeated as many times as they appear in all of them.

## Example

```text
input:  ["bella", "label", "roller"]
output: ["e", "l", "l"]
```

## Approach

Intersect the frequency tables: keep the minimum count of each letter.

## Complexity

- Time: O(total characters)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
