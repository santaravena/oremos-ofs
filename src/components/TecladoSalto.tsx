import { useState } from 'preact/hooks';

interface Props {
  numerosDisponibles: number[];
}

export default function TecladoSalto({ numerosDisponibles }: Props) {
  const [abierto, setAbierto] = useState(false);
  const [valor, setValor] = useState('');
  const [error, setError] = useState('');

  const agregar = (digito: string) => {
    setError('');
    if (valor.length < 2) setValor(valor + digito);
  };

  const borrar = () => {
    setError('');
    setValor(valor.slice(0, -1));
  };

  const ir = () => {
    const num = Number(valor);
    if (!valor) return;
    if (numerosDisponibles.includes(num)) {
      window.location.href = `/oracion/${num}`;
    } else {
      setError(`La oración ${num} aún no está cargada`);
    }
  };

  return (
    <>
      <button
        onClick={() => setAbierto(true)}
        class="flex items-center gap-2 rounded-full bg-amber-900 px-4 py-2 text-sm font-semibold text-amber-50 shadow-sm active:scale-95 transition"
      >
        <span>#</span>
        <span>Ir al N°</span>
      </button>

      {abierto && (
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div class="w-full max-w-xs rounded-2xl bg-[#fbf8f1] p-5 text-stone-800 shadow-2xl">
            <div class="mb-3 flex items-center justify-between">
              <span class="text-sm font-semibold uppercase tracking-wide text-amber-900">
                Ir a oración
              </span>
              <button
                onClick={() => {
                  setAbierto(false);
                  setValor('');
                  setError('');
                }}
                class="rounded-lg px-2 py-1 text-lg text-stone-500 hover:bg-stone-200"
              >
                ✕
              </button>
            </div>

            <div class="mb-2 flex h-16 items-center justify-center rounded-xl border-2 border-amber-900/20 bg-white text-4xl font-bold tracking-widest text-amber-950">
              {valor || <span class="text-stone-300">—</span>}
            </div>

            {error && (
              <p class="mb-2 text-center text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <div class="grid grid-cols-3 gap-2">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                <button
                  key={d}
                  onClick={() => agregar(d)}
                  class="rounded-xl bg-white py-4 text-2xl font-semibold shadow-sm border border-stone-200 active:bg-amber-100"
                >
                  {d}
                </button>
              ))}
              <button
                onClick={borrar}
                class="rounded-xl bg-stone-200 py-4 text-lg font-semibold text-stone-700 active:bg-stone-300"
              >
                ⌫
              </button>
              <button
                onClick={() => agregar('0')}
                class="rounded-xl bg-white py-4 text-2xl font-semibold shadow-sm border border-stone-200 active:bg-amber-100"
              >
                0
              </button>
              <button
                onClick={ir}
                class="rounded-xl bg-amber-900 py-4 text-lg font-bold text-amber-50 active:bg-amber-800"
              >
                Ir
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
