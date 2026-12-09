import { useGetEquipment } from './hooks/useGetEquipment';

function App() {
  const { isLoading, error, data } = useGetEquipment();
  console.log(isLoading, error, data);
  return (
    <main>
      <h1>Hello World</h1>
    </main>
  );
}

export default App;
