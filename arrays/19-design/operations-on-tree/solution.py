class LockingTree:
    def __init__(self, parent):
        self.parent = parent
        self.children = [[] for _ in parent]
        for i in range(1, len(parent)):
            self.children[parent[i]].append(i)
        self.holder = {}

    def lock(self, num, user):
        if num in self.holder:
            return False
        self.holder[num] = user
        return True

    def unlock(self, num, user):
        if self.holder.get(num) != user:
            return False
        del self.holder[num]
        return True

    def upgrade(self, num, user):
        node = num
        while node != -1:
            if node in self.holder:
                return False
            node = self.parent[node]
        stack, locked = [num], []
        while stack:
            node = stack.pop()
            if node in self.holder:
                locked.append(node)
            stack.extend(self.children[node])
        if not locked:
            return False
        for node in locked:
            del self.holder[node]
        self.holder[num] = user
        return True
