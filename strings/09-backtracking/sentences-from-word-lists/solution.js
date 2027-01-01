function sentencesFromLists(lists) {
  return lists.reduce(
    (result, choices) => result.flatMap((head) => choices.map((w) => (head ? `${head} ${w}` : w))),
    ['']
  );
}

module.exports = { sentencesFromLists };
