import { useMemo, useState } from 'react';
import { calculateCycleWindow, calculatePregnancyFromFur } from '../utils/clinical';

interface Props {
  onAttachSummaryToBooking: (summaryText: string) => void;
}

export function CalculatorsPanel({ onAttachSummaryToBooking }: Props) {
  const [fur, setFur] = useState('');
  const [cycleLength, setCycleLength] = useState(28);

  // Tamizaje IVU y triaje orientativo
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [fever, setFever] = useState(false);
  const [flankPain, setFlankPain] = useState(false);
  const [pregnantFlag, setPregnantFlag] = useState(false);

  const pregnancy = useMemo(() => (fur ? calculatePregnancyFromFur(fur) : null), [fur]);
  const cycle = useMemo(
    () => (fur ? calculateCycleWindow(fur, cycleLength) : null),
    [fur, cycleLength],
  );

  const toggleSymptom = (label: string) => {
    setSymptoms((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label],
    );
  };

  const triage = useMemo(() => {
    if (fever || flankPain) {
      return {
        level: 'Rojo / Naranja — Valoración urgente',
        classes: 'bg-trafficRedBg text-trafficRedAccent border-trafficRedAccent/30',
        advice:
          'Signos de alarma (fiebre o dolor lumbar). Acude a urgencias o solicita atención prioritaria.',
      };
    }
    if (pregnantFlag && symptoms.length > 0) {
      return {
        level: 'Naranja — Prioridad obstétrica',
        classes:
          'bg-manchesterOrangeBg text-manchesterOrangeAccent border-manchesterOrangeAccent/30',
        advice: 'Síntomas urinarios en embarazo requieren evaluación médica pronta.',
      };
    }
    if (symptoms.length >= 2) {
      return {
        level: 'Amarillo — Consulta programada corta',
        classes: 'bg-trafficAmberBg text-trafficAmberAccent border-trafficAmberAccent/30',
        advice: 'Hidratación adecuada y consulta ginecológica/médica en las próximas 24–48 h.',
      };
    }
    return {
      level: 'Verde — Orientación preventiva',
      classes: 'bg-trafficGreenBg text-trafficGreenAccent border-trafficGreenAccent/30',
      advice: 'Sin signos agudos reportados. Puedes agendar control rutinario.',
    };
  }, [fever, flankPain, pregnantFlag, symptoms]);

  const fmt = (d: Date) => d.toLocaleDateString('es-EC');

  const buildSummary = () => {
    const parts = [`Triaje: ${triage.level}`];
    if (pregnancy) {
      parts.push(
        `EG aprox: ${pregnancy.weeks}s ${pregnancy.days}d (FPP ${fmt(pregnancy.fpp)})`,
      );
    }
    if (symptoms.length) parts.push(`Síntomas: ${symptoms.join(', ')}`);
    onAttachSummaryToBooking(parts.join(' | '));
  };

  return (
    <section className="grid gap-4 lg:grid-cols-2">
      {/* Calculadora obstétrica y de ciclo */}
      <div className="space-y-4 rounded-3xl border border-roseOutline bg-white p-5">
        <h2 className="text-base font-bold text-roseText">
          Calculadoras: Edad Gestacional, FPP y Ciclo
        </h2>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-xs font-semibold text-roseText">
            <span>Fecha de última menstruación (FUM)</span>
            <input
              type="date"
              value={fur}
              onChange={(e) => setFur(e.target.value)}
              className="w-full rounded-xl border border-roseOutline px-3 py-2 text-sm text-roseText"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-roseText">
            <span>Duración promedio del ciclo (días)</span>
            <input
              type="number"
              min={21}
              max={45}
              value={cycleLength}
              onChange={(e) => setCycleLength(Number(e.target.value))}
              className="w-full rounded-xl border border-roseOutline px-3 py-2 text-sm text-roseText"
            />
          </label>
        </div>

        {pregnancy && (
          <div className="space-y-1 rounded-2xl bg-roseSurface p-3.5 text-xs text-roseText">
            <p className="font-bold">
              Edad gestacional estimada: {pregnancy.weeks} semanas, {pregnancy.days} días (
              {pregnancy.trimester})
            </p>
            <p>Fecha probable de parto (FPP): {fmt(pregnancy.fpp)}</p>
          </div>
        )}

        {cycle && (
          <div className="space-y-1 rounded-2xl border border-roseOutline bg-roseBg p-3.5 text-xs text-roseText">
            <p className="font-bold">
              Ventana fértil estimada: {fmt(cycle.fertileStart)} – {fmt(cycle.fertileEnd)}
            </p>
            <p>
              Ovulación estimada: {fmt(cycle.ovulation)} · Próximo periodo: {fmt(cycle.nextPeriod)}
            </p>
          </div>
        )}
      </div>

      {/* Tamizaje IVU y triaje */}
      <div className="space-y-4 rounded-3xl border border-roseOutline bg-white p-5">
        <h2 className="text-base font-bold text-roseText">Tamizaje IVU y Triaje Orientativo</h2>

        <div className="flex flex-wrap gap-2">
          {['Ardor al orinar', 'Frecuencia aumentada', 'Urgencia urinaria', 'Orina turbia'].map(
            (item) => {
              const active = symptoms.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleSymptom(item)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    active
                      ? 'border-rosePrimary bg-rosePrimary text-white'
                      : 'border-roseOutline bg-roseSurface text-roseText'
                  }`}
                >
                  {item}
                </button>
              );
            },
          )}
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-roseText">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={fever} onChange={(e) => setFever(e.target.checked)} />
            Fiebre / escalofríos
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={flankPain}
              onChange={(e) => setFlankPain(e.target.checked)}
            />
            Dolor lumbar / costado
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={pregnantFlag}
              onChange={(e) => setPregnantFlag(e.target.checked)}
            />
            Embarazo probable/confirmado
          </label>
        </div>

        <div className={`rounded-2xl border p-3.5 text-xs ${triage.classes}`}>
          <p className="font-bold">{triage.level}</p>
          <p className="mt-1">{triage.advice}</p>
        </div>

        <button
          type="button"
          onClick={buildSummary}
          className="w-full rounded-xl bg-rosePrimary py-2.5 text-xs font-semibold text-white hover:bg-rosePrimaryPressed"
        >
          Adjuntar resumen al formulario de cita
        </button>
      </div>
    </section>
  );
}
