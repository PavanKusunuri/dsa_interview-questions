# Adjacent Swaps to Make a Palindrome

**Difficulty:** Hard · **Source:** [LeetCode 2193](https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/)

## Problem

The string can form a palindrome. Return the fewest adjacent swaps.

## Example

```text
input:  "aabb"
output: 2
```

## Approach

Fix the outermost pair first: move the **last match** of the first character to the end. The single unmatched character costs the distance to the middle.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
