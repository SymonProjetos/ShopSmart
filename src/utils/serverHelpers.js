function normalizeEmail(value) {
  return String(value || '')
    .trim()
    .toLowerCase();
}

function generateRecoveryCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

module.exports = {
  normalizeEmail,
  generateRecoveryCode,
};
