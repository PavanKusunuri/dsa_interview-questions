# To Lower Case

**Difficulty:** Easy · **Source:** [LeetCode 709](https://leetcode.com/problems/to-lower-case/)

## Problem

Convert every upper-case ASCII letter to lower case **without** the built-in method.

## Example

```text
input:  "Hello"
output: "hello"
```

## Approach

In ASCII, `'a' - 'A'` is 32. Add 32 to the code of any character between `A` and `Z`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
