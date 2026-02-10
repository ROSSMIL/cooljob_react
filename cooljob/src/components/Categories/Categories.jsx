import styles from "./Categories.module.css";
import ArrowIcon from "../../assets/arrow-right.svg";

import FinanceIcon from "../../assets/finance.svg";
import TruckIcon from "../../assets/truck.svg";
import DesignIcon from "../../assets/design.svg";
import RestIcon from "../../assets/rest.svg";
import MedIcon from "../../assets/med.svg";
import MultiIcon from "../../assets/multi.svg";
import SupportIcon from "../../assets/support.svg";
import ManagementIcon from "../../assets/management.svg";
import SalesIcon from "../../assets/sales.svg";

const categoriesData = [
  { id: 1, title: "Финансы", icon: FinanceIcon },
  { id: 2, title: "Грузоперевозки", icon: TruckIcon },
  { id: 3, title: "Дизайн", icon: DesignIcon },
  { id: 4, title: "Ресторанный бизнес", icon: RestIcon },
  { id: 5, title: "Медицина", icon: MedIcon },
  { id: 6, title: "Мультимедиа", icon: MultiIcon },
  { id: 7, title: "Служба поддержки", icon: SupportIcon },
  { id: 8, title: "Менеджмент", icon: ManagementIcon },
  { id: 9, title: "Продажи", icon: SalesIcon },
];

function Categories() {
  return (
    <section className={styles.categories_section}>
      <div className={styles.container}>
        <h2 className={styles.main_title}>
          Работа <br /> по категориям
        </h2>

        <div className={styles.grid_container}>
          {categoriesData.map((cat) => (
            <div key={cat.id} className={styles.card}>
              <img src={cat.icon} alt={cat.title} className={styles.icon} />
              <p className={styles.card_title}>{cat.title}</p>
            </div>
          ))}

          <div className={`${styles.card} ${styles.more_card}`}>
            <img src={ArrowIcon} alt="arrow" className={styles.icon} />
            <p className={styles.card_title}>
              Больше <br /> категорий
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Categories;
