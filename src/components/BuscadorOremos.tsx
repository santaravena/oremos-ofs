import { useMemo, useState } from 'preact/hooks';

interface Oracion {
  numero: number;
  seccion: string;
  intencion: string;
  titulo: string;
  fuente: string;
  texto: string;
}

interface Props {
  oraciones: Oracion[];
}

const normalizar = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export default function BuscadorOremos({ oraciones }: Props) {
  const [consulta, setConsulta] = useState('');

  const filtradas = useMemo(() => {
    const q = normalizar(consulta.trim());
    if (!q) return oraciones;

    return oraciones.filter(
      (o) =>
        String(o.numero) === q ||
        String(o.numero).includes(q) ||
        normalizar(o.titulo).includes(q) ||
        normalizar(o.intencion).includes(q) ||
        normalizar(o.seccion).includes(q) ||
        normalizar(o.texto).includes(q)
    );
  }, [consulta, oraciones]);

  const secciones = useMemo(() => {
    return Array.from(new Set(filtradas.map((o) => o.seccion))).map(
      (nombre) => {
        const items = filtradas.filter((o) => o.seccion === nombre);
        return {
          nombre,
          rango:
            items.length === 1
              ? `${items[0].numero}`
              : `${items[0].numero}–${items[items.length - 1].numero}`,
          items,
        };
      }
    );
  }, [filtradas]);

  return (
    <div>
      {/* Barra de búsqueda */}
      <div class="relative mb-7">
        <span
          class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-(--muted)"
          aria-hidden="true"
        >
          ⌕
        </span>
        <input
          type="search"
          value={consulta}
          onInput={(e) => setConsulta((e.target as HTMLInputElement).value)}
          placeholder="Buscar por número o palabra (ej. 14, paz, Virgen)..."
          class="w-full rounded-2xl border border-(--border) bg-(--card) py-3 pl-10 pr-10 text-sm text-(--text) placeholder:text-(--muted)/70 shadow-sm outline-none transition focus:border-(--accent)"
        />
        {consulta && (
          <button
            onClick={() => setConsulta('')}
            class="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-2 py-0.5 text-sm text-(--muted) hover:bg-(--accent-soft)"
            aria-label="Limpiar búsqueda"
          >
            ✕
          </button>
        )}
      </div>

      {/* Resultados */}
      {secciones.length === 0 ? (
        <div class="rounded-2xl border border-(--border) bg-(--card) p-8 text-center">
          <p class="font-libro text-base text-(--muted)">
            No se encontraron oraciones para «{consulta}».
          </p>
        </div>
      ) : (
        <div class="space-y-8">
          {secciones.map((sec) => (
            <section key={sec.nombre}>
              <div class="mb-3 flex items-baseline justify-between px-1">
                <h2 class="font-libro text-lg font-bold text-(--accent)">
                  {sec.nombre}
                </h2>
                <span class="text-xs font-medium text-(--muted)">
                  N° {sec.rango}
                </span>
              </div>

              <div class="divide-y divide-(--border) overflow-hidden rounded-2xl border border-(--border) bg-(--card) shadow-sm">
                {sec.items.map((o) => (
                  <a
                    key={o.numero}
                    href={`/oracion/${o.numero}`}
                    class="flex items-center gap-4 px-4 py-3.5 transition hover:bg-(--accent-soft) active:bg-(--accent-soft)"
                  >
                    <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--accent-soft) text-sm font-bold text-(--accent)">
                      {o.numero}
                    </span>
                    <div class="min-w-0 flex-1">
                      <p class="font-libro truncate text-[15px] font-semibold text-(--text)">
                        {o.titulo}
                      </p>
                      {o.intencion && (
                        <p class="truncate text-xs italic text-(--muted)">
                          {o.intencion}
                        </p>
                      )}
                    </div>
                    <span class="text-sm text-(--muted)">›</span>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
