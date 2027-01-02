from collections import Counter

def distinct_numbers(nums, k):
    count = Counter(nums[:k])
    result = [len(count)]
    for i in range(k, len(nums)):
        count[nums[i]] += 1
        count[nums[i - k]] -= 1
        if not count[nums[i - k]]:
            del count[nums[i - k]]
        result.append(len(count))
    return result
