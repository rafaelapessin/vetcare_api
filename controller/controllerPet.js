const { Pet } = require('../model/modelos.js');
const { Op } = require('sequelize');

// Lista todos os pets, com opção de filtrar por espécie via query string
exports.listar = async function (req, res) {
  try {
    const { especie } = req.query;

    let filtro = {};
    if (especie) {
      filtro = { where: { especie: { [Op.like]: especie } } };
    }

    const pets = await Pet.findAll(filtro);

    // Cache HTTP: público (intermediários e navegador), 6 meses, must-revalidate
    res.set('Cache-Control', 'public, max-age=15552000, no-cache');
    return res.json(pets);
  } catch (error) {
    console.error('Erro ao listar pets:', error);
    return res.status(500).json({ error: 'Erro ao listar pets' });
  }
};

// Cadastra um novo pet
exports.criar = async function (req, res) {
  const pet_enviado = {
    nome: req.body.nome,
    especie: req.body.especie,
  };

  const errors = [];

  if (!pet_enviado.nome || pet_enviado.nome.trim() === '') {
    errors.push({ msg: 'Nome é obrigatório' });
  }

  if (!pet_enviado.especie || pet_enviado.especie.trim() === '') {
    errors.push({ msg: 'Espécie é obrigatória' });
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  try {
    const novo_pet = await Pet.create({
      nome: pet_enviado.nome.trim(),
      especie: pet_enviado.especie.trim(),
    });
    return res.status(201).json(novo_pet);
  } catch (error) {
    console.error('Erro ao cadastrar pet:', error);
    return res.status(500).json({ error: 'Erro ao cadastrar pet' });
  }
};
