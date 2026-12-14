import HomePage from "./HomePage";
import { Shell } from "./components";

// Главная страница на русском
export default function Home() {
  return (
    <Shell lang="ru">
      <HomePage lang="ru" />
    </Shell>
  );
}
