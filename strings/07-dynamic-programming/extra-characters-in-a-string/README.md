# Extra Characters in a String

**Difficulty:** Medium · **Source:** [LeetCode 2707](https://leetcode.com/problems/extra-characters-in-a-string/)

## Problem

Split `s` into non-overlapping dictionary words so that the fewest characters are left over.

## Example

```text
input:  "leetscode", ["leet", "code", "leetcode"]
output: 1
```

## Approach

`dp[i]` = fewest leftovers in the first `i` characters. Either character `i` is left over (`dp[i-1] + 1`), or a word ends here (`dp[start]`).

## Complexity

- Time: O(n^2 * L)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
