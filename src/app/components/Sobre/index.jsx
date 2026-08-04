import styles from  "./sobre.module.css"
import Image from "next/image"
import Loja from "../../../../public/loja.png"
import Atendimento from "../../../../public/atendimento.png"

export default function Sobre() {
    return (
        <section className={styles.sobre}>
            <div className={styles.container}>
                <h1>Quem somos nós?</h1>
                <p>Fundada em 2001, em Nova Iguaçu - Rio de Janeiro, a Óticas vida iniciou suas atividades focada no atendimento ao público de renda mais baixa, sempre com o objetivo de proporcionar ao cliente bom atendimento, qualidade e preço baixo.</p>
                <div className={styles.container_cards}>
                    <Image className={styles.card_image} src={Loja} alt="Imagem de uma pessoa pegando um objeto em uma gondola" />
                    <div className={styles.card}>
                        <h2>Nossas Filias</h2>
                        <p>Hoje temos mais de 20 filiais pelo Brasil e na América</p>
                    </div>
                    <div className={styles.card}>
                        <h2>Atendimento flexível</h2>
                        <p>Nossa equipe possui é treinada para te atender</p>
                    </div>
                    <Image className={styles.card_image} src={Atendimento} alt="Imagem de uma mulher de cabelos castanhos realizando atendimento a outra mulher de cabelos loiros" />
                    

                </div>
            </div>
            
        </section>
    )
}