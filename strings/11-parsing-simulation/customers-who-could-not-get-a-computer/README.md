# Customers Who Could Not Get a Computer

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

A cafe has `n` computers. Each letter appears twice in the sequence: arrival then departure. Count customers who left without a computer.

## Example

```text
input:  2, "ABBAJJKZKZ"
output: 0
```

## Approach

Track who is seated. On a second appearance free the seat if they had one.

## Complexity

- Time: O(len)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
