# Table of Food Orders

**Difficulty:** Medium · **Source:** [LeetCode 1418](https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/)

## Problem

Turn `[customer, table, item]` orders into a grid of counts: foods alphabetically, tables numerically.

## Example

```text
input:  [["David", "3", "Ceviche"], ["Corina", "10", "Beef Burrito"], ["David", "3", "Fried Chicken"], ["Carla", "5", "Water"], ["Carla", "5", "Ceviche"], ["Rous", "...
output: [["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"], ["3", "0", "2", "1", "0"], ["5", "0", "1", "0", "1"], ["10", "1", "0", "0", "0"]]
```

## Approach

Count per table, collect all food names, then emit the header and sorted rows.

## Complexity

- Time: O(n + t * f + sorting)
- Space: O(t * f)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
