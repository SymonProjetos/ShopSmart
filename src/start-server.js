const os = require('os');
const path = require('path');
const jsonServer = require('json-server');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { normalizeEmail, generateRecoveryCode } = require('./utils/serverHelpers');

function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) return iface.address;
    }
  }
  return '127.0.0.1';
}

console.error(getLocalIp);

const port = 3000;
const SECRET_KEY = '123456789';
const RECOVERY_CODE_TTL_MS = 10 * 60 * 1000;

const app = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

app.use(middlewares);
app.use(jsonServer.bodyParser);

app.post('/register', (req, res) => {
  const { nome, email, password } = req.body;
  const db = router.db;

  if (!nome || !email || !password) {
    return res.status(400).json({ message: 'Todos os campos são obrigatórios' });
  }

  const normalizedEmail = email.toLowerCase();
  const existingUser = db.get('users').find({ email: normalizedEmail }).value();

  if (existingUser) {
    return res.status(400).json({ message: 'Este e-mail já está em uso.' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  const newUser = {
    id: Date.now(),
    nome,
    email: normalizedEmail,
    password: hashedPassword,
    ativo: 1,
    criado_em: new Date().toISOString(),
    atualizado_em: new Date().toISOString(),
  };

  db.get('users').push(newUser).write();

  res.status(201).json({ message: 'Usuário cadastrado com sucesso' });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const db = router.db;

  const user = db.get('users').find({ email: email?.toLowerCase() }).value();

  if (!user) {
    return res.status(401).json({ message: 'Usuário não encontrado' });
  }

  const isMatch = user.password.startsWith('$2')
    ? bcrypt.compareSync(password, user.password)
    : password === user.password;

  if (!isMatch) {
    return res.status(401).json({ message: 'Senha incorreta' });
  }

  const token = jwt.sign({ email: user.email, sub: user.id }, SECRET_KEY, { expiresIn: '12h' });
  const { password: _, ...userNoPass } = user;

  res.status(200).json({ accessToken: token, user: userNoPass });
});

app.post('/forgot-password', (req, res) => {
  const email = normalizeEmail(req.body?.email);

  if (!email) {
    return res.status(400).json({ message: 'Informe o e-mail da conta para continuar.' });
  }

  const db = router.db;
  const user = db.get('users').find({ email }).value();

  const genericResponse = {
    success: true,
    email,
    nextStep: 'code_sent',
    message: 'Se existir uma conta vinculada a este e-mail, o código foi enviado.',
  };

  if (!user || user.ativo === 0) {
    return res.status(200).json(genericResponse);
  }

  const code = generateRecoveryCode();
  const expiresAt = new Date(Date.now() + RECOVERY_CODE_TTL_MS).toISOString();

  db.get('users')
    .find({ id: user.id })
    .assign({
      codigo_recuperacao: code,
      codigo_recuperacao_expira_em: expiresAt,
      atualizado_em: new Date().toISOString(),
    })
    .write();

  res.status(200).json({
    success: true,
    email,
    nextStep: 'code_sent',
    message: 'Código enviado. Verifique seu e-mail.',
    recoveryCode: code,
    nome: user.nome,
    expiresAt,
  });
});

app.post('/reset-password', (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const code = String(req.body?.code || '')
    .replace(/\D/g, '')
    .slice(0, 6);
  const newPassword = String(req.body?.newPassword || '');
  const confirmPassword = String(req.body?.confirmPassword || '');

  if (!email) {
    return res.status(400).json({ message: 'Informe o e-mail da conta.' });
  }
  if (!code || code.length !== 6) {
    return res.status(400).json({ message: 'Informe o código de 6 dígitos.' });
  }
  if (!newPassword.trim()) {
    return res.status(400).json({ message: 'Informe a nova senha.' });
  }
  if (newPassword.trim().length < 6) {
    return res.status(400).json({ message: 'A nova senha deve ter pelo menos 6 caracteres.' });
  }
  if (newPassword !== confirmPassword) {
    return res.status(400).json({ message: 'As senhas não coincidem.' });
  }

  const db = router.db;
  const user = db.get('users').find({ email }).value();

  if (!user || user.ativo === 0) {
    return res
      .status(404)
      .json({ message: 'Não foi possível localizar a conta para redefinir a senha.' });
  }

  if (!user.codigo_recuperacao || !user.codigo_recuperacao_expira_em) {
    return res.status(400).json({ message: 'Solicite um novo código para continuar.' });
  }

  if (Date.now() > new Date(user.codigo_recuperacao_expira_em).getTime()) {
    return res.status(400).json({ message: 'O código expirou. Solicite um novo envio.' });
  }

  if (String(user.codigo_recuperacao) !== code) {
    return res.status(400).json({ message: 'Código inválido.' });
  }

  const hashedPassword = bcrypt.hashSync(newPassword.trim(), 10);

  db.get('users')
    .find({ id: user.id })
    .assign({
      password: hashedPassword,
      codigo_recuperacao: null,
      codigo_recuperacao_expira_em: null,
      atualizado_em: new Date().toISOString(),
    })
    .write();

  res.status(200).json({
    success: true,
    message: 'Senha alterada com sucesso.',
  });
});

app.use((req, res, next) => {
  const match = req.url.match(/^\/([0-9]{3})\//);

  if (match) {
    const prefixo = match[1];
    const token = req.headers.authorization?.split(' ')[1];

    try {
      jwt.verify(token, SECRET_KEY);

      req.url = req.url.replace(`/${prefixo}`, '');
      next();
    } catch (_err) {
      res.status(401).json({ message: 'Acesso negado: Token inválido ou ausente' });
    }
  } else {
    next();
  }
});

app.use(router);

app.listen(port, '0.0.0.0', () => {
  console.log(`🌐 SERVIDOR ONLINE`);
});
