const { passport } = require('../config/passport');

// Middleware de autenticação — verifica se o token JWT é válido
exports.ehAutenticado = passport.authenticate('jwt', { session: false });

// Middleware de autorização — verifica se o perfil do usuário está entre os permitidos
exports.temPerfil = function (...perfis) {
  return function (req, res, next) {
    if (req.user && perfis.includes(req.user.perfil)) {
      return next();
    }
    return res.status(403).json({ error: 'Acesso negado: perfil sem permissão para esta funcionalidade.' });
  };
};
