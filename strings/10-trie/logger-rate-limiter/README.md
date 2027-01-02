# Logger Rate Limiter

**Difficulty:** Easy · **Source:** [LeetCode 359](https://leetcode.com/problems/logger-rate-limiter/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A message may be printed only if it was not printed in the last 10 seconds.

## Example

```text
operations: ["Logger", "should_print_message", "should_print_message", "should_print_message", "should_print_message", "should_print_message"]
arguments:  [[], [1, "foo"], [2, "bar"], [3, "foo"], [10, "foo"], [11, "foo"]]
results:    [null, true, true, false, false, true]
```

## Approach

Map each message to the next time it is allowed.

**Follow-up:** to bound memory, keep a queue of recent messages and evict those older than 10 seconds.

## Complexity

- Time: O(L) per call
- Space: O(distinct messages)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
