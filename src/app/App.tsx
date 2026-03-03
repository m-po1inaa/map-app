import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MapPage from '../pages/map/MapPage';
import './styles/App.css';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MapPage />
    </QueryClientProvider>
  );
}
