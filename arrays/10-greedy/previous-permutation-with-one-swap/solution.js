function prevPermOpt1(arr) {
  for (let i = arr.length - 2; i >= 0; i--) {
    if (arr[i] <= arr[i + 1]) continue;
    let j = i + 1;
    for (let k = i + 2; k < arr.length; k++) if (arr[k] < arr[i] && arr[k] > arr[j]) j = k;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    break;
  }
  return arr;
}

module.exports = { prevPermOpt1 };
