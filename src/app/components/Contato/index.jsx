import styles from "./contato.module.css"
import Image from "next/image"
import Facebook from "../../../../public/fb.png"
import Instagram from "../../../../public/ig.png"
import Email from "../../../../public/email.png"
import Local from "../../../../public/local.png"
import Telefone from "../../../../public/telefone.png"
import Twiter from "../../../../public/tt.png"

export default function Contato(){
    return (
        <section className={styles.contato}>
            <div className={styles.container}>
                <h1>Fale Conosco</h1>
                <p>Não perca tempo, venha conhecer uma de nossas lojas ou entre em contato através de nossas redes sociais ou da central de atendimento</p>
                <div className={styles.box_container}>
                    <div className={styles.box_contatos}>
                        <h2>Contato</h2>
                        <div>
                            <Image src={Local} alt="Pino de Localização" />
                            <span>Nova Iguaçu, RJ</span>
                        </div>
                        <div>
                            <Image src={Telefone} alt="Icone de Telefone" />
                            <span>(21) 9999-9999</span>
                        </div>
                        <div>
                            <Image src={Email} alt="Icone de Envelope" />
                            <span>contato@oticavida.com</span>
                        </div>
                    </div>

                    <div className={styles.box_redes}>
                        <h2>Nossas Redes Sociais</h2>
                        <div>
                            <Image src={Facebook} alt="Icone do Facebook" />
                            <span>/OticaVida</span>
                        </div>
                        <div>
                            <Image src={Instagram} alt="Icone do Instagram" />
                            <span>@oticavidarj</span>
                        </div>
                        <div>
                            <Image src={Twiter} alt="Icone do Twitter" />
                            <span>@oticavidarj</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}