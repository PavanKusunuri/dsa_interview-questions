# Encrypt and Decrypt Strings

**Difficulty:** Hard · **Source:** [LeetCode 2227](https://leetcode.com/problems/encrypt-and-decrypt-strings/)

## Problem

Each key letter encrypts to a two-letter value. Decryption counts dictionary words that encrypt to the given text.

## Example

```text
operations: ["Encrypter", "encrypt", "decrypt"]
arguments:  [[["a", "b", "c", "d"], ["ei", "zf", "ei", "am"], ["abcd", "acbd", "adbc", "badc", "dacb", "cadb", "cbda", "abad"]], ["abcd"], ["eizfeiam"]]
results:    [null, "eizfeiam", 2]
```

## Approach

Encrypt the whole **dictionary once** and count the results, so decrypting is a lookup.

## Complexity

- Time: O(total dictionary length) to build, O(L) per call
- Space: O(total dictionary length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
