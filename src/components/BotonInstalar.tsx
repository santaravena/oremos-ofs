import { useEffect, useState } from 'preact/hooks';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function BotonInstalar() {
  const [eventoInstalacion, setEventoInstalacion] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [esIOS, setEsIOS] = useState(false);
  const [mostrarGuiaIOS, setMostrarGuiaIOS] = useState(false);
  const [instalada, setInstalada] = useState(false);

  useEffect(() => {
    // Detectar si ya está abierta como app instalada
    const modoStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;

    if (modoStandalone) {
      setInstalada(true);
      return;
    }

    // Detectar iPhone / iPad
    const ua = window.navigator.userAgent.toLowerCase();
    const dispositivoIOS =
      /iphone|ipad|ipod/.test(ua) && !('MSStream' in window);
    setEsIOS(dispositivoIOS);

    // Capturar el prompt nativo de Android / Chrome
    const manejarPrompt = (e: Event) => {
      e.preventDefault();
      setEventoInstalacion(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', manejarPrompt);
    window.addEventListener('appinstalled', () => setInstalada(true));

    return () => {
      window.removeEventListener('beforeinstallprompt', manejarPrompt);
    };
  }, []);

  const instalar = async () => {
    if (!eventoInstalacion) return;
    await eventoInstalacion.prompt();
    const { outcome } = await eventoInstalacion.userChoice;
    if (outcome === 'accepted') {
      setInstalada(true);
    }
    setEventoInstalacion(null);
  };

  if (instalada || (!eventoInstalacion && !esIOS)) return null;

  return (
    <div class="mb-6">
      <div class="flex items-center justify-between gap-3 rounded-2xl border border-(--border) bg-(--card) px-4 py-3 shadow-sm">
        <div class="min-w-0">
          <p class="font-libro text-sm font-bold text-(--text)">
            Lleva Oremos en tu celular
          </p>
          <p class="text-xs text-(--muted)">
            Ábrelo rápido y sin internet desde tu pantalla de inicio.
          </p>
        </div>

        {eventoInstalacion ? (
          <button
            onClick={instalar}
            class="shrink-0 rounded-xl bg-(--accent) px-4 py-2 text-xs font-bold text-[#fffdf8] transition active:scale-95"
          >
            Instalar
          </button>
        ) : (
          <button
            onClick={() => setMostrarGuiaIOS(!mostrarGuiaIOS)}
            class="shrink-0 rounded-xl bg-(--accent) px-4 py-2 text-xs font-bold text-[#fffdf8] transition active:scale-95"
          >
            {mostrarGuiaIOS ? 'Cerrar' : 'Cómo instalar'}
          </button>
        )}
      </div>

      {mostrarGuiaIOS && (
        <div class="mt-2 rounded-2xl border border-(--border) bg-(--card) px-4 py-3 text-xs leading-relaxed text-(--text) shadow-sm">
          <p class="mb-1 font-semibold">Para instalar en iPhone:</p>
          <ol class="list-decimal space-y-1 pl-4 text-(--muted)">
            <li>
              Toca el botón <strong>Compartir</strong> (el cuadro con la flecha
              hacia arriba abajo en Safari).
            </li>
            <li>
              Baja un poco y elige <strong>Agregar a inicio</strong>.
            </li>
            <li>
              Toca <strong>Agregar</strong> arriba a la derecha.
            </li>
          </ol>
        </div>
      )}
    </div>
  );
}
