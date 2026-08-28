import { useCallback, useEffect, useRef } from "react";

export function useFieldDebounce<TField extends string, TValue>(
  callback: (field: TField, value: TValue) => void,
  delay = 300,
) {
  const timeoutMapRef = useRef<Map<TField, ReturnType<typeof setTimeout>>>(
    new Map(),
  );

  useEffect(() => {
    const timeoutMap = timeoutMapRef.current;

    return () => {
      timeoutMap.forEach((timeout) => {
        clearTimeout(timeout);
      });

      timeoutMap.clear();
    };
  }, []);

  return useCallback(
    (field: TField, value: TValue) => {
      const currentTimeout = timeoutMapRef.current.get(field);

      if (currentTimeout) {
        clearTimeout(currentTimeout);
      }

      const timeout = setTimeout(() => {
        callback(field, value);

        timeoutMapRef.current.delete(field);
      }, delay);

      timeoutMapRef.current.set(field, timeout);
    },
    [callback, delay],
  );
}
