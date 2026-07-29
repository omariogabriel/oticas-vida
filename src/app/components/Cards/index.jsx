import styles from "./cards.module.css";
import Image from "next/image";

export default function Cards(props) {
    return (
        <div className={styles.card}>
            <h1>{props.titulo}</h1>
            <Image className={styles.imagem} src={props.imagem} alt={props.alt} loading="eager" />
            <span>{props.preco}</span>
        </div>
    )
}