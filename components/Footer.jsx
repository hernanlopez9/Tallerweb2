import styles from '../style/Footer.module.css';
import { Text, Group } from '@mantine/core';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Group justify="center" p="sm">
        <Text size="sm">© 2026 - Todos los derechos reservados</Text>
      </Group>
    </footer>
  );
}