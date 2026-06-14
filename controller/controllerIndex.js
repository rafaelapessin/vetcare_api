// retorna informações sobre o serviço e sua disponibilidade
exports.index = async function (req, res) {
  const resposta = {
    nome: "VetCare API",
    descricao: "API REST para gerenciamento de atendimentos veterinários",
    versao: '1.0',
    tecnologias: ["Node.js", "Express", "Sequelize", "MySQL", "JWT", "Swagger"],
    status: "online",
    timestamp: new Date().toLocaleString(),
    documentacao: "/api-docs"
  };
  // Configuração de cache HTTP: não permitir cacheamento (informação dinâmica)
  res.set('Cache-Control', 'no-store');
  return res.json(resposta);
};
