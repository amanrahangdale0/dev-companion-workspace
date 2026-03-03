import { AppProvider } from '@/context/AppContext';
import MainLayout from '@/components/ide/MainLayout';

const Index = () => {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
};

export default Index;
