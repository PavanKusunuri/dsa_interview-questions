# Longest Awesome Substring

**Difficulty:** Hard · **Source:** [LeetCode 1542](https://leetcode.com/problems/find-longest-awesome-substring/)

## Problem

Find the longest substring of digits that can be rearranged into a palindrome.

## Example

```text
input:  "3242415"
output: 5
```

## Approach

Track the **parity mask** of digit counts. Two prefixes whose masks are equal, or differ in one bit, bound a valid substring; remember each mask's first position.

## Complexity

- Time: O(10 * n)
- Space: O(1024)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
