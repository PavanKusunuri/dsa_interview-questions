# Guess the Word

**Difficulty:** Hard · **Source:** [LeetCode 843](https://leetcode.com/problems/guess-the-word/)

## Problem

A secret word is in the list. `guess(word)` tells how many positions match. Find the secret in few guesses.

## Example

```text
input:  ["acckzz", "ccbazz", "eiowzz", "abcczz"], "acckzz"
output: "acckzz"
```

## Approach

**Minimax:** guess the word whose largest answer group is smallest, then keep only the candidates that agree with the reply. `guess_the_word` stands in for the judge so this can be tested.

## Complexity

- Time: O(n^2 * L) per guess
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
