const { describe, it } = require('node:test');
const assert = require('node:assert');

const BASE_URL = 'http://localhost:3000/api/auth';

describe('Módulo de Autenticación', () => {
  it('Login exitoso con credenciales válidas (200)', async () => {
    const res = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario: 'prueba@correo.com', contraseña: '123456' })
    });
    assert.strictEqual(res.status, 200);
  });

  it('Login fallido con contraseña incorrecta (401)', async () => {
    const res = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario: 'prueba@correo.com', contraseña: 'clave_erronea' })
    });
    assert.strictEqual(res.status, 401);
  });
});
