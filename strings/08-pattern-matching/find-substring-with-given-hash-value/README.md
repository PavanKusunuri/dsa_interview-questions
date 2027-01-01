# Substring with a Given Hash

**Difficulty:** Hard · **Source:** [LeetCode 2156](https://leetcode.com/problems/find-substring-with-given-hash-value/)

## Problem

`hash = sum(val(c_i) * power^i) % modulo`, with `a = 1`. Return the first substring of length `k` with the given hash.

## Example

```text
input:  "leetcode", 7, 20, 2, 0
output: "ee"
```

## Approach

Roll the hash **from right to left**, which needs only multiplication, never division. The last match seen is the first in the string.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
