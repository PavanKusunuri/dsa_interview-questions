# Rabin-Karp Pattern Search

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Return all start indices of `pattern` in `text` using a rolling hash.

## Example

```text
input:  "abracadabra", "abra"
output: [0, 7]
```

## Approach

Hash the pattern and each window of the same length. The window hash updates in O(1): remove the leading character's contribution, shift, add the new one. **Verify on a hash match**, because collisions are possible.

The same rolling hash powers duplicate-substring and repeated-sequence problems.

## Complexity

- Time: O(n + m) expected, O(n * m) worst case
- Space: O(1) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
