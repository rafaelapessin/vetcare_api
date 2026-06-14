var express = require('express');
var router = express.Router();
var controllerUsuarios = require('../controller/controllerUsuario');

// Rota pública: cadastro de novo usuário
router.post('/cadastro',
  /* #swagger.tags = ['Usuários']
  #swagger.summary = 'Cadastra um novo usuário'
  #swagger.parameters['body'] = { in: 'body', required: true, schema: { $ref: '#/definitions/CadastroUsuario' } }
  #swagger.responses[201] = { schema: { $ref: '#/definitions/UsuarioResposta' } } */
  controllerUsuarios.cadastro
);

// Rota pública: login — retorna token JWT em caso de sucesso
router.post('/login',
  /* #swagger.tags = ['Usuários']
  #swagger.summary = 'Realiza login e retorna token JWT'
  #swagger.parameters['body'] = { in: 'body', required: true, schema: { $ref: '#/definitions/Login' } }
  #swagger.responses[200] = { schema: { $ref: '#/definitions/LoginResposta' } } */
  controllerUsuarios.login
);

module.exports = router;
