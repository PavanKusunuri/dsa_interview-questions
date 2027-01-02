# Find the Minimum Amount of Time to Brew Potions

**Difficulty:** Medium · **Source:** [LeetCode 3494](https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/)

## Problem

Earliest finish when every potion passes the wizards without waiting.

## Example

```text
input:  [1, 5, 2, 4], [5, 1, 4, 2]
output: 110
```

## Approach

Each potion starts as late as the **tightest wizard** requires after the previous potion.

## Complexity

- Time: O(nm)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
