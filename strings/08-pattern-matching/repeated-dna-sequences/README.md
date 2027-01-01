# Repeated DNA Sequences

**Difficulty:** Medium · **Source:** [LeetCode 187](https://leetcode.com/problems/repeated-dna-sequences/)

## Problem

Return every 10-letter sequence that occurs more than once in a DNA string.

## Example

```text
input:  "AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT"
output: ["AAAAACCCCC", "CCCCCAAAAA"]
```

## Approach

Keep two sets: sequences seen, and sequences seen again.

**Follow-up:** encode each letter in 2 bits, so a window is a 20-bit integer updated in O(1).

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
