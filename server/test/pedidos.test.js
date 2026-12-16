const { describe, it } = require('node:test');
const assert = require('node:assert');

const BASE_URL = 'http://localhost:3000/api/pedidos/orders';

describe('Módulo de Pedidos', () => {
  it('Crear pedido válido con items (201)', async () => {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        usuario_email: 'prueba@correo.com',
        total: 50000,
        items: [{ producto_id: 4, cantidad: 1, precio_unitario: 50000 }]
      })
    });
    assert.strictEqual(res.status, 201);
  });

  it('Crear pedido sin items debe retornar error (400 o 500)', async () => {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        usuario_email: 'prueba@correo.com',
        total: 0,
        items: []
      })
    });
    assert.ok(res.status >= 400, `Se esperaba un código de error (>=400), pero respondió ${res.status}`);
  });
});
