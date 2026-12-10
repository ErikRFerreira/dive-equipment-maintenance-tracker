import { useSyncExternalStore } from 'react';

const FILTER_CHANGE_EVENT = 'equipment-filter-change';

function subscribe(callback: () => void) {
  window.addEventListener('popstate', callback);
  window.addEventListener(FILTER_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener(FILTER_CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  return new URLSearchParams(window.location.search).get('filter') === 'due';
}

export function useEquipmentFilter() {
  const isDueFilter = useSyncExternalStore(subscribe, getSnapshot);

  function setDueFilter(enabled: boolean) {
    const url = new URL(window.location.href);
    if (enabled) {
      url.searchParams.set('filter', 'due');
    } else {
      url.searchParams.delete('filter');
    }

    if (url.href === window.location.href) return;
    window.history.pushState(null, '', url);
    window.dispatchEvent(new Event(FILTER_CHANGE_EVENT));
  }

  return { isDueFilter, setDueFilter };
}
