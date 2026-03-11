// Dados do aluno
let nome = "João";
let nota1 = 8;
let nota2 = 7;

// Cálculo da média
let media = (nota1 + nota2) / 2;

// Variável para resultado
let resultado;

// Lógica de aprovação
if (media >= 7) {
    let status = "Aprovado"; // variável dentro do escopo do if
    resultado = status;
} else {
    let status = "Reprovado";
    resultado = status;
}

// Exibição dos resultados
console.log("Aluno:", nome);
console.log("Nota 1:", nota1);
console.log("Nota 2:", nota2);
console.log("Média:", media);
console.log("Resultado:", resultado);

