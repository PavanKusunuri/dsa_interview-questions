# Make Three Strings Equal

**Difficulty:** Easy · **Source:** [LeetCode 2937](https://leetcode.com/problems/make-three-strings-equal/)

## Problem

Delete the last character of any string (never emptying it) until all three are equal.

## Example

```text
input:  "abc", "abb", "ab"
output: 2
```

## Approach

They end as their **common prefix**; if that is empty, it is impossible.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
