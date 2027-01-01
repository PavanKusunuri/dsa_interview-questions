# Basic Calculator IV

**Difficulty:** Hard · **Source:** [LeetCode 770](https://leetcode.com/problems/basic-calculator-iv/)

## Problem

Simplify an algebraic expression with `+ - *` and brackets after substituting the known variables. Return the terms, highest degree first, then alphabetically.

## Example

```text
input:  "e + 8 - a + 5", ["e"], [1]
output: ["-1*a", "14"]
```

## Approach

Represent a polynomial as a map from **sorted variable tuple** to coefficient. Parse with the usual expression/term/factor recursion, adding and multiplying maps.

## Complexity

- Time: exponential in the worst case from expanding products
- Space: O(number of terms)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
