var express = require('express');
var router = express.Router();
const controllerIndex = require('../controller/controllerIndex.js');

/* GET home page. */
router.get('/',
  /* #swagger.tags = ['Index']
  #swagger.summary = 'Retorna informações gerais da API' */
  controllerIndex.index
);

/* Também responde em /api e /api/ (deploy Alwaysdata) */
router.get('/api', controllerIndex.index);
router.get('/api/', controllerIndex.index);

module.exports = router;
