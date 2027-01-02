function hardestWorker(n, logs) {
  let start = 0;
  let longest = 0;
  let who = 0;
  for (const [worker, end] of logs) {
    if (end - start > longest || (end - start === longest && worker < who)) {
      longest = end - start;
      who = worker;
    }
    start = end;
  }
  return who;
}

module.exports = { hardestWorker };
