# Valid Shuffle of Two Strings

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Is `result` an anagram-style shuffle of the characters of `first` and `second` combined? Order does not need to be preserved.

## Example

```text
input:  "XY", "12", "X1Y2"
output: true
```

## Approach

The lengths must add up and the sorted characters must match.

If the interviewer requires each string's **order** to be preserved, that is [Interleaving String](../../07-dynamic-programming/interleaving-string/README.md).

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
