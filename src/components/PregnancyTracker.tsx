import { useMemo, useState } from 'react';
import { FETAL_WEEKS, buildWhatsAppUrl } from '../data/femsenseData';
import { calculatePregnancyFromFur } from '../utils/clinical';

interface Props {
  onAttachToBooking: (summary: string) => void;
}

export function PregnancyTracker({ onAttachToBooking }: Props) {
  const [subTab, setSubTab] = useState<'size' | 'calc' | 'movements'>('size');
  const [week, setWeek] = useState<number>(16);
  const [fur, setFur] = useState<string>('');
  const [movements, setMovements] = useState<number>(0);

  const currentInfo = useMemo(() => {
    const exact = FETAL_WEEKS.find((w) => w.week === week);
    if (exact) return exact;
    const nearest = FETAL_WEEKS.reduce((prev, curr) =>
      Math.abs(curr.week - week) < Math.abs(prev.week - week) ? curr : prev,
    );
    return {
      ...nearest,
      week,
      trimester: week <= 13 ? '1.º Trimestre' : week <= 27 ? '2.º Trimestre' : '3.º Trimestre',
    };
  }, [week]);

  const calcResult = useMemo(() => (fur ? calculatePregnancyFromFur(fur) : null), [fur]);

  const summaryText = `Embarazo Sem ${week} (${currentInfo.trimester}) · Ref: ${currentInfo.fruit} · Movimientos hoy: ${movements}`;

  return (
    <section className="space-y-4">
      <div className="rounded-3xl border border-roseOutline bg-white p-5 flex items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-block rounded-full bg-roseSurface px-3 py-0.5 text-xs font-semibold text-rosePrimary">
            {currentInfo.trimester} · Semana {week}
          </span>
          <h2 className="text-xl font-bold text-roseText">Mi Embarazo y Bebé</h2>
          <p className="text-xs text-roseTextMuted">
            Tamaño aproximado: {currentInfo.fruit} ({currentInfo.lengthCm})
          </p>
        </div>
        <div className="rounded-2xl bg-roseSurface px-4 py-3 text-center text-xs font-bold text-rosePrimary">
          Sem {week}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'size', label: 'Tamaño del bebé' },
          { id: 'calc', label: 'Calculadora FUM / Eco' },
          { id: 'movements', label: 'Movimientos' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id as typeof subTab)}
            className={`rounded-full px-4 py-2 text-xs font-semibold ${
              subTab === t.id
                ? 'bg-rosePrimary text-white'
                : 'border border-roseOutline bg-white text-roseText'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {subTab === 'size' && (
        <div className="rounded-3xl border border-roseOutline bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setWeek((w) => Math.max(4, w - 1))}
              className="h-9 w-9 rounded-full border border-roseOutline text-lg font-bold text-rosePrimary"
            >
              −
            </button>
            <div className="text-center">
              <p className="text-2xl font-bold text-roseText">Semana {week}</p>
              <p className="text-xs text-roseTextMuted">{currentInfo.trimester}</p>
            </div>
            <button
              type="button"
              onClick={() => setWeek((w) => Math.min(40, w + 1))}
              className="h-9 w-9 rounded-full border border-roseOutline text-lg font-bold text-rosePrimary"
            >
              +
            </button>
          </div>

          <input
            type="range"
            min={4}
            max={40}
            value={week}
            onChange={(e) => setWeek(Number(e.target.value))}
            className="w-full accent-rosePrimary"
          />

          <div className="flex flex-wrap gap-2">
            {[8, 12, 16, 20, 24].map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWeek(w)}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  week === w
                    ? 'bg-rosePrimary text-white'
                    : 'border border-roseOutline bg-roseSurface text-roseText'
                }`}
              >
                Sem {w}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-roseSurface p-4 text-center space-y-2">
            <p className="text-lg font-bold text-roseText">{currentInfo.fruit}</p>
            <div className="flex justify-center gap-2 text-xs">
              <span className="rounded-full bg-white px-3 py-1 font-semibold">
                Largo aprox: {currentInfo.lengthCm}
              </span>
              <span className="rounded-full bg-white px-3 py-1 font-semibold">
                Peso aprox: {currentInfo.weightGrams}
              </span>
            </div>
            <div className="rounded-xl bg-white/90 p-3 text-left text-xs text-roseText space-y-1">
              <p className="font-bold text-rosePrimary">Desarrollo de tu bebé</p>
              <p>{currentInfo.development}</p>
              <p className="text-roseTextMuted">Consejo para ti: {currentInfo.tip}</p>
            </div>
          </div>
        </div>
      )}

      {subTab === 'calc' && (
        <div className="rounded-3xl border border-roseOutline bg-white p-5 space-y-3">
          <label className="block space-y-1 text-xs font-semibold">
            <span>Fecha de última menstruación (FUM)</span>
            <input
              type="date"
              value={fur}
              onChange={(e) => setFur(e.target.value)}
              className="w-full rounded-xl border border-roseOutline px-3 py-2 text-sm"
            />
          </label>
          {calcResult && (
            <div className="rounded-2xl bg-roseSurface p-3.5 text-xs space-y-1">
              <p className="font-bold">
                EG estimada: {calcResult.weeks} sem {calcResult.days} días ({calcResult.trimester})
              </p>
              <p>FPP: {calcResult.fpp.toLocaleDateString('es-EC')}</p>
            </div>
          )}
        </div>
      )}

      {subTab === 'movements' && (
        <div className="rounded-3xl border border-roseOutline bg-white p-5 space-y-3 text-center">
          <p className="text-sm font-semibold">Registro diario de movimientos fetales</p>
          <p className="text-3xl font-bold text-rosePrimary">{movements}</p>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setMovements((m) => m + 1)}
              className="rounded-xl bg-rosePrimary px-4 py-2 text-xs font-semibold text-white"
            >
              + Registrar movimiento
            </button>
            <button
              type="button"
              onClick={() => setMovements(0)}
              className="rounded-xl border border-roseOutline px-4 py-2 text-xs font-semibold"
            >
              Reiniciar
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onAttachToBooking(summaryText)}
          className="rounded-xl bg-rosePrimary py-2.5 px-3 text-xs font-semibold text-white"
        >
          Adjuntar semana a mi cita
        </button>
        <a
          href={buildWhatsAppUrl(`Hola FEMSENSE.EC, ${summaryText}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-xl border border-rosePrimary bg-roseSurface py-2.5 px-3 text-xs font-semibold text-rosePrimary"
        >
          Consultar control por WhatsApp
        </a>
      </div>
    </section>
  );
}
