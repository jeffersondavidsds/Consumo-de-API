
import { useEffect } from "react"
import { useState } from "react"
import axios from "axios"
import styles from "./Produtos.module.scss"

function Produtos() {


  const [info, setInfo] = useState([])

  const pegarDados = async () => {
     
      const response = await axios.get(
        "https://fakestoreapi.com/products")
  setInfo(response.data)
}

  useEffect(() => {
    pegarDados()
  }, [])

  return (
    <>
    <section className={styles.caixasProdutos}>
    {
      info.map((item) => (
        <article key={item.id}>
          <h2>{item.title}</h2>
          <img src={item.image} alt={item.title} width="100" />
          <p>{item.description}</p>
          <h3>Preço: R$ {item.price}</h3>
          
        </article>
      ))
    }
    </section>
    </>
  )
}

export default Produtos