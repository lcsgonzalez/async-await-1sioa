//Criando a Promisse

const minhaPromise = new Promise((resolve, reject) => {
  // Tarefa assíncrona
  setTimeout(() => {
    const deuCerto = false;
    if (deuCerto) {
      resolve("Dados prontos!"); // passamos o valor
    } else {
      reject("Falha na operação"); // passamos o erro
    }
  }, 2000);
});

//Consumindo a Promisse

minhaPromise
  .then(resultado => {
    console.log("Sucesso:", resultado); // roda se resolve
  })
  .catch(erro => {
    console.error("Erro:", erro); // roda se reject
  });

  console.log("Teste");