import { useState } from 'react';

export function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
<<<<<<< HEAD

  return [
    value,
    {
      toggle: () => setValue((v) => !v),
      setTrue: () => setValue(true),
      setFalse: () => setValue(false),
    },
  ];
=======
  return [value, {
    toggle: () => setValue(v => !v),
    setTrue: () => setValue(true),
    setFalse: () => setValue(false)
  }];
>>>>>>> 4b9895ec6782494d0e8063f0045e76bab42d7ae2
}