# Letter Counts of Shortest Supersequences

**Difficulty:** Hard · **Source:** [LeetCode 3435](https://leetcode.com/problems/frequencies-of-shortest-supersequences/)

## Problem

Every word has two letters (at most 16 distinct letters). Return the letter frequencies of all shortest common supersequences.

## Example

```text
input:  ["ab", "ba"]
output: [[1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]]
```

## Approach

Each letter appears once or twice. Choose the **fewest letters to double** so that the order constraints among the single ones have **no cycle**.

## Complexity

- Time: O(2^16 * (letters + words))
- Space: O(2^16)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
