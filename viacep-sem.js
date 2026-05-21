const cep = '01001000'; //01001000
const url = `https://viacep.com.br/ws/${cep}/json/`;

console.log('1. Iniciando requisição...');

// fetch retorna uma Promise, mas não estamos usando .then() nem await
const respostaPromise = fetch(url);

// Neste momento, respostaPromise é uma Promise {<pending>}, não o valor final
console.log('2. Promise recebida:', respostaPromise);

// Tentar acessar os dados diretamente NÃO funciona
// O código abaixo rodará ANTES da resposta chegar
console.log('3. Tentando ler os dados imediatamente...');
console.log('   Tipo de respostaPromise:', typeof respostaPromise); // object
// respostaPromise.json() também retorna uma Promise, nunca o JSON diretamente
const dadosPromise = respostaPromise.then(res => res.json()); // Ainda é Promise!
console.log('4. Dados (Promise ainda pendente):', dadosPromise);

// Mesmo encadeando, se não esperarmos, o log abaixo será executado antes
dadosPromise.then(dados => {
  console.log('5. DENTRO DO .THEN – Dados recebidos:', dados);
});

console.log('6. Fim do script (esta linha aparece antes do item 5).');