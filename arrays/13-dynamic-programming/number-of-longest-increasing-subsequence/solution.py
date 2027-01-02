def find_number_of_l_i_s(nums: list[int]) -> int:
    n = len(nums)
    length, ways = [1] * n, [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                if length[j] + 1 > length[i]:
                    length[i], ways[i] = length[j] + 1, ways[j]
                elif length[j] + 1 == length[i]:
                    ways[i] += ways[j]
    longest = max(length)
    return sum(w for size, w in zip(length, ways) if size == longest)
