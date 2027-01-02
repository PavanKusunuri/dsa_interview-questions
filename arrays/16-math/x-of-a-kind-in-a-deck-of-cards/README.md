# X of a Kind in a Deck of Cards

**Difficulty:** Easy · **Source:** [LeetCode 914](https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/)

## Problem

Can the cards be split into equal-sized groups (size at least 2) of one value each?

## Example

```text
input:  [1, 2, 3, 4, 4, 3, 2, 1]
output: true
```

## Approach

The **gcd of all counts** must be at least 2.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
