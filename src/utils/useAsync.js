import { useEffect, useState } from 'react';

/*
 * Hook personalizado para consumir las APIs.
 * Ejecuta la función asíncrona cuando cambian las dependencias y expone
 * { datos, cargando, error, recargar }.
 */
export function useAsync(funcionAsync, dependencias) {
  const [intento, setIntento] = useState(0);
  const [resultado, setResultado] = useState({ clave: null, datos: null, error: null });
  const clave = JSON.stringify([...dependencias, intento]);

  useEffect(() => {
    let cancelado = false;
    funcionAsync().then(
      (datos) => !cancelado && setResultado({ clave, datos, error: null }),
      (error) => !cancelado && setResultado({ clave, datos: null, error })
    );
    return () => {
      cancelado = true; // evita actualizar el estado si el componente cambió de ruta
    };
    // La función se vuelve a ejecutar solo cuando cambian las dependencias o se reintenta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave]);

  const cargando = resultado.clave !== clave;
  return {
    datos: cargando ? null : resultado.datos,
    error: cargando ? null : resultado.error,
    cargando,
    recargar: () => setIntento((n) => n + 1)
  };
}
