function areSentencesSimilarInsert(sentence1, sentence2) {
  let a = sentence1.split(' ');
  let b = sentence2.split(' ');
  if (a.length > b.length) [a, b] = [b, a];
  let front = 0;
  while (front < a.length && a[front] === b[front]) front++;
  let back = 0;
  while (back < a.length - front && a[a.length - 1 - back] === b[b.length - 1 - back]) back++;
  return front + back === a.length;
}

module.exports = { areSentencesSimilarInsert };
