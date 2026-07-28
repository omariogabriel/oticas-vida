import styles from "./capa.module.css"

export default function Capa() {
    return (
        <section className={styles.capa}>
            <div className={styles.container}>
                <div className={styles.container_texto}>
                    <span>Preço baixo em</span>
                    <h1>Óculos de <br/> Grau e de Sol</h1>
                    <span>Você só encontra aqui.</span>
                </div>
            </div>
        </section>
    )
}