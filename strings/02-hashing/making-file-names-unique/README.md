# Making File Names Unique

**Difficulty:** Medium · **Source:** [LeetCode 1487](https://leetcode.com/problems/making-file-names-unique/)

## Problem

Creating a name that exists appends the smallest free `(k)`. Return the names actually assigned.

## Example

```text
input:  ["pes", "fifa", "gta", "pes(2019)"]
output: ["pes", "fifa", "gta", "pes(2019)"]
```

## Approach

Remember the next suffix to try for each base name, so the search never restarts from 1.

## Complexity

- Time: O(total characters) amortised
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
