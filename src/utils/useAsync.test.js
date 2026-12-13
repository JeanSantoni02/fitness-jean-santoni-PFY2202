import { act, renderHook, waitFor } from '@testing-library/react';
import { useAsync } from './useAsync.js';

describe('useAsync', () => {
  test('expone los datos cuando la promesa se resuelve', async () => {
    const { result } = renderHook(() => useAsync(() => Promise.resolve(['a']), []));
    expect(result.current.cargando).toBe(true);
    await waitFor(() => expect(result.current.cargando).toBe(false));
    expect(result.current.datos).toEqual(['a']);
    expect(result.current.error).toBeNull();
  });

  test('expone el error y permite reintentar', async () => {
    const funcion = jest.fn().mockRejectedValueOnce(new Error('falló')).mockResolvedValueOnce('ok');
    const { result } = renderHook(() => useAsync(funcion, []));
    await waitFor(() => expect(result.current.error).toEqual(new Error('falló')));

    act(() => result.current.recargar());
    await waitFor(() => expect(result.current.datos).toBe('ok'));
    expect(funcion).toHaveBeenCalledTimes(2);
  });

  test('vuelve a ejecutar la función cuando cambian las dependencias', async () => {
    const { result, rerender } = renderHook(({ id }) => useAsync(() => Promise.resolve(id * 2), [id]), {
      initialProps: { id: 1 }
    });
    await waitFor(() => expect(result.current.datos).toBe(2));
    rerender({ id: 5 });
    await waitFor(() => expect(result.current.datos).toBe(10));
  });
});
