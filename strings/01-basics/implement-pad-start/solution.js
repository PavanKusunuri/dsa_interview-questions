function padStart(s, length, fill = ' ') {
  if (s.length >= length || fill === '') return s;
  let padding = '';
  for (let i = 0; i < length - s.length; i++) padding += fill[i % fill.length];
  return padding + s;
}

module.exports = { padStart };
