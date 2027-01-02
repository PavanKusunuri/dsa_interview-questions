# Maximum XOR After Operations 

**Difficulty:** Medium · **Source:** [LeetCode 2317](https://leetcode.com/problems/maximum-xor-after-operations/)

## Problem

Largest XOR of all elements when any bits may be cleared.

## Example

```text
input:  [3, 2, 4, 6]
output: 7
```

## Approach

Every bit present somewhere can be kept exactly once, so the answer is the **OR of all values**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
