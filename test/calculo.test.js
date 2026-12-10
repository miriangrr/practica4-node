const test = require('node:test');
const assert = require('node:assert');
const { calcularTotal } = require('../index');

test('calcula el total multiplicando el precio por la cantidad', () => {
  assert.strictEqual(calcularTotal(5, 4), 20);
});

test('si hay una unidad, el total es el precio', () => {
  assert.strictEqual(calcularTotal(7, 1), 7);
});
