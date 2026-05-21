async function saudacao() {
  return "Olá!";
}

// A função acima é equivalente a esta:

// function saudacao() {
//   return Promise.resolve("Olá!");
// }

saudacao()
.then(console.log);

//as linhas acima são aproxidamente equivalentes a isso:
// console.log(saudacao());

