# Accounts Merge

**Difficulty:** Medium · **Source:** [LeetCode 721](https://leetcode.com/problems/accounts-merge/)

## Problem

Merge accounts that share any email. Output the name followed by the sorted emails.

## Example

```text
input:  [["John", "a@m.com", "b@m.com"], ["John", "b@m.com", "c@m.com"], ["Mary", "m@m.com"], ["John", "j@m.com"]]
output: [["John", "a@m.com", "b@m.com", "c@m.com"], ["Mary", "m@m.com"], ["John", "j@m.com"]]
```

## Approach

**Union-Find** over emails: union all emails within one account. Then group emails by their root. Names alone never justify merging.

## Complexity

- Time: O(N log N)
- Space: O(N)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
