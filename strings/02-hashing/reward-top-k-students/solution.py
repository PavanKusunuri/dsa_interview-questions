def top_students(positive_feedback: list[str], negative_feedback: list[str], report: list[str],
                 student_id: list[int], k: int) -> list[int]:
    good, bad = set(positive_feedback), set(negative_feedback)
    ranked = []
    for text, sid in zip(report, student_id):
        score = sum(3 if w in good else -1 if w in bad else 0 for w in text.split())
        ranked.append((-score, sid))
    return [sid for _, sid in sorted(ranked)[:k]]
