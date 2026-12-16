const { describe, it } = require('node:test');
const assert = require('node:assert');

const BASE_URL = 'http://localhost:3000/api/productos';

describe('Módulo de Productos', () => {
  it('Consultar lista de productos exitosamente (200)', async () => {
    const res = await fetch(BASE_URL);
    assert.strictEqual(res.status, 200);
  });

  it('Crear producto sin nombre debe fallar (400)', async () => {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ descripcion: 'Sin nombre', precio: 20000, stock: 5 })
    });
    assert.strictEqual(res.status, 400);
  });
});
