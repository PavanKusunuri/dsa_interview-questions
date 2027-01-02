def minimum_costs(regular, express, express_cost):
    on_regular, on_express = 0, express_cost
    result = []
    for r, e in zip(regular, express):
        on_regular, on_express = (min(on_regular, on_express) + r,
                                  min(on_express, on_regular + express_cost) + e)
        result.append(min(on_regular, on_express))
    return result
