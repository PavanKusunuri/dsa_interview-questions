# Seconds to Move All Ones Forward

**Difficulty:** Medium · **Source:** [LeetCode 2380](https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/)

## Problem

Each second every `01` becomes `10` at once. How long until none is left?

## Example

```text
input:  "0110101"
output: 4
```

## Approach

Each `1` needs as many seconds as there are zeros before it, but also **at least one more** than the `1` ahead of it.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
