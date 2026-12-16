const { describe, it } = require('node:test');
const assert = require('node:assert');

const BASE_URL = 'http://localhost:3000/api/usuarios';

describe('Módulo de Usuarios', () => {
  it('Consultar lista de usuarios exitosamente (200)', async () => {
    const res = await fetch(BASE_URL);
    assert.strictEqual(res.status, 200);
  });

  it('Consultar usuario con ID inexistente debe fallar (404)', async () => {
    const res = await fetch(`${BASE_URL}/999999`);
    assert.strictEqual(res.status, 404);
  });
});
