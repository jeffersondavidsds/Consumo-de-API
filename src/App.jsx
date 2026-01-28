// 1º Passo: Importação 
import { useState, useEffect } from "react"
import axios from 'axios'


function App() {

  // 2º Passo: Inicializando um estado que começa vazio e vai atualizar recebendo a nossa API
  const [info, setInfo] = useState([])
  //  info começa como [] porque esperamos receber uma lista (array) de produtos.
  // setInfo atualiza esse estado quando chegarem os dados.

  // 3º Passo: Criar função assíncrona para fazer a requisição da API

  // Uma função assíncrona é uma função que permite ao código continuar rodando enquanto espera por algo (nesse caso será a requisição (resposta) da API). Ela usa uma coisa chamada de async para ser declarada e await para esperar a resposta.

  // async: Indica que a função vai esperar a resposta da API chegar sem bloquear o restante do site
  const pegarDados = async () => {
    // axios pegue os dados da API
    const dados = await axios.get('https://fakestoreapi.com/products')
    // vamos atualizar o estado
    setInfo(dados.data)
  }

  // 4º Passo: Chamar a função no useEffect

  // useEffect: é usado para lidar com efeitos colaterias nos nossos componentes

  // Dentro dele, temos a chamada da função ‘pegarDados()’. Essa função será executada apenas uma vez, porque passamos um array vazio ([]) como dependência.

  useEffect(() => {
    pegarDados()
  }, [])

  return (
    <>
      <h1>API</h1>
      <h2>Application Programming Interface - Interface de Promagração de Aplicações</h2>

      <section>
        {
          info.map((item) => (
            <div key={item.id}>
              <h3>{item.title}</h3>
              <p>R$ {item.price}</p>
              <img src={item.image} alt={item.title} width="150" />
            </div>
          ))


        }
      </section>
    </>
  )
}

export default App