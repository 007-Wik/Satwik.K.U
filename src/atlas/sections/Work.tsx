import { Fragment, useRef, useState } from 'react';
import { plates, mapById } from '@/data/portfolio';
import { MaskLines, PlateHead, Reveal, pressable, useLightbox } from '../ui';

const Compare = ({ a, b, la, lb }: { a: string; b: string; la: string; lb: string }) => {
  const [pos, setPos] = useState(55);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const set = (x: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)));
  };
  return (
    <div>
      <div className="a-plate">
        <div ref={box} data-cursor="Drag" className="fig"
          style={{ position: 'relative', aspectRatio: '1123 / 794', overflow: 'hidden', touchAction: 'pan-y', userSelect: 'none' }}
          onPointerDown={(e) => { drag.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); set(e.clientX); }}
          onPointerMove={(e) => drag.current && set(e.clientX)}
          onPointerUp={() => (drag.current = false)}>
          <img src={b} alt={lb} draggable={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <img src={a} alt={la} draggable={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${pos}%`, width: 2, background: 'var(--signal)', transform: 'translateX(-1px)' }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', width: 46, height: 46, transform: 'translate(-50%,-50%)', borderRadius: '50%', background: 'var(--signal)', color: 'var(--signal-ink)', display: 'grid', placeItems: 'center', fontFamily: 'var(--f-mono)', fontSize: 14 }}>↔</div>
          </div>
          <span className="a-label" style={{ position: 'absolute', left: 12, bottom: 12, background: 'rgba(250,250,248,.9)', padding: '4px 8px', color: 'var(--ink)' }}>{la}</span>
          <span className="a-label" style={{ position: 'absolute', right: 12, bottom: 12, background: 'rgba(250,250,248,.9)', padding: '4px 8px', color: 'var(--ink)' }}>{lb}</span>
        </div>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Compare scenarios" style={{ width: '100%', marginTop: 14, accentColor: 'var(--signal)' }} />
    </div>
  );
};

const Work = () => {
  const { open } = useLightbox();
  return (
    <section id="work" className="a-section" style={{ background: 'rgba(250,250,248,.9)' }}>
      <div className="a-wrap">
        <PlateHead n="03" label="Case studies" right="Three studies · from the reports" />
        <h2 className="a-h2" style={{ maxWidth: '14ch', marginBottom: 'clamp(50px,8vw,120px)' }}>
          <MaskLines lines={[<>Maps that</>, <>change <span className="a-em">decisions.</span></>]} />
        </h2>

        <div style={{ display: 'grid', gap: 'clamp(80px,12vw,180px)' }}>
          {plates.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={p.id} id={p.id} className="work-plate" style={{ display: 'grid', gap: 'clamp(28px,4vw,64px)' }}>
                <div style={{ order: flip ? 2 : 1 }} className="work-copy">
                  <Reveal>
                    <div className="a-label" style={{ display: 'flex', gap: 14 }}>
                      <span style={{ color: 'var(--signal)' }}>Study {p.n}</span><span>{p.kicker}</span>
                    </div>
                    <h3 className="a-h3" style={{ fontSize: 'clamp(2.1rem,4.2vw,3.8rem)', margin: '16px 0 22px' }}>{p.title}</h3>
                    <p style={{ color: 'var(--ink-soft)', fontSize: 18, maxWidth: '48ch' }}>{p.summary}</p>
                    <p style={{ marginTop: 18, maxWidth: '48ch', fontSize: 18 }}>
                      <span className="a-label" style={{ color: 'var(--signal)', marginRight: 10 }}>Finding</span>{p.finding}
                    </p>
                    <div className="a-spec" style={{ marginTop: 30 }}>
                      {p.spec.map(([k, v]) => (<Fragment key={k}><div className="k">{k}</div><div>{v}</div></Fragment>))}
                      <div className="k">When</div><div>{p.period} · {p.context}</div>
                    </div>
                  </Reveal>
                </div>
                <div style={{ order: flip ? 1 : 2 }}>
                  <Reveal delay={0.1}>
                    {p.id === 'koyna' ? (
                      <Compare a={mapById('controlled').src} b={mapById('overtop').src} la="Controlled release" lb="Overtopping failure" />
                    ) : (
                      <div className="a-plate" data-cursor="Zoom" aria-label={`Enlarge: ${mapById(p.maps[0]).title}`} {...pressable(() => open(p.maps[0]))} style={{ cursor: 'none' }}>
                        <img src={mapById(p.maps[0]).src} alt={mapById(p.maps[0]).title} loading="lazy" />
                      </div>
                    )}
                    <div className="a-caption">
                      <span>Fig. {p.n} — {p.id === 'koyna' ? 'Max flood depth, Koyna → Krishna valley' : mapById(p.maps[0]).title}</span>
                      <span>{p.id === 'koyna' ? 'Drag to compare' : 'Click to enlarge'}</span>
                    </div>
                  </Reveal>
                </div>
                <div style={{ order: 3, gridColumn: '1 / -1' }}>
                  <Reveal>
                    <div className="a-label" style={{ color: 'var(--ink)', paddingBottom: 12, borderBottom: '1px solid var(--rule-strong)', marginBottom: 18, display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                      <span>From the report</span><span style={{ color: 'var(--ink-soft)' }}>{p.figures.length} figures</span>
                    </div>
                    <div className="work-figs">
                      {p.figures.map((f, k) => (
                        <a key={f.src} href={f.src} target="_blank" rel="noopener noreferrer" data-cursor="Open" className="work-fig">
                          <div className="a-plate" style={{ padding: 6 }}><img src={f.src} alt={f.caption} loading="lazy" /></div>
                          <div className="a-caption"><span>{p.n}.{k + 1} — {f.caption}</span></div>
                        </a>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <style>{`
        .work-plate{grid-template-columns:1fr}
        .work-figs{display:grid;grid-template-columns:1fr 1fr;gap:clamp(14px,2vw,26px)}
        .work-fig img{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:top;background:#fff}
        @media(min-width:960px){.work-figs{grid-template-columns:repeat(4,1fr)}}
        @media(min-width:960px){
          .work-plate{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:center}
          .work-plate:nth-child(even){grid-template-columns:minmax(0,7fr) minmax(0,5fr)}
        }
      `}</style>
    </section>
  );
};
export default Work;
