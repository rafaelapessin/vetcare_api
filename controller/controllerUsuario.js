const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../model/modelos');
const { JWT_SECRET } = require('../config/passport');

// Cadastra um novo usuário
exports.cadastro = async function (req, res) {
  const novo_usuario = {
    nome: req.body.nome,
    usuario: req.body.usuario,
    senha: req.body.senha,
    perfil: req.body.perfil,
  };

  const errors = [];

  if (!novo_usuario.nome || novo_usuario.nome.trim() === '') {
    errors.push({ msg: 'Nome é obrigatório' });
  }

  const usuario_normalizado = (novo_usuario.usuario || '').trim().toLowerCase();
  if (!usuario_normalizado) {
    errors.push({ msg: 'Usuário é obrigatório' });
  }

  if (!novo_usuario.senha || novo_usuario.senha.length < 6) {
    errors.push({ msg: 'Senha deve ter no mínimo 6 caracteres' });
  }

  // Validação do perfil, se informado
  const perfis_permitidos = ['recepcao', 'admin', 'veterinario'];
  if (novo_usuario.perfil && !perfis_permitidos.includes(novo_usuario.perfil)) {
    errors.push({ msg: 'Perfil inválido. Valores permitidos: recepcao, admin, veterinario' });
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  try {
    const usuario_existente = await Usuario.findOne({ where: { usuario: usuario_normalizado } });
    if (usuario_existente) {
      return res.status(400).json({ errors: [{ msg: 'Já existe um usuário cadastrado com este nome de usuário' }] });
    }

    const senha_hash = await bcrypt.hash(novo_usuario.senha, 10);

    const dados_cadastro = {
      nome: novo_usuario.nome,
      usuario: usuario_normalizado,
      senha_hash: senha_hash,
    };

    // Se o perfil foi informado, inclui no cadastro
    if (novo_usuario.perfil) {
      dados_cadastro.perfil = novo_usuario.perfil;
    }

    const usuario_criado = await Usuario.create(dados_cadastro);

    return res.status(201).json({
      id: usuario_criado.id,
      nome: usuario_criado.nome,
      usuario: usuario_criado.usuario,
      perfil: usuario_criado.perfil,
    });
  } catch (error) {
    console.error('Erro ao cadastrar usuário:', error);
    return res.status(500).json({ error: 'Erro ao cadastrar usuário' });
  }
};

// Autentica um usuário e retorna um token JWT
exports.login = async function (req, res) {
  const usuario_normalizado = (req.body.usuario || '').trim().toLowerCase();
  const senha = req.body.senha;

  if (!usuario_normalizado || !senha) {
    return res.status(400).json({ errors: [{ msg: 'Usuário e senha são obrigatórios' }] });
  }

  try {
    const usuario = await Usuario.findOne({ where: { usuario: usuario_normalizado } });
    if (!usuario) {
      return res.status(401).json({ errors: [{ msg: 'Usuário ou senha inválido' }] });
    }

    const senha_valida = await bcrypt.compare(senha, usuario.senha_hash);
    if (!senha_valida) {
      return res.status(401).json({ errors: [{ msg: 'Usuário ou senha inválido' }] });
    }

    const token = jwt.sign(
      { id: usuario.id, perfil: usuario.perfil },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.status(200).json({
      token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        usuario: usuario.usuario,
        perfil: usuario.perfil,
      },
    });
  } catch (error) {
    console.error('Erro ao fazer login:', error);
    return res.status(500).json({ error: 'Erro ao fazer login' });
  }
};
