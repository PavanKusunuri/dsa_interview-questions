# Greatest Common Divisor of Strings

**Difficulty:** Easy · **Source:** [LeetCode 1071](https://leetcode.com/problems/greatest-common-divisor-of-strings/)

## Problem

A string `t` divides `s` if `s` is `t` repeated. Return the longest string dividing both inputs.

## Example

```text
input:  "ABCABC", "ABC"
output: "ABC"
```

## Approach

Both are repetitions of one block exactly when `a + b == b + a`. If so, the answer is the prefix whose length is `gcd(len(a), len(b))`; otherwise there is none.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
