function interpret(command) {
  return command.replaceAll('()', 'o').replaceAll('(al)', 'al');
}

module.exports = { interpret };
