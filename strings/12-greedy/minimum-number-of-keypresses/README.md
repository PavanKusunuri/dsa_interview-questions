# Fewest Key Presses on Nine Buttons

**Difficulty:** Medium · **Source:** [LeetCode 2268](https://leetcode.com/problems/minimum-number-of-keypresses/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Assign the 26 letters to 9 buttons, three per button, to type `s` with the fewest presses.

## Example

```text
input:  "apple"
output: 5
```

## Approach

The 9 **most frequent** letters take 1 press, the next 9 take 2, the rest 3.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
