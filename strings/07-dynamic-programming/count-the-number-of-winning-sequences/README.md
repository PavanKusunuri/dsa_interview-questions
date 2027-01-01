# Count Winning Sequences

**Difficulty:** Hard · **Source:** [LeetCode 3320](https://leetcode.com/problems/count-the-number-of-winning-sequences/)

## Problem

Fire `F` beats Earth `E`, Water `W` beats Fire, Earth beats Water. Count Bob's sequences, never repeating a creature twice in a row, that outscore Alice.

## Example

```text
input:  "FFF"
output: 3
```

## Approach

DP over `(score difference, last creature)`.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
