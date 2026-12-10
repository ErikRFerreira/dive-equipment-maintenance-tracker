import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Equipment } from '../types/equipment';
import { formatDate } from '@/utils/date';
import { getMaintenanceStatus } from '@/utils/equipment';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Item, ItemContent, ItemTitle } from '@/components/ui/item';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

type EquipmentItemProps = {
  equipmentItem: Equipment;
  onMaintenanceComplete: (id: string) => void;
};

function EquipmentItem({
  equipmentItem,
  onMaintenanceComplete,
}: EquipmentItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { history, lastServiced, nextDue, isDue } =
    getMaintenanceStatus(equipmentItem);

  return (
    <li>
      <Item variant="outline" className="px-4 py-4 text-left">
        <ItemContent className="min-w-0">
          <Collapsible
            open={isOpen}
            onOpenChange={setIsOpen}
            className="w-full"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <ItemTitle>{equipmentItem.name}</ItemTitle>
                  <Badge variant="secondary">{equipmentItem.category}</Badge>
                  {isDue && <Badge variant="destructive">DUE</Badge>}
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
                  <Badge variant="outline">
                    Last serviced:{' '}
                    {lastServiced ? (
                      <time dateTime={lastServiced}>
                        {formatDate(lastServiced)}
                      </time>
                    ) : (
                      'Not yet serviced'
                    )}
                  </Badge>
                  {lastServiced && (
                    <Badge variant="outline">
                      Next due:{' '}
                      {nextDue ? (
                        <time dateTime={nextDue}>{formatDate(nextDue)}</time>
                      ) : (
                        'Date out of range'
                      )}
                    </Badge>
                  )}
                </div>
              </div>
              <CollapsibleTrigger
                aria-label={`${isOpen ? 'Hide' : 'Show'} details for ${equipmentItem.name}`}
                render={
                  <Button variant="outline" size="sm" className="shrink-0" />
                }
              >
                {isOpen ? 'Hide details' : 'Show details'}
                <ChevronDown
                  aria-hidden="true"
                  className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="mt-4 border-t pt-4">
              <div
                className={`grid gap-4 sm:grid-cols-2 ${isDue ? 'lg:grid-cols-3' : ''}`}
              >
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Maintenance interval
                  </p>
                  <p className="mt-1">
                    {equipmentItem.maintenanceIntervalDays} days
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Service history
                  </p>
                  {history.length ? (
                    <ul className="mt-1 flex flex-wrap gap-2">
                      {history.map((date, index) => (
                        <li
                          key={`${date}-${index}`}
                          className="rounded-md bg-muted px-2 py-1 text-xs"
                        >
                          <time dateTime={date}>{formatDate(date)}</time>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">
                      No service history yet.
                    </p>
                  )}
                </div>
                {isDue && (
                  <div className="lg:justify-self-end">
                    <Button
                      type="button"
                      onClick={() => onMaintenanceComplete(equipmentItem.id)}
                    >
                      Mark maintenance complete
                    </Button>
                  </div>
                )}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </ItemContent>
      </Item>
    </li>
  );
}

export default EquipmentItem;
