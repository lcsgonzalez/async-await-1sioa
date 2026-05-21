async function buscarEndereco(cep) {
  const url = `https://viacep.com.br/ws/${cep}/json/`;

  try {
    console.log(`Buscando endereço para o CEP ${cep}...`);
    
    // await pausa até que a Promise do fetch seja resolvida
    const resposta = await fetch(url);
    
    // console.log(resposta);

    // Verificamos se a resposta HTTP foi bem-sucedida (status 200-299)
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
    
    // Aguardamos a conversão da resposta para JSON
    const dados = await resposta.json();
    
    // Verificamos se o ViaCEP retornou um erro (CEP inexistente)
    if (dados.erro) {
      throw new Error('CEP não encontrado.');
    }
    
    // Tudo certo: temos os dados prontos para uso
    console.log('Endereço encontrado:');
    console.table(dados); // Exibe tabela formatada no console
    
    // Montando uma frase com os dados
    const frase = `CEP ${cep}: ${dados.logradouro}, ${dados.bairro}, ${dados.localidade} - ${dados.uf}`;
    console.log(frase);
    
    // Retornamos os dados para quem chamou a função
    return dados;
    
  } catch (erro) {
    // Captura qualquer erro de rede, HTTP ou CEP inválido
    console.error('Falha na busca:', erro.message);
  }
}

// Chamando a função – note que ela é async, então retorna uma Promise
buscarEndereco('01001000');

// Podemos também usar o valor retornado
buscarEndereco('20040002').then(endereco => {
  if (endereco) {
    console.log('Bairro retornado:', endereco.bairro);
  }
});

// Exemplo com CEP inválido (aciona o catch)
buscarEndereco('00000000');