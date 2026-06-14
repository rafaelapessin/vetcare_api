require('dotenv').config();

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// importação do swagger-ui-express
var swagger = require('swagger-ui-express');
// importar JSON gerado pelo swagger-autogen
var swagger_saida = require('./config/swagger_output.json');

// importa o passport já configurado com a estratégia JWT
var { passport } = require('./config/passport');

// importação do Helmet
var helmetMiddleware = require('./config/helmet');

var rotasIndex = require('./routes/rotasIndex');
var rotasUsuarios = require('./routes/rotasUsuario');
var rotasPet = require('./routes/rotasPet');
var rotasAtendimento = require('./routes/rotasAtendimento');

var app = express();

app.use(logger('dev'));

// definição do ambiente de execução
var emProd = process.env.ENV === 'prod';

// Helmet — Cabeçalhos de Segurança HTTP
app.use(helmetMiddleware(emProd));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Inicializa o Passport — deve ser feito antes das rotas protegidas
app.use(passport.initialize());

// rota para a documentação Swagger, antes das demais rotas da API
app.use('/api-docs', swagger.serve, swagger.setup(swagger_saida));

app.use('/', rotasIndex);
app.use('/api/usuarios', rotasUsuarios);
app.use('/api/pets', rotasPet);
app.use('/api/atendimentos', rotasAtendimento);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  res.status(err.status || 500).json({
    error: err.message || 'Erro interno do servidor'
  });
});

module.exports = app;
