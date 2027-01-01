# Make All Letter Frequencies Equal

**Difficulty:** Hard · **Source:** [LeetCode 3389](https://leetcode.com/problems/minimum-operations-to-make-character-frequencies-equal/)

## Problem

Delete, insert, or advance a letter to the next one. Make every present letter occur equally often.

## Example

```text
input:  "acab"
output: 1
```

## Approach

Fix the target frequency. DP from `z` to `a`: each letter is handled alone (delete all, or adjust to the target), or **passes its surplus** to the next letter, costing the larger of the surplus and the deficit.

## Complexity

- Time: O(26 * n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
