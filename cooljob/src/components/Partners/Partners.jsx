import styles from "./Partners.module.css";
import DisneyLogo from "../../assets/Disney.svg";
import FacebookLogo from "../../assets/Facebook_main.svg";
import MicrosoftLogo from "../../assets/Microsoft.svg";
import SonyLogo from "../../assets/Sony.svg";
import ColaLogo from "../../assets/CocaCola.svg";

const companies = [
  { id: 1, name: "Disney", src: DisneyLogo },
  { id: 2, name: "Facebook", src: FacebookLogo },
  { id: 3, name: "Microsoft", src: MicrosoftLogo },
  { id: 4, name: "Sony", src: SonyLogo },
  { id: 5, name: "Cola", src: ColaLogo },
];

function Partners() {
  return (
    <div className={styles.partners_bar}>
      <div className={styles.container}>
        <p className={styles.title}>Помогаем найти работу:</p>
        <div className={styles.logos}>
          {companies.map((logo) => (
            <img
              key={logo.id}
              src={logo.src}
              alt={logo.name}
              className={styles.logo_img}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Partners;
