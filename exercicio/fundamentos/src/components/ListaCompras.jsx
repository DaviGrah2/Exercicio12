import { useState } from 'react'

function ListaCompras() {
  const [itens, setItens] = useState([])
  const [novoItem, setNovoItem] = useState('')

  const adicionarItem = () => {
    const nome = novoItem.trim()
    if (!nome) return

    setItens((prevItens) => [
      ...prevItens,
      { id: Date.now(), nome, comprado: false },
    ])
    setNovoItem('')
  }

  const alternarComprado = (id) => {
    setItens((prevItens) =>
      prevItens.map((item) =>
        item.id === id ? { ...item, comprado: !item.comprado } : item
      )
    )
  }

  const removerItem = (id) => {
    setItens((prevItens) => prevItens.filter((item) => item.id !== id))
  }

  const total = itens.length
  const comprados = itens.filter((item) => item.comprado).length

  return (
    <section className="lista-card card">
      <h2>Lista de Compras Interativa</h2>
      <div className="lista-controle">
        <input
          type="text"
          value={novoItem}
          onChange={(event) => setNovoItem(event.target.value)}
          placeholder="Digite o nome do item"
        />
        <button type="button" onClick={adicionarItem} disabled={!novoItem.trim()}>
          Adicionar
        </button>
      </div>
      <div className="lista-estatisticas">
        <span>Total: {total}</span>
        <span>Comprados: {comprados}</span>
      </div>
      {itens.length === 0 ? (
        <p className="lista-vazia">Nenhum item adicionado ainda.</p>
      ) : (
        <ul className="lista-itens">
          {itens.map((item) => (
            <li key={item.id} className={item.comprado ? 'item-comprado' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={item.comprado}
                  onChange={() => alternarComprado(item.id)}
                />
                {item.nome}
              </label>
              <button type="button" onClick={() => removerItem(item.id)}>
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ListaCompras
