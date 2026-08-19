/*
  EXERCÍCIO 13 — LISTA DE TAREFAS IMUTÁVEL
*/

const tarefas = [
  { id: 1, titulo: "Estudar JavaScript", concluida: false },
  { id: 2, titulo: "Praticar arrays", concluida: false },
  { id: 3, titulo: "Revisar funções", concluida: true },
];

function adicionarTarefa(lista, novaTarefa) {
  return {
    ...tarefas,
    nocaTarefa
  }
}

function concluirTarefa(lista, id) {
  return lista.map((tarefa) =>
    tarefa.id === id? {...tarefa, concluida: true}
    : tarefa
  );
}

function removerTarefa(lista, id) {
  // TODO:
  // Retorne um NOVO array sem a tarefa informada.
}

// TODO:
// Teste as três funções sem alterar diretamente tarefas.
