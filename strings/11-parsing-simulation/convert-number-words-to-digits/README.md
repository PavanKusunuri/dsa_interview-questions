# Pull Digits out of Number Words

**Difficulty:** Medium · **Source:** [LeetCode 3758](https://leetcode.com/problems/convert-number-words-to-digits/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Scan left to right: wherever a word `zero` to `nine` starts, output its digit and jump past it; otherwise skip one letter.

## Example

```text
input:  "onefourthree"
output: "143"
```

## Approach

Try the ten words at each position.

## Complexity

- Time: O(10 * n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
