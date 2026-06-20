import { apiPost } from '../api/apiAxios';

export const DEMO_CREDENTIALS = {
  email: 'arthurgchagas@gmail.com',
  senha: '123456',
};

export async function authenticateUser(email, senha) {
  const normalizedEmail = email.trim().toLowerCase();
  try {
    const response = await apiPost('/login', {
      email: normalizedEmail,
      password: senha,
    });
    return response;
  } catch (_error) {
    throw new Error('E-mail ou senha incorretos.');
  }
}

export async function registerUser(nome, email, password) {
  const normalizedEmail = email.trim().toLowerCase();

  try {
    const response = await apiPost('/register', {
      nome,
      email: normalizedEmail,
      password,
    });

    return response;
  } catch (_error) {
    throw new Error('Este e-mail já está em uso ou ocorreu um erro.');
  }
}
