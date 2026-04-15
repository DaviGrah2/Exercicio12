function CartaoPerfil({ nome, idade, profissao, foto }) {
  const seguir = () => {
    alert(`Você está seguindo ${nome}`)
  }

  return (
    <article className="cartao-perfil card">
      <img src={foto} alt={`Foto de ${nome}`} />
      <div className="cartao-conteudo">
        <h3>{nome}</h3>
        <p><strong>Idade:</strong> {idade} anos</p>
        <p><strong>Profissão:</strong> {profissao}</p>
        <button type="button" onClick={seguir}>Seguir</button>
      </div>
    </article>
  )
}

export default CartaoPerfil
