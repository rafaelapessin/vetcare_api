const { Atendimento, Pet } = require('../model/modelos.js');

// Cadastra um novo atendimento
exports.criar = async function (req, res) {
  const atendimento_enviado = {
    data_hora: req.body.data_hora,
    motivo: req.body.motivo,
    pet_id: req.body.pet_id,
    usuario_id: req.body.usuario_id,
  };

  const errors = [];

  if (!atendimento_enviado.data_hora) {
    errors.push({ msg: 'Data e hora são obrigatórias' });
  }

  if (!atendimento_enviado.motivo || atendimento_enviado.motivo.trim() === '') {
    errors.push({ msg: 'Motivo é obrigatório' });
  }

  const petId = Number(atendimento_enviado.pet_id);
  if (!atendimento_enviado.pet_id || Number.isNaN(petId) || !Number.isInteger(petId) || petId <= 0) {
    errors.push({ msg: 'ID do pet inválido' });
  }

  const usuarioId = Number(atendimento_enviado.usuario_id);
  if (!atendimento_enviado.usuario_id || Number.isNaN(usuarioId) || !Number.isInteger(usuarioId) || usuarioId <= 0) {
    errors.push({ msg: 'ID do usuário inválido' });
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  try {
    // Verifica se o pet existe
    const pet = await Pet.findByPk(petId);
    if (!pet) {
      return res.status(404).json({ error: 'Pet não encontrado' });
    }

    const novo_atendimento = await Atendimento.create({
      data_hora: atendimento_enviado.data_hora,
      motivo: atendimento_enviado.motivo.trim(),
      pet_id: petId,
      usuario_id: usuarioId,
    });

    return res.status(201).json(novo_atendimento);
  } catch (error) {
    console.error('Erro ao cadastrar atendimento:', error);
    return res.status(500).json({ error: 'Erro ao cadastrar atendimento' });
  }
};

// Consulta um atendimento por ID, retornando também os dados completos do pet
exports.consultar = async function (req, res) {
  const id = Number(req.params.id);

  if (!id || Number.isNaN(id) || !Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const atendimento = await Atendimento.findByPk(id, {
      include: [{ model: Pet }]
    });

    if (!atendimento) {
      return res.status(404).json({ error: 'Atendimento não encontrado' });
    }

    // Cache HTTP: privado (apenas navegador), 1 dia, must-revalidate
    res.set('Cache-Control', 'private, max-age=86400, no-cache');
    return res.json(atendimento);
  } catch (error) {
    console.error('Erro ao consultar atendimento:', error);
    return res.status(500).json({ error: 'Erro ao consultar atendimento' });
  }
};

// Inicia um atendimento (altera status para "em_atendimento")
exports.iniciar = async function (req, res) {
  const id = Number(req.params.id);

  if (!id || Number.isNaN(id) || !Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const atendimento = await Atendimento.findByPk(id);
    if (!atendimento) {
      return res.status(404).json({ error: 'Atendimento não encontrado' });
    }

    if (atendimento.status === 'em_atendimento') {
      return res.status(400).json({ error: 'Atendimento já está em atendimento' });
    }

    if (atendimento.status === 'finalizado') {
      return res.status(400).json({ error: 'Atendimento já foi finalizado' });
    }

    if (atendimento.status === 'cancelado') {
      return res.status(400).json({ error: 'Atendimento foi cancelado' });
    }

    await atendimento.update({ status: 'em_atendimento' });
    return res.json(atendimento);
  } catch (error) {
    console.error('Erro ao iniciar atendimento:', error);
    return res.status(500).json({ error: 'Erro ao iniciar atendimento' });
  }
};

// Finaliza um atendimento (altera status para "finalizado")
exports.finalizar = async function (req, res) {
  const id = Number(req.params.id);

  if (!id || Number.isNaN(id) || !Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const atendimento = await Atendimento.findByPk(id);
    if (!atendimento) {
      return res.status(404).json({ error: 'Atendimento não encontrado' });
    }

    if (atendimento.status === 'finalizado') {
      return res.status(400).json({ error: 'Atendimento já está finalizado' });
    }

    if (atendimento.status === 'cancelado') {
      return res.status(400).json({ error: 'Atendimento foi cancelado' });
    }

    await atendimento.update({ status: 'finalizado' });
    return res.json(atendimento);
  } catch (error) {
    console.error('Erro ao finalizar atendimento:', error);
    return res.status(500).json({ error: 'Erro ao finalizar atendimento' });
  }
};
