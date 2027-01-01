# Bulls and Cows

**Difficulty:** Medium · **Source:** [LeetCode 299](https://leetcode.com/problems/bulls-and-cows/)

## Problem

Score a guess: bulls are correct digits in the correct place; cows are correct digits in the wrong place. Return `"xAyB"`.

## Example

```text
input:  "1807", "7810"
output: "1A3B"
```

## Approach

Count bulls position by position. For the other positions, count the digits of each side; cows are the overlap of those two counts.

## Complexity

- Time: O(n)
- Space: O(1), only ten digits

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
