# Tweet Counts per Frequency

**Difficulty:** Medium · **Source:** [LeetCode 1348](https://leetcode.com/problems/tweet-counts-per-frequency/)

## Problem

Record tweet times and report counts in each minute, hour or day bucket of a time range.

## Example

```text
operations: ["TweetCounts", "record_tweet", "record_tweet", "record_tweet", "get_tweet_counts_per_frequency", "get_tweet_counts_per_frequency", "record_tweet", "get_twee...
arguments:  [[], ["tweet3", 0], ["tweet3", 60], ["tweet3", 10], ["minute", "tweet3", 0, 59], ["minute", "tweet3", 0, 60], ["tweet3", 120], ["hour", "tweet3", 0, 210]]
results:    [null, null, null, null, [2], [2, 1], null, [4]]
```

## Approach

Keep each name's times **sorted**; a bucket's count is the difference of two binary searches.

## Complexity

- Time: O(n) insert, O(buckets * log n) query
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
