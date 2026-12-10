import { useGetEquipment } from './hooks/useGetEquipment';
import { useEquipmentFilter } from './hooks/useEquipmentFilter';
import Error from './components/Error';
import Loading from './components/Loading';
import EquipmentItem from './components/EquipmentItem';
import EquipmentOperations from './components/EquipmentOperations';
import { getMaintenanceStatus } from './utils/equipment';

function App() {
  const { isLoading, error, data, completeMaintenance } = useGetEquipment();
  const { isDueFilter, setDueFilter } = useEquipmentFilter();
  const visibleEquipment = isDueFilter
    ? data?.filter((item) => getMaintenanceStatus(item).isDue)
    : data;

  return (
    <main className="px-4">
      <header className="py-4">
        <h1 className="text-2xl font-bold">Equipment servicing tracker</h1>
      </header>

      {isLoading && <Loading />}

      {data && (
        <section>
          <EquipmentOperations isDueFilter={isDueFilter} onFilterChange={setDueFilter} />
          <div className="mt-4">
            <ul className="space-y-2">
              {visibleEquipment?.map((item) => (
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
