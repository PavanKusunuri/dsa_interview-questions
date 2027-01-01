function render(template, values) {
  return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (whole, key) =>
    Object.hasOwn(values, key) ? String(values[key]) : whole
  );
}

module.exports = { render };
