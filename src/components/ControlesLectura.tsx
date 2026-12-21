import { useEffect, useState } from 'preact/hooks';

const TAMAÑOS = ['1.05rem', '1.2rem', '1.35rem', '1.55rem', '1.75rem'];

export default function ControlesLectura() {
  const [abierto, setAbierto] = useState(false);
  const [idxTam, setIdxTam] = useState(1);
  const [tema, setTema] = useState('papel');

  useEffect(() => {
    const tamGuardado = localStorage.getItem('oremos-tamano');
    const temaGuardado = localStorage.getItem('oremos-tema') || 'papel';

    if (tamGuardado !== null) {
      const idx = Number(tamGuardado);
      setIdxTam(idx);
      aplicarTamaño(idx);
    }
    setTema(temaGuardado);
    document.documentElement.dataset.tema = temaGuardado;
  }, []);

  const aplicarTamaño = (idx: number) => {
    const el = document.getElementById('texto-oracion');
    if (el) {
      el.style.fontSize = TAMAÑOS[idx];
    }
  };

  const cambiarTamaño = (delta: number) => {
    const nuevo = Math.min(TAMAÑOS.length - 1, Math.max(0, idxTam + delta));
    setIdxTam(nuevo);
    localStorage.setItem('oremos-tamano', String(nuevo));
    aplicarTamaño(nuevo);
  };

  const cambiarTema = (nuevoTema: string) => {
    setTema(nuevoTema);
    localStorage.setItem('oremos-tema', nuevoTema);
    document.documentElement.dataset.tema = nuevoTema;
  };

  return (
    <div class="relative">
      <button
        onClick={() => setAbierto(!abierto)}
        class="flex items-center gap-1.5 rounded-full border border-(--border)] bg-(--card)] px-3 py-1.5 text-sm font-semibold text-(--text)] shadow-sm transition active:scale-95"
        aria-label="Ajustes de lectura"
      >
        <span>Aa</span>
      </button>

      {abierto && (
        <div class="absolute right-0 top-11 z-40 w-56 rounded-2xl border border-(--border)] bg-(--card)] p-4 shadow-xl">
          <p class="mb-2 text-[11px] font-semibold uppercase tracking-wider text-(--muted)]">
            Tamaño de letra
          </p>
          <div class="mb-4 flex items-center gap-2">
            <button
              onClick={() => cambiarTamaño(-1)}
              disabled={idxTam === 0}
              class="flex-1 rounded-xl border border-(--border)] py-2 text-sm font-bold text-(--text)] disabled:opacity-30 active:bg-(--accent-soft)]"
            >
              A-
            </button>
            <button
              onClick={() => cambiarTamaño(1)}
              disabled={idxTam === TAMAÑOS.length - 1}
              class="flex-1 rounded-xl border border-(--border)] py-2 text-lg font-bold text-(--text)] disabled:opacity-30 active:bg-(--accent-soft)]"
            >
              A+
            </button>
          </div>

          <p class="mb-2 text-[11px] font-semibold uppercase tracking-wider text-(--muted)]">
            Fondo
          </p>
          <div class="grid grid-cols-3 gap-2">
            <button
              onClick={() => cambiarTema('papel')}
              class={`rounded-xl border py-2 text-xs font-semibold ${
                tema === 'papel'
                  ? 'border-(--accent)] bg-[#f8f3e8] text-[#2c241e]'
                  : 'border-(--border)] bg-[#f8f3e8]/60 text-[#2c241e]'
              }`}
            >
              Papel
            </button>
            <button
              onClick={() => cambiarTema('claro')}
              class={`rounded-xl border py-2 text-xs font-semibold ${
                tema === 'claro'
                  ? 'border-(--accent)] bg-white text-stone-900'
                  : 'border-(--border)] bg-white/70 text-stone-900'
              }`}
            >
              Claro
            </button>
            <button
              onClick={() => cambiarTema('noche')}
              class={`rounded-xl border py-2 text-xs font-semibold ${
                tema === 'noche'
                  ? 'border-(--accent)] bg-[#171412] text-[#ede4d8]'
                  : 'border-(--border)] bg-[#171412]/85 text-[#ede4d8]'
              }`}
            >
              Noche
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
