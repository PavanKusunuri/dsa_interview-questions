# Z-Algorithm Pattern Search

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Return all start indices of `pattern` in `text` using the Z-function.

## Example

```text
input:  "abracadabra", "abra"
output: [0, 7]
```

## Approach

`z[i]` = length of the longest substring starting at `i` that matches the string's prefix. Compute it while reusing the rightmost match window `[left, right)`.

Apply it to `pattern + '\0' + text`: any position with `z == len(pattern)` is a match.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
