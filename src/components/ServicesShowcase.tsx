import { useEffect, useState } from 'react';
import {
  CAROUSEL_SLIDES,
  SERVICES,
  type CarouselSlide,
  type ServiceItem,
} from '../data/femsenseData';
import { assetUrl } from '../utils/clinical';

interface Props {
  selectedServiceId: string;
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesShowcase({ selectedServiceId, onSelectService }: Props) {
  const [category, setCategory] = useState<string>('Todos');
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const categories = [
    'Todos',
    'Ginecología',
    'Obstetricia',
    'Ecografía',
    'Preventivo',
    'Medicina',
    'Estética',
  ];

  const filtered =
    category === 'Todos' ? SERVICES : SERVICES.filter((s) => s.category === category);

  useEffect(() => {
    if (paused || CAROUSEL_SLIDES.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIdx((i) => (i + 1) % CAROUSEL_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeSlide: CarouselSlide = CAROUSEL_SLIDES[slideIdx % CAROUSEL_SLIDES.length];
  const activeSlideService =
    SERVICES.find((s) => s.id === activeSlide.serviceId) ?? SERVICES[0];

  return (
    <section className="space-y-4">
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative overflow-hidden rounded-3xl border border-roseOutline bg-roseSurface shadow-sm"
      >
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[16/10] md:aspect-auto bg-roseSurfaceHigh">
            <img
              src={assetUrl(activeSlide.image)}
              alt={activeSlide.title}
              className="h-full w-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-roseText">
              {activeSlideService.badge}
            </span>
          </div>

          <div className="flex flex-col justify-between p-5 text-roseText">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-roseTextMuted">
                {activeSlideService.category} · {activeSlideService.duration} ·{' '}
                {slideIdx + 1}/{CAROUSEL_SLIDES.length}
              </p>
              <h2 className="text-xl font-bold">{activeSlide.title}</h2>
              <p className="text-xs text-roseText">{activeSlideService.summary}</p>
              <ul className="space-y-1 pt-1 text-xs">
                {activeSlideService.includes.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <p className="rounded-xl bg-white/80 p-2.5 text-xs text-roseTextMuted">
                <strong>Preparación:</strong> {activeSlideService.preparation}
              </p>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx(
                        (i) => (i - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length,
                      )
                    }
                    className="rounded-xl border border-roseOutline bg-white px-3 py-1.5 text-xs font-semibold hover:bg-roseSurfaceHigh"
                  >
                    ← Anterior
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i + 1) % CAROUSEL_SLIDES.length)}
                    className="rounded-xl border border-roseOutline bg-white px-3 py-1.5 text-xs font-semibold hover:bg-roseSurfaceHigh"
                  >
                    Siguiente →
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService(activeSlideService)}
                  className="rounded-xl bg-rosePrimary px-4 py-2 text-xs font-semibold text-white hover:bg-rosePrimaryPressed"
                >
                  Agendar este servicio
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {CAROUSEL_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Ir a ${s.title}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === slideIdx ? 'w-6 bg-rosePrimary' : 'w-2 bg-roseOutline'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? 'bg-rosePrimary text-white'
                : 'border border-roseOutline bg-white text-roseText hover:bg-roseSurface'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((srv) => {
          const isSelected = srv.id === selectedServiceId;
          return (
            <article
              key={srv.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                isSelected
                  ? 'border-rosePrimary bg-roseSurface ring-2 ring-roseSoft'
                  : 'border-roseOutline bg-white'
              }`}
            >
              <div className="space-y-2">
                <div className="aspect-[16/9] overflow-hidden rounded-xl bg-roseSurfaceHigh">
                  <img
                    src={assetUrl(srv.image)}
                    alt={srv.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-roseTextMuted">
                  <span>{srv.category}</span>
                  <span>{srv.duration}</span>
                </div>
                <h3 className="text-sm font-bold text-roseText">{srv.name}</h3>
                <p className="text-xs text-roseTextMuted">{srv.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(srv)}
                className="mt-4 w-full rounded-xl border border-rosePrimary py-2 text-xs font-semibold text-rosePrimary hover:bg-rosePrimary hover:text-white"
              >
                {isSelected ? 'Seleccionado en cita' : 'Elegir servicio'}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
