import { Header } from './components/Header';
import { VacancyList } from './components/VacancyList';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F7F8FA' }}>
      <Header />
      <VacancyList />
    </div>
  );
}
