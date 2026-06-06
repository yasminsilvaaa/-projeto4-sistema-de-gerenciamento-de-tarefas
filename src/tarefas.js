function adicionarTarefa(tarefas, titulo) {
  if (!titulo || !titulo.trim()) return tarefas

  return tarefas.concat({
    titulo: titulo.trim(),
    concluida: false
  })
}

function concluirTarefa(tarefas, posicao) {
  const copia = [...tarefas]

  if (copia[posicao]) {
    copia[posicao] = {
      ...copia[posicao],
      concluida: true
    }
  }

  return copia
}

module.exports = {
  adicionarTarefa,
  concluirTarefa
}