import styles from '../style/Sidebar.module.css';
import { FaHome, FaUser, FaCog } from 'react-icons/fa';

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><FaHome /> Inicio</li>
        <li><FaUser /> Perfil</li>
        <li><FaCog /> Configuración</li>
      </ul>
    </aside>
  );
}