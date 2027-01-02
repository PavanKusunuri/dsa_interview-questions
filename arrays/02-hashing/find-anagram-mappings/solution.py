def anagram_mappings(nums1, nums2):
    where = {x: i for i, x in enumerate(nums2)}
    return [where[x] for x in nums1]
