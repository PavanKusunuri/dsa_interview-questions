# Fraction Addition and Subtraction

**Difficulty:** Medium · **Source:** [LeetCode 592](https://leetcode.com/problems/fraction-addition-and-subtraction/)

## Problem

Evaluate a string such as `-1/2+1/2+1/3` and return an irreducible fraction.

## Example

```text
input:  "-1/2+1/2"
output: "0/1"
```

## Approach

Extract each signed fraction, add with cross-multiplication, and reduce by the gcd after every step to keep numbers small.

## Complexity

- Time: O(n log)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
