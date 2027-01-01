from collections import defaultdict

def find_itinerary(tickets: list[list[str]]) -> list[str]:
    graph = defaultdict(list)
    for source, destination in sorted(tickets, reverse=True):
        graph[source].append(destination)
    stack, route = ["JFK"], []
    while stack:
        while graph[stack[-1]]:
            stack.append(graph[stack[-1]].pop())
        route.append(stack.pop())
    return route[::-1]
