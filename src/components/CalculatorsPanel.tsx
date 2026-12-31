import { useMemo, useState } from 'react';
import { buildWhatsAppUrl } from '../data/femsenseData';
import type { ManchesterLevel } from '../types/femsense';
import { calculateCycleWindow, calculatePregnancyFromFur } from '../utils/clinical';

interface Props {
  onAttachSummaryToBooking: (summaryText: string) => void;
  onSyncTriage?: (payload: {
    level: Exclude<ManchesterLevel, null> | null;
    symptomIds: string[];
  }) => void;
}

const IVU_SYMPTOMS = [
  { id: 'dysuria', label: 'Ardor al orinar' },
  { id: 'frequency', label: 'Frecuencia aumentada' },
  { id: 'urgency', label: 'Urgencia urinaria' },
  { id: 'turbid', label: 'Orina turbia' },
  { id: 'suprapubic', label: 'Molestia suprapúbica' },
];

export function CalculatorsPanel({ onAttachSummaryToBooking, onSyncTriage }: Props) {
  const [fur, setFur] = useState('');
  const [cycleLength, setCycleLength] = useState(28);

  const [symptomIds, setSymptomIds] = useState<string[]>([]);
  const [fever, setFever] = useState(false);
  const [flankPain, setFlankPain] = useState(false);
  const [hematuria, setHematuria] = useState(false);
  const [pregnantFlag, setPregnantFlag] = useState(false);

  const pregnancy = useMemo(() => (fur ? calculatePregnancyFromFur(fur) : null), [fur]);
  const cycle = useMemo(
    () => (fur ? calculateCycleWindow(fur, cycleLength) : null),
    [fur, cycleLength],
  );

  const triage = useMemo(() => {
    if (fever || flankPain) {
      return {
        code: 'ROJO' as const,
        level: 'Rojo — Valoración urgente',
        classes: 'bg-trafficRedBg text-trafficRedAccent border-trafficRedAccent/30',
        advice:
          'Fiebre o dolor lumbar sugieren posible compromiso alto. Acude a urgencias o solicita atención inmediata.',
      };
    }
    if (pregnantFlag && symptomIds.length > 0) {
      return {
        code: 'NARANJA' as const,
        level: 'Naranja — Prioridad obstétrica',
        classes:
          'bg-manchesterOrangeBg text-manchesterOrangeAccent border-manchesterOrangeAccent/30',
        advice: 'Síntomas urinarios en embarazo requieren evaluación médica pronta.',
      };
    }
    if (hematuria || symptomIds.length >= 2) {
      return {
        code: 'AMARILLO' as const,
        level: 'Amarillo — Consulta programada corta',
        classes: 'bg-trafficAmberBg text-trafficAmberAccent border-trafficAmberAccent/30',
        advice: 'Mantén hidratación y agenda consulta médica/ginecológica en 24–48 h.',
      };
    }
    if (symptomIds.length === 1 || pregnantFlag) {
      return {
        code: 'VERDE' as const,
        level: 'Verde — Orientación preventiva',
        classes: 'bg-trafficGreenBg text-trafficGreenAccent border-trafficGreenAccent/30',
        advice: 'Sin signos agudos graves. Puedes agendar control o seguimiento.',
      };
    }
    return {
      code: null,
      level: 'Sin clasificar',
      classes: 'bg-roseSurface text-roseText border-roseOutline',
      advice: 'Selecciona síntomas o signos de alarma para estimar el nivel orientativo.',
    };
  }, [fever, flankPain, hematuria, pregnantFlag, symptomIds]);

  const syncIds = (nextIds: string[]) => {
    setSymptomIds(nextIds);
    onSyncTriage?.({ level: triage.code, symptomIds: nextIds });
  };

  const toggleSymptom = (id: string) => {
    const exists = symptomIds.includes(id);
    const nextIds = exists ? symptomIds.filter((x) => x !== id) : [...symptomIds, id];
    syncIds(nextIds);
  };

  const resetScreening = () => {
    setSymptomIds([]);
    setFever(false);
    setFlankPain(false);
    setHematuria(false);
    setPregnantFlag(false);
    onSyncTriage?.({ level: null, symptomIds: [] });
  };

  const fmt = (d: Date) => d.toLocaleDateString('es-EC');

  const selectedLabels = IVU_SYMPTOMS.filter((s) => symptomIds.includes(s.id)).map((s) => s.label);

  const buildSummary = () => {
    const parts = [`Triaje: ${triage.level}`];
    if (pregnancy) {
      parts.push(`EG aprox: ${pregnancy.weeks}s ${pregnancy.days}d (FPP ${fmt(pregnancy.fpp)})`);
    }
    if (selectedLabels.length) parts.push(`IVU: ${selectedLabels.join(', ')}`);
    if (hematuria) parts.push('Hematuria reportada');
    if (pregnantFlag) parts.push('Embarazo probable/confirmado');
    return parts.join(' | ');
  };

  const whatsappHref = buildWhatsAppUrl(
    `Hola FEMSENSE.EC, comparto mi tamizaje previo: ${buildSummary()}`,
  );

  return (
    <section className="grid gap-4 lg:grid-cols-2">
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

      <div className="space-y-4 rounded-3xl border border-roseOutline bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-roseText">Tamizaje IVU y Triaje Orientativo</h2>
          <button
            type="button"
            onClick={resetScreening}
            className="rounded-lg border border-roseOutline px-2.5 py-1 text-[11px] font-semibold text-roseTextMuted hover:bg-roseSurface"
          >
            Limpiar
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {IVU_SYMPTOMS.map((item) => {
            const active = symptomIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleSymptom(item.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                  active
                    ? 'border-rosePrimary bg-rosePrimary text-white'
                    : 'border-roseOutline bg-roseSurface text-roseText'
                }`}
              >
                {item.label}
              </button>
            );
          })}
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
              checked={hematuria}
              onChange={(e) => setHematuria(e.target.checked)}
            />
            Orina con sangre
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
          <p className="font-bold">
            {triage.level} · {symptomIds.length} síntoma(s)
          </p>
          <p className="mt-1">{triage.advice}</p>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              onSyncTriage?.({ level: triage.code, symptomIds });
              onAttachSummaryToBooking(buildSummary());
            }}
            className="rounded-xl bg-rosePrimary py-2.5 px-3 text-xs font-semibold text-white hover:bg-rosePrimaryPressed"
          >
            Adjuntar resumen a cita
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-xl border border-rosePrimary bg-roseSurface py-2.5 px-3 text-xs font-semibold text-rosePrimary hover:bg-rosePrimary hover:text-white"
          >
            Enviar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
