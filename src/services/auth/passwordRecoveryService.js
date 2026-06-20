import { apiPost } from '../api/apiAxios';

const EMAILJS_SEND_URL = 'https://api.emailjs.com/api/v1.0/email/send';

function normalizeEmail(email) {
  return String(email || '')
    .trim()
    .toLowerCase();
}

async function sendRecoveryCodeEmail({ email, nome, code }) {
  const serviceId = process.env.EXPO_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.EXPO_PUBLIC_EMAILJS_TEMPLATE_RECOVERY_ID;
  const publicKey = process.env.EXPO_PUBLIC_EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EXPO_PUBLIC_EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey) {
    return { provider: 'emailjs', delivered: false, skipped: true };
  }

  await apiPost(
    EMAILJS_SEND_URL,
    {
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      accessToken: privateKey,
      template_params: {
        to_email: email,
        to_name: nome,
        recovery_code: code,
        app_name: 'ShopSmart',
      },
    },
    {
      baseURL: undefined,
      headers: {
        'Content-Type': 'application/json',
      },
    },
  );

  return { provider: 'emailjs', delivered: true };
}

export async function requestPasswordRecovery(email) {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail) {
    throw new Error('Informe o e-mail da conta para continuar.');
  }

  const response = await apiPost('/forgot-password', { email: normalizedEmail });
  if (response?.recoveryCode) {
    try {
      await sendRecoveryCodeEmail({
        email: normalizedEmail,
        nome: response.nome || 'Usuário',
        code: response.recoveryCode,
      });
    } catch (_error) {
      console.error(_error);
    }
  }

  return {
    success: true,
    email: normalizedEmail,
    nextStep: 'code_sent',
    message: response?.message || 'Código enviado. Verifique seu e-mail.',
  };
}

export async function resetPasswordWithCode({ email, code, newPassword, confirmPassword }) {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail) {
    throw new Error('Informe o e-mail da conta.');
  }

  const response = await apiPost('/reset-password', {
    email: normalizedEmail,
    code,
    newPassword,
    confirmPassword,
  });

  return {
    success: true,
    message: response?.message || 'Senha alterada com sucesso.',
  };
}
