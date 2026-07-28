import Image from "next/image";
import styles from "./page.module.css";
import Header from "./components/Header";
import Capa from "./components/Capa";

export default function Home() {
  return (
    <main>
      <Header />
      <Capa />
    </main>
  );
}
