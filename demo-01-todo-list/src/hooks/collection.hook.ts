import { useState } from 'react';

type useCollectionType<T> = [
  T[],
  {
    add: (element: T) => void;
    update: (id: string, val: Partial<T>) => void;
    remove: (id: string) => void;
  }
];

export function useCollection<T extends { id: string; }>(initialTab: T[] = []): useCollectionType<T> {

  const [data, setData] = useState<T[]>(initialTab);

  const add = (element: T) => {
    setData(data => [...data, element]);
  };

  const update = (id: string, element: Partial<T>) => {
    setData(data => data.map(d => d.id !== id ? d : { ...d, ...element }));
  };

  const remove = (id: string) => {
    setData(data => data.filter(d => d.id !== id));
  };

  return [data, { add, update, remove }];
}