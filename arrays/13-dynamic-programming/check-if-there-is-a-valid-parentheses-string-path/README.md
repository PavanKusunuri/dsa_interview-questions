#  Check if There Is a Valid Parentheses String Path

**Difficulty:** Hard · **Source:** [LeetCode 2267](https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/)

## Problem

Is there a right-and-down path spelling a valid parentheses string?

## Example

```text
input:  [["(", "(", "("], [")", "(", ")"], ["(", "(", ")"], ["(", "(", ")"]]
output: true
```

## Approach

For each cell keep the **set of reachable balances as bits**; shifting adds or removes one.

## Complexity

- Time: O(mn (m + n) / word)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
