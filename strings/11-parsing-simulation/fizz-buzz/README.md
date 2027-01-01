# Fizz Buzz

**Difficulty:** Easy · **Source:** [LeetCode 412](https://leetcode.com/problems/fizz-buzz/)

## Problem

For 1..n output `Fizz` for multiples of 3, `Buzz` for 5, `FizzBuzz` for both, else the number.

## Example

```text
input:  5
output: ["1", "2", "Fizz", "4", "Buzz"]
```

## Approach

Build each entry by concatenating the parts that apply; no separate "15" case is needed and adding rules stays easy.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
