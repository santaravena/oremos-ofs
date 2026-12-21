import { useEffect, useState } from 'preact/hooks';

type Tema = 'papel' | 'claro' | 'noche';

const TAMANOS = [16, 18, 20, 22, 24, 26];
const CLAVE_TEMA = 'oremos-tema';
const CLAVE_TAMANO = 'oremos-tamano';

export default function ControlesLectura() {
  const [abierto, setAbierto] = useState(false);
  const [tema, setTema] = useState<Tema>('papel');
  const [indiceTamano, setIndiceTamano] = useState(1); // 18px por defecto

  useEffect(() => {
    const temaGuardado = localStorage.getItem(CLAVE_TEMA) as Tema | null;
    if (temaGuardado && ['papel', 'claro', 'noche'].includes(temaGuardado)) {
      setTema(temaGuardado);
      document.documentElement.dataset.theme = temaGuardado;
    }

    const tamanoGuardado = Number(localStorage.getItem(CLAVE_TAMANO));
    const idx = TAMANOS.indexOf(tamanoGuardado);
    if (idx !== -1) {
      setIndiceTamano(idx);
      document.documentElement.style.setProperty(
        '--font-oracion',
        `${TAMANOS[idx]}px`
      );
    }
  }, []);

  const cambiarTema = (nuevoTema: Tema) => {
    setTema(nuevoTema);
    document.documentElement.dataset.theme = nuevoTema;
    localStorage.setItem(CLAVE_TEMA, nuevoTema);
  };

  const cambiarTamano = (nuevoIndice: number) => {
    if (nuevoIndice < 0 || nuevoIndice >= TAMANOS.length) return;
    setIndiceTamano(nuevoIndice);
    const px = TAMANOS[nuevoIndice];
    document.documentElement.style.setProperty('--font-oracion', `${px}px`);
    localStorage.setItem(CLAVE_TAMANO, String(px));
  };

  return (
    <div class="relative">
      <button
        type="button"
        onClick={() => setAbierto(!abierto)}
        class="flex h-10 items-center gap-1 rounded-xl border border-(--border) bg-(--card) px-3 text-sm font-bold text-(--text) shadow-sm transition hover:bg-(--accent-soft) active:scale-95"
        aria-label="Ajustes de lectura"
        aria-expanded={abierto}
      >
        <span>Aa</span>
      </button>

      {abierto && (
        <div
          class="fixed inset-0 z-40"
          onClick={() => setAbierto(false)}
          aria-hidden="true"
        />
      )}

      {abierto && (
        <div class="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-(--border) bg-(--card) p-4 shadow-xl">
          {/* Tamaño de letra */}
          <div class="mb-4">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-(--muted)">
              Tamaño de letra
            </p>
            <div class="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => cambiarTamano(indiceTamano - 1)}
                disabled={indiceTamano === 0}
                class="flex-1 rounded-xl border border-(--border) bg-(--bg) py-2 text-sm font-bold text-(--text) transition active:scale-95 disabled:opacity-40"
              >
                A-
              </button>
              <span class="min-w-10 text-center text-xs font-medium text-(--muted)">
                {TAMANOS[indiceTamano]}px
              </span>
              <button
                type="button"
                onClick={() => cambiarTamano(indiceTamano + 1)}
                disabled={indiceTamano === TAMANOS.length - 1}
                class="flex-1 rounded-xl border border-(--border) bg-(--bg) py-2 text-base font-bold text-(--text) transition active:scale-95 disabled:opacity-40"
              >
                A+
              </button>
            </div>
          </div>

          {/* Tema */}
          <div>
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-(--muted)">
              Tema
            </p>
            <div class="grid grid-cols-3 gap-2">
              {(['papel', 'claro', 'noche'] as Tema[]).map((t) => {
                const activo = tema === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => cambiarTema(t)}
                    class={`rounded-xl border py-2 text-xs font-semibold capitalize transition active:scale-95 ${
                      activo
                        ? 'border-(--accent) bg-(--accent) text-[#fffdf8]'
                        : 'border-(--border) bg-(--bg) text-(--text) hover:bg-(--accent-soft)'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}