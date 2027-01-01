# Robot Printing the Smallest String

**Difficulty:** Medium · **Source:** [LeetCode 2434](https://leetcode.com/problems/using-a-robot-to-print-the-lexicographically-smallest-string/)

## Problem

Move characters from `s` to a stack and print from the stack, producing the smallest string.

## Example

```text
input:  "zza"
output: "azz"
```

## Approach

Pop while the stack top is no bigger than the **smallest letter still remaining** in `s`.

## Complexity

- Time: O(26 * n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
