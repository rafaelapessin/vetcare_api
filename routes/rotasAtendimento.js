var express = require('express');
var router = express.Router();
var controllerAtendimento = require('../controller/controllerAtendimento.js');
const { ehAutenticado, temPerfil } = require('../middleware/controleUsuario.js');

// Cadastro de Atendimento (apenas recepcao)
router.post('/',
  /* #swagger.tags = ['Atendimentos']
  #swagger.summary = 'Cadastra um novo atendimento'
  #swagger.security = [{ "Bearer": [] }]
  #swagger.parameters['body'] = { in: 'body', required: true, schema: { $ref: '#/definitions/NovoAtendimento' } }
  #swagger.responses[201] = { schema: { $ref: '#/definitions/Atendimento' } } */
  ehAutenticado, temPerfil('recepcao'), controllerAtendimento.criar
);

// Consulta de Atendimento por ID (apenas recepcao)
router.get('/:id',
  /* #swagger.tags = ['Atendimentos']
  #swagger.summary = 'Consulta um atendimento pelo ID'
  #swagger.security = [{ "Bearer": [] }]
  #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer', description: 'ID do atendimento' }
  #swagger.responses[200] = { schema: { $ref: '#/definitions/Atendimento' } } */
  ehAutenticado, temPerfil('recepcao'), controllerAtendimento.consultar
);

// Iniciar Atendimento (apenas veterinario)
router.patch('/:id/iniciar',
  /* #swagger.tags = ['Atendimentos']
  #swagger.summary = 'Inicia um atendimento (altera status para em_atendimento)'
  #swagger.security = [{ "Bearer": [] }]
  #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer', description: 'ID do atendimento' }
  #swagger.responses[200] = { schema: { $ref: '#/definitions/Atendimento' } } */
  ehAutenticado, temPerfil('veterinario'), controllerAtendimento.iniciar
);

// Finalizar Atendimento (apenas veterinario)
router.patch('/:id/finalizar',
  /* #swagger.tags = ['Atendimentos']
  #swagger.summary = 'Finaliza um atendimento (altera status para finalizado)'
  #swagger.security = [{ "Bearer": [] }]
  #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer', description: 'ID do atendimento' }
  #swagger.responses[200] = { schema: { $ref: '#/definitions/Atendimento' } } */
  ehAutenticado, temPerfil('veterinario'), controllerAtendimento.finalizar
);

module.exports = router;
