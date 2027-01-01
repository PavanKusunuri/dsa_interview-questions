# Brace Expansion II

**Difficulty:** Hard · **Source:** [LeetCode 1096](https://leetcode.com/problems/brace-expansion-ii/)

## Problem

Commas mean union and writing things side by side means concatenation, with nested braces. Return the sorted set of words.

## Example

```text
input:  "{a,b}{c,{d,e}}"
output: ["ac", "ad", "ae", "bc", "bd", "be"]
```

## Approach

**Recursive descent:** `expr` is a union of `term`s, a `term` is a product of factors, and a factor is a letter or a braced `expr`.

## Complexity

- Time: exponential in the output size
- Space: O(output)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
