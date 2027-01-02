class MyHashMap:
    def __init__(self):
        self.buckets = [[] for _ in range(1009)]

    def _find(self, key):
        bucket = self.buckets[key % 1009]
        return bucket, next((i for i, (k, _) in enumerate(bucket) if k == key), -1)

    def put(self, key, value):
        bucket, i = self._find(key)
        if i < 0:
            bucket.append((key, value))
        else:
            bucket[i] = (key, value)

    def get(self, key):
        bucket, i = self._find(key)
        return -1 if i < 0 else bucket[i][1]

    def remove(self, key):
        bucket, i = self._find(key)
        if i >= 0:
            bucket.pop(i)
