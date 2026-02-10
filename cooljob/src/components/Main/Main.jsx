import SearchBar from "../SearchBar/SearchBar";
import styles from "./Main.module.css";
import Partners from "../Partners/Partners";
import Categories from "../Categories/Categories";

function Main() {
  return (
    <main className={styles.main_container}>
      <SearchBar />
      <Partners />
      <Categories />
    </main>
  );
}

export default Main;
