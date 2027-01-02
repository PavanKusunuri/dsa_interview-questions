function asteroidCollision(asteroids) {
  const stack = [];
  for (const a of asteroids) {
    const top = () => stack[stack.length - 1];
    while (a < 0 && top() > 0 && top() < -a) stack.pop();
    if (a < 0 && top() === -a) stack.pop();
    else if (a > 0 || !stack.length || top() < 0) stack.push(a);
  }
  return stack;
}

module.exports = { asteroidCollision };
