from collections import defaultdict

def kill_process(pid, ppid, kill):
    children = defaultdict(list)
    for child, parent in zip(pid, ppid):
        children[parent].append(child)
    killed = [kill]
    for process in killed:
        killed += children[process]
    return killed
