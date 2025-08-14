import React from "react";

function ListaDeTarefas() {
  const tarefas = [
    { id: 1, descricao: "Estudar React", concluida: true },
    { id: 2, descricao: "Fazer exercícios de JavaScript", concluida: false },
    { id: 3, descricao: "Revisar HTML e CSS", concluida: true }
  ];

  return (
    <ul>
      {tarefas.map((tarefa) => (
        <li key={tarefa.id}>
          {tarefa.descricao} {tarefa.concluida ? "(Concluída)" : ""}
        </li>
      ))}
    </ul>
  );
}

export default ListaDeTarefas;