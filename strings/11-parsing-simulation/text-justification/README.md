# Text Justification

**Difficulty:** Hard · **Source:** [LeetCode 68](https://leetcode.com/problems/text-justification/)

## Problem

Lay words into lines of exactly `max_width`, distributing spaces evenly (extra on the left). The last line is left-justified.

## Example

```text
input:  ["This", "is", "an", "example", "of", "text", "justification."], 16
output: ["This    is    an", "example  of text", "justification.  "]
```

## Approach

Greedily take as many words as fit. Then pad:
- Last line, or a single word: single spaces, pad on the right.
- Otherwise: `divmod(spaces, gaps)` gives the base width and how many left gaps get one more.

## Complexity

- Time: O(total characters)
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
