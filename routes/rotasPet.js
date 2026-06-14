var express = require('express');
var router = express.Router();
var controllerPet = require('../controller/controllerPet.js');
const { ehAutenticado, temPerfil } = require('../middleware/controleUsuario.js');

// Cadastro de Pet (apenas admin)
router.post('/',
  /* #swagger.tags = ['Pets']
  #swagger.summary = 'Cadastra um novo pet'
  #swagger.security = [{ "Bearer": [] }]
  #swagger.parameters['body'] = { in: 'body', required: true, schema: { $ref: '#/definitions/NovoPet' } }
  #swagger.responses[201] = { schema: { $ref: '#/definitions/Pet' } } */
  ehAutenticado, temPerfil('admin'), controllerPet.criar
);

// Listagem de Pets (apenas recepcao)
router.get('/',
  /* #swagger.tags = ['Pets']
  #swagger.summary = 'Lista todos os pets'
  #swagger.security = [{ "Bearer": [] }]
  #swagger.parameters['especie'] = { in: 'query', type: 'string', description: 'Filtra pela espécie' }
  #swagger.responses[200] = { schema: { type: 'array', items: { $ref: '#/definitions/Pet' } } } */
  ehAutenticado, temPerfil('recepcao'), controllerPet.listar
);

module.exports = router;
