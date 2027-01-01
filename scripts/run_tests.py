#!/usr/bin/env python3
"""Run every Python solution against its tests.json.

Usage:
    python3 scripts/run_tests.py            # all problems
    python3 scripts/run_tests.py anagram    # only folders whose path contains "anagram"
"""
import copy
import importlib.util
import json
import pathlib
import sys

sys.dont_write_bytecode = True
ROOT = pathlib.Path(__file__).resolve().parent.parent / "strings"


def load(path):
    name = "sol_" + path.parent.name.replace("-", "_")
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def canon(value):
    """JSON round-trip so tuples and lists compare equal."""
    return json.loads(json.dumps(value))


def sort_key(value):
    return json.dumps(value, sort_keys=True)


def deep_sort(value):
    if isinstance(value, list):
        return sorted((deep_sort(v) for v in value), key=sort_key)
    return value


def matches(actual, expected, mode):
    actual = canon(actual)
    if mode == "unordered":
        return sorted(actual, key=sort_key) == sorted(expected, key=sort_key)
    if mode == "deep_unordered":
        return deep_sort(actual) == deep_sort(expected)
    if mode == "any_of":
        return actual in expected
    return actual == expected


def run_case(module, spec, args):
    args = copy.deepcopy(args)
    if spec.get("design"):
        ops, op_args = args
        obj = getattr(module, ops[0])(*op_args[0])
        return [None] + [getattr(obj, op)(*a) for op, a in zip(ops[1:], op_args[1:])]

    result = getattr(module, spec["fn"])(*args)
    if "mutates" in spec:  # the function edits an argument in place
        return args[spec["mutates"]]
    if "prefix" in spec:  # returns k; the first k items of an argument are the answer
        return [result, args[spec["prefix"]][:result]]
    return result


def main():
    needle = sys.argv[1] if len(sys.argv) > 1 else ""
    problems = cases = 0
    failures = []

    for tests_file in sorted(ROOT.glob("*/*/tests.json")):
        folder = tests_file.parent
        label = str(folder.relative_to(ROOT))
        if needle not in label:
            continue
        spec = json.loads(tests_file.read_text())
        problems += 1
        try:
            module = load(folder / "solution.py")
        except Exception as error:
            failures.append(f"{label}: import failed: {error!r}")
            continue
        for number, (args, expected) in enumerate(spec["cases"], 1):
            cases += 1
            try:
                actual = run_case(module, spec, args)
                if not matches(actual, expected, spec.get("compare", "exact")):
                    failures.append(f"{label} case {number}: expected {expected!r}, got {actual!r}")
            except Exception as error:
                failures.append(f"{label} case {number}: raised {error!r}")

    for failure in failures:
        print("FAIL", failure[:400])
    print(f"Python: {problems} problems, {cases} cases, {len(failures)} failures")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
