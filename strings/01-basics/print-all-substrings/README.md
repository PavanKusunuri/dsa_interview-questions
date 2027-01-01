# All Substrings of a String

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

List every non-empty substring (contiguous), ordered by start index and then length.

## Example

```text
input:  "abc"
output: ["a", "ab", "abc", "b", "bc", "c"]
```

## Approach

Pick a start, then every end after it. There are `n(n+1)/2` substrings, which is why brute force over substrings costs at least O(n^2).

## Complexity

- Time: O(n^3) to copy them all
- Space: O(n^3)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
