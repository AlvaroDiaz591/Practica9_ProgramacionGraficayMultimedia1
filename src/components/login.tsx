import React, { useRef, useState } from 'react';
import { moverAlSiguienteCampo } from './movimiento';
import { validarCredenciales } from './credenciales';

const Login: React.FC = () => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const usuarioRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const navegarMontañas = () => {
    window.location.href = '/montañas';
  };

  const handleUsuario = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsuario(e.target.value);
    if (e.target.value.length > 0) moverAlSiguienteCampo(passwordRef);
  };
  const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };
  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (validarCredenciales(usuario, password)) {
      setError('');
      navegarMontañas();
    } else {
      setError('Credenciales inválidas');
    }
  };

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: 'rgba(255,255,255,0.85)',
          padding: 32,
          borderRadius: 16,
          boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
          minWidth: 320,
          display: 'flex',
          flexDirection: 'column',
          gap: 16
        }}
      >
        <label>
          Usuario:
          <input
            ref={usuarioRef}
            type="text"
            name="usuario"
            value={usuario}
            onChange={handleUsuario}
            autoFocus
            style={{ width: '100%', fontSize: 18, marginTop: 4, marginBottom: 8 }}
          />
        </label>
        <label>
          Contraseña:
          <input
            ref={passwordRef}
            type="password"
            name="password"
            value={password}
            onChange={handlePassword}
            style={{ width: '100%', fontSize: 18, marginTop: 4, marginBottom: 8 }}
          />
        </label>
        <button type="submit" style={{ fontSize: 18, padding: '8px 0', background: '#4CAF50', color: '#fff', border: 'none', borderRadius: 8 }}>
          Ingresar
        </button>
        {error && <div style={{ color: 'red', fontWeight: 'bold' }}>{error}</div>}
      </form>
    </div>
  );
};

export default Login;
