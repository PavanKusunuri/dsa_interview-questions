class Codec {
  encode(strs) {
    return strs.map((s) => `${s.length}#${s}`).join('');
  }

  decode(data) {
    const result = [];
    for (let i = 0; i < data.length; ) {
      const mark = data.indexOf('#', i);
      const end = mark + 1 + Number(data.slice(i, mark));
      result.push(data.slice(mark + 1, end));
      i = end;
    }
    return result;
  }
}

// LeetCode's JavaScript shape is a pair of functions
const encode = (strs) => new Codec().encode(strs);
const decode = (data) => new Codec().decode(data);

module.exports = { Codec, encode, decode };
