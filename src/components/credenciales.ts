export const credencialesValidas = [
	{ usuario: 'ana', password: '1234' },
	{ usuario: 'luis', password: 'abcd' },
	{ usuario: 'maria', password: 'qwerty' },
	{ usuario: 'juan', password: 'pass1' },
	{ usuario: 'sofia', password: 'monte' },
	{ usuario: 'alvaro', password: '1234567' }
];

export function validarCredenciales(usuario: string, password: string): boolean {
	return credencialesValidas.some(
		(cred) => cred.usuario === usuario && cred.password === password
	);
}
