import { useGetEquipment } from './hooks/useGetEquipment';
import Error from './components/Error';
import Loading from './components/Loading';
import EquipmentItem from './components/EquipmentItem';
import EquipmentOperations from './components/EquipmentOperations';

function App() {
  const { isLoading, error, data, completeMaintenance } = useGetEquipment();

  return (
    <main>
      <header>
        <h1>Equipment servicing tracker</h1>
      </header>

      {isLoading && <Loading />}

      {data && (
        <section>
          <EquipmentOperations />
          <div className="mt-4">
            <ul className="space-y-2">
              {data.map((item) => (
                <EquipmentItem
                  key={item.id}
                  equipmentItem={item}
                  onMaintenanceComplete={completeMaintenance}
                />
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
