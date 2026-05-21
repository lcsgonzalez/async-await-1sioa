function buscarDados() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ nome: "Ana", idade: 20 });
    }, 2000);
  });
}

async function exibir() {
  try {
    console.log("Buscando...");
    const dados = await buscarDados(); // espera a Promise
    console.log("Dados:", dados);
  } catch (erro) {
    console.error("Erro:", erro);
  }
}

exibir();
console.log("Isso roda imediatamente!");