# Remove All Cars with Illegal Goods

**Difficulty:** Hard · **Source:** [LeetCode 2167](https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/)

## Problem

Removing a car from either end costs 1, from anywhere costs 2. Remove every `1` cheaply.

## Example

```text
input:  "1100101"
output: 5
```

## Approach

`left` is the cheapest way to clear the prefix: either pay 2 for this car, or drop the whole prefix from the end. Add the cost of cutting the remaining suffix.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
