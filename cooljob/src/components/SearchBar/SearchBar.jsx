import styles from "./SearchBar.module.css";
import SearchIcon from "../../assets/search.svg";
import LocationIcon from "../../assets/location.svg";

function SearchBar() {
  return (
    <section className={styles.search_section}>
      <div className={styles.search_div}>
        <h1 className={styles.search_title}>
          Один клик
          <br />и работа в кармане
        </h1>

        <div className={styles.form_container}>
          <form className={styles.form}>
            <div className={styles.input_group}>
              <img
                src={SearchIcon}
                alt="search"
                className={styles.input_icon}
              />
              <input
                placeholder="Должность или компания"
                className={styles.first_input}
              />
            </div>

            <span className={styles.form_span} />

            <div className={`${styles.input_group} ${styles.second_group}`}>
              <img
                src={LocationIcon}
                alt="location"
                className={styles.input_icon}
              />
              <input
                placeholder="Город, Страна"
                className={styles.second_input}
              />
            </div>

            <button type="button" className={styles.form_button}>
              Поиск
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default SearchBar;
