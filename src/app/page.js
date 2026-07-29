import Image from "next/image";
import styles from "./page.module.css";
import Header from "./components/Header";
import Capa from "./components/Capa";
import Produtos from "./components/Produtos";

export default function Home() {
  return (
    <main>
      <Header />
      <Capa />
      <Produtos />
    </main>
  );
}
