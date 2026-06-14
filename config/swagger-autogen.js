const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'VetCare API',
    version: '1.0.0',
    description: 'API REST para gerenciamento de atendimentos veterinários',
  },
  host: 'localhost:3000',
  schemes: ['http'],
  securityDefinitions: {
    Bearer: {
      type: 'apiKey',
      in: 'header',
      name: 'Authorization',
      description: 'Insira o token JWT no formato: Bearer <token>',
    }
  },
  definitions: {
    // Usuário
    CadastroUsuario: {
      $nome: 'João Silva',
      $usuario: 'joao',
      $senha: '123456',
      perfil: 'recepcao',
    },
    UsuarioResposta: {
      id: 1,
      nome: 'João Silva',
      usuario: 'joao',
      perfil: 'recepcao',
    },
    Login: {
      $usuario: 'joao',
      $senha: '123456',
    },
    LoginResposta: {
      token: 'eyJhbGciOiJIUzI1NiIs...',
      usuario: { id: 1, nome: 'João Silva', usuario: 'joao', perfil: 'recepcao' },
    },
    // Pet
    Pet: {
      id: 1,
      nome: 'Rex',
      especie: 'cachorro',
      criada_em: '2026-06-14T10:00:00.000Z',
      atualizada_em: '2026-06-14T10:00:00.000Z',
    },
    NovoPet: {
      $nome: 'Rex',
      $especie: 'cachorro',
    },
    // Atendimento
    Atendimento: {
      id: 1,
      data_hora: '2026-06-14T14:00:00.000Z',
      motivo: 'Consulta de rotina',
      status: 'agendado',
      pet_id: 1,
      usuario_id: 1,
      Pet: { $ref: '#/definitions/Pet' },
      criada_em: '2026-06-14T10:00:00.000Z',
      atualizada_em: '2026-06-14T10:00:00.000Z',
    },
    NovoAtendimento: {
      $data_hora: '2026-06-14T14:00:00.000Z',
      $motivo: 'Consulta de rotina',
      $pet_id: 1,
      $usuario_id: 1,
    },
  },
};

const arquivo_saida = './config/swagger_output.json';
const arquivo_rotas = ['./app.js'];

swaggerAutogen(arquivo_saida, arquivo_rotas, doc);
