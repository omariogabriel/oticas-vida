import Link from "next/link"
import styles from "./header.module.css"
import Image from "next/image"
import Logo from "../../../../public/logo.png"

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container_header}>
                <Image className={styles.logo} src={Logo} alt="Logo da Ótica" />
                <nav className={styles.nav_bar}>
                    <Link className={styles.link} href={"/"}>Produtos</Link>
                    <Link className={styles.link} href={"/"}>Serviços</Link>
                    <Link className={styles.link} href={"/"}>Contatos</Link>
                </nav>
            </div>
        </header>
    )
}