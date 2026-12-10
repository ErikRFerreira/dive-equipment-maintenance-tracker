import { useGetEquipment } from './hooks/useGetEquipment';
import Error from './components/Error';
import Loading from './components/Loading';
import EquipmentItem from './components/EquipmentItem';
import EquipmentOperations from './components/EquipmentOperations';

function App() {
  const { isLoading, error, data } = useGetEquipment();
  console.log(isLoading, error, data);

  return (
    <main>
      <header>
        <h1>Equipment servicing tracker</h1>
      </header>

      {isLoading && <Loading />}

      {data && (
        <section>
          <EquipmentOperations />
          <div>
            <h2 className="text-xl font-bold mb-4">Equipment List</h2>
            <ul className="space-y-2">
              {data.map((item) => (
                <EquipmentItem key={item.id} equipmentItem={item} />
              ))}
            </ul>
          </div>
        </section>
      )}

      {error && <Error message={error.message} />}
    </main>
  );
}

export default App;
