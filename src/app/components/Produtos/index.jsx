import Cards from "../Cards"
import styles from "./produtos.module.css"
import oculosGrau from "../../../../public/oculos01.png"
import oculosTransition from "../../../../public/oculos02.png"
import oculosDeSol from "../../../../public/oculos03.png"
import oculosInfantil from "../../../../public/oculos04.png"

export default function Produtos() {
    return (
        <section className={styles.produtos}>
            <div className={styles.container}>
                <h3>Nossos produtos</h3>
                <p>Trabalhamos com óculos de grau, óculos de sol, lentes transition nos modelos masculino, feminino e infantil.</p>
                <p>Todos os nossos preços são acessíveis e contam com a melhor qualidade do mercado.</p>
                <div className={styles.container_cards}>
                    <Cards
                        titulo={"Óculos de Grau"}
                        imagem={oculosGrau}
                        alt={"Imagem de um óculos de grau"}
                        preco={"R$ 500,00"}

                    />
                    <Cards
                        titulo={"Óculos Transition"}
                        imagem={oculosTransition}
                        alt={"Imagem de um óculos transition"}
                        preco={"R$ 750,00"}

                    />
                    <Cards
                        titulo={"Óculos de Sol"}
                        imagem={oculosDeSol}
                        alt={"Imagem de um óculos de sol"}
                        preco={"R$ 700,00"}

                    />
                    <Cards
                        titulo={"Óculos Infatil"}
                        imagem={oculosInfantil}
                        alt={"Imagem de um óculos infantil"}
                        preco={"R$ 500,00"}

                    />
                </div>

                <h4>Todos nossos produtos incluem:</h4>
                <ul>
                    <li>Garantia de 1 ano</li>
                    <li>Manutenção preventiva</li>
                    <li>Descontos especiais na compra da segunda unidade</li>
                    <li>Flexibilidade de pagamento</li>
                </ul>
            </div>
        </section>
    )
}