// fetch("https://viacep.com.br/ws/01001000/json/")
//   .then(response => {
//     // response é o objeto Response; verificamos o status
//     if (!response.ok) {
//       throw new Error(`HTTP: ${response.status}`);
//     }
//     return response.json(); // retorna uma Promise que resolve para o JSON
//   })
//   .then(dados => {
//     console.log(dados.logradouro, dados.bairro);
//   })
//   .catch(erro => console.error("Falha:", erro));

async function buscarCEP(cep) {
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!response.ok) throw new Error(`Status: ${response.status}`);
    const dados = await response.json(); // lembre-se do await!
    if (dados.erro) throw new Error("CEP não encontrado");
    console.log(`${dados.logradouro}, ${dados.bairro}`);
  } catch (erro) {
    console.error("Erro na busca:", erro.message);
  }
}

buscarCEP("000");