# Most Partitions After Changing One Letter

**Difficulty:** Hard · **Source:** [LeetCode 3003](https://leetcode.com/problems/maximize-the-number-of-partitions-after-operations/)

## Problem

Repeatedly cut off the longest prefix with at most `k` distinct letters. You may first change one letter. Maximise the number of cuts.

## Example

```text
input:  "accca", 2
output: 3
```

## Approach

Scan with states `(letters in the current part, change used)` and keep the **best count** for each; a letter either joins the part or starts a new one.

## Complexity

- Time: O(n * states * 26)
- Space: O(states)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
