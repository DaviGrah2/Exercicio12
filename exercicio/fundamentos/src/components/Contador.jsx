import { useState } from 'react'

function Contador() {
  const [contador, setContador] = useState(0)

  const incrementar = () => setContador((valor) => Math.min(100, valor + 1))
  const decrementar = () => setContador((valor) => Math.max(-10, valor - 1))
  const incrementarCinco = () => setContador((valor) => Math.min(100, valor + 5))
  const dobrar = () => setContador((valor) => Math.min(100, Math.max(-10, valor * 2)))
  const resetar = () => setContador(0)

  const mensagem =
    contador === 0
      ? 'Comece a contar!'
      : contador < 0
      ? 'Ops, valor negativo!'
      : contador < 10
      ? 'Continue assim!'
      : 'Você está indo muito bem! 🎉'

  const corValor = contador > 0 ? 'var(--success)' : contador < 0 ? 'var(--danger)' : 'var(--neutral)'

  return (
    <section className="contador-card card">
      <h2>Contador com Múltiplas Funcionalidades</h2>
      <div className="contador-display">
        <span style={{ color: corValor }}>{contador}</span>
        <p>{mensagem}</p>
      </div>
      <div className="botoes-grupo">
        <button type="button" onClick={decrementar}>-1</button>
        <button type="button" onClick={incrementar}>+1</button>
        <button type="button" onClick={incrementarCinco}>+5</button>
        <button type="button" onClick={dobrar}>Dobrar</button>
        <button type="button" onClick={resetar}>Resetar</button>
      </div>
    </section>
  )
}

export default Contador
