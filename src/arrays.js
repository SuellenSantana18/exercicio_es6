
const alunos = [
    { nome: "Anah", nota: 8 },
    { nome: "Carlos", nota: 5 },
    { nome: "Mariana", nota: 7 },
    { nome: "João", nota: 4 },
    { nome: "Su", nota: 6 }
];


function alunosAprovados(lista) {
    return lista.filter(function(aluno) {
        return aluno.nota >= 6;
    });
}


const aprovados = alunosAprovados(alunos);

console.log(aprovados);
