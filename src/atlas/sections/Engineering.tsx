import { useState } from 'react';
import { MaskLines, PlateHead, Reveal } from '../ui';

// Drop a screenshot named after a work's id (e.g. ansys-truss.jpg) into src/assets/engineering and it appears here.
const figures = import.meta.glob('../../assets/engineering/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }) as Record<string, string>;
const figureFor = (id: string) => Object.entries(figures).find(([p]) => p.split('/').pop()!.replace(/\.\w+$/, '') === id)?.[1];

const works = [
  { id: 'ansys-truss', title: 'Space frame under line loads', kind: 'Static structural', tool: 'ANSYS Mechanical', year: '2023', desc: 'Beam-element model of a frame under seven line pressures: total and directional deformation, direct stress and maximum combined stress.' },
  { id: 'ansys-heatsink', title: 'Finned heat sink', kind: 'Steady-state thermal', tool: 'ANSYS Mechanical', year: '2023', desc: 'Heat flux through a meshed, finned heat sink under an applied heat flux with convection.' },
  { id: 'ansys-shaft', title: 'Stepped shaft, thermal into structural', kind: 'Coupled thermal–structural', tool: 'ANSYS Mechanical', year: '2023', desc: 'A steady-state thermal solution imported as a load into a static structural run: deformation, von Mises stress and heat flux.' },
  { id: 'ansys-vessel', title: 'Tiered basin under hydrostatic load', kind: 'Static structural', tool: 'ANSYS Mechanical', year: '2023', desc: 'Two hydrostatic pressure loads on a two-tier basin with a fixed base: deformation and von Mises stress.' },
  { id: 'ansys-impact', title: 'Projectile on plate', kind: 'Explicit dynamics', tool: 'ANSYS Explicit Dynamics', year: '2024', desc: 'Transient impact over 4 ms with a deformation probe on the plate, directional deformation and equivalent stress.' },
  { id: 'sw-grader', title: 'Tractor-mounted grader blade', kind: 'Part modelling', tool: 'SolidWorks', year: '2024', desc: 'A three-point-hitch land leveller modelled in carbon-steel sheet, with end plates and a cutting edge.' },
  { id: 'sw-wheel', title: 'Track wheel', kind: 'Part modelling', tool: 'SolidWorks', year: '2024', desc: 'A revolved wheel body with three lightening holes and a six-bolt hub.' },
  { id: 'sw-gears', title: 'Bevel and spur gear train', kind: 'Assembly', tool: 'SolidWorks', year: '2024', desc: 'A straight bevel pinion and gear mated with two ISO spur gears.' },
  { id: 'sw-sprinkler', title: 'Micro-jet sprinkler', kind: 'Multi-body part', tool: 'SolidWorks', year: '2024', desc: 'A six-body sprinkler head with a helical spring, shown on a turf plot.' },
];

const Engineering = () => {
  const [i, setI] = useState(0);
  const w = works[i];
  const fig = figureFor(w.id);
  return (
    <section id="engineering" className="a-section" style={{ background: 'rgba(250,250,248,.9)' }}>
      <div className="a-wrap">
        <PlateHead n="08" label="Engineering" right={`${works.length} bench studies`} />
        <div className="eng-top">
          <h2 className="a-h2"><MaskLines lines={[<>Simulation</>, <>&amp; <span className="a-em">design.</span></>]} /></h2>
          <Reveal>
            <p className="a-lede">
              Before the rivers, machines. Finite-element and CAD exercises from coursework and training, 2023–24: structural, thermal and impact analysis in ANSYS, and machine parts in SolidWorks.
            </p>
          </Reveal>
        </div>

        <div className="eng-grid">
          <div role="tablist" aria-label="Engineering studies">
            {works.map((x, k) => (
              <button key={x.id} role="tab" aria-selected={i === k} onClick={() => setI(k)} onMouseEnter={() => setI(k)} data-cursor="View"
                className="eng-row" style={{ opacity: i === k ? 1 : 0.5, paddingLeft: i === k ? 14 : 0 }}>
                <span className="a-label" style={{ color: i === k ? 'var(--signal)' : undefined }}>{String(k + 1).padStart(2, '0')}</span>
                <span className="a-h3" style={{ fontSize: 'clamp(1.25rem,2vw,1.75rem)' }}>{x.title}</span>
                <span className="a-label eng-kind">{x.tool}</span>
              </button>
            ))}
            <div className="a-rule" />
          </div>

          <div key={w.id} className="eng-panel">
            {fig && (
              <>
                <a className="a-plate" href={fig} target="_blank" rel="noopener noreferrer" data-cursor="Open" style={{ display: 'block' }}>
                  <img src={fig} alt={`${w.title} — ${w.kind}, ${w.tool}`} loading="lazy" />
                </a>
                <div className="a-caption" style={{ marginBottom: 26 }}><span>Fig. {String(i + 1).padStart(2, '0')} — {w.title}</span><span>Open full size ↗</span></div>
              </>
            )}
            <div className="a-serif" style={{ fontSize: 'clamp(3rem,5vw,4.6rem)', lineHeight: 1, fontStyle: 'italic', color: 'var(--signal)' }}>{String(i + 1).padStart(2, '0')}</div>
            <p style={{ fontSize: 'clamp(1.15rem,1.6vw,1.4rem)', lineHeight: 1.4, margin: '16px 0 24px', maxWidth: '36ch' }}>{w.desc}</p>
            <div className="a-spec">
              <div className="k">Analysis</div><div>{w.kind}</div>
              <div className="k">Software</div><div>{w.tool}</div>
              <div className="k">Year</div><div>{w.year}</div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .eng-top{display:grid;gap:24px;margin-bottom:clamp(36px,5vw,70px)}
        .eng-grid{display:grid;grid-template-columns:1fr;gap:clamp(28px,4vw,70px)}
        .atlas .eng-row{display:grid;grid-template-columns:40px 1fr auto;gap:0 8px;align-items:baseline;width:100%;text-align:left;padding:15px 0;border-top:1px solid var(--rule-strong);transition:opacity .25s,padding .35s;cursor:none}
        .eng-kind{display:none}
        .eng-panel{animation:eng-in .5s cubic-bezier(.2,.8,.2,1)}
        @keyframes eng-in{from{opacity:0;transform:translateY(10px)}}
        @media(min-width:960px){
          .eng-top{grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:90px;align-items:end}
          .eng-grid{grid-template-columns:minmax(0,6fr) minmax(0,5fr);align-items:start}
          .eng-panel{position:sticky;top:90px}
          .eng-kind{display:block}
        }
        @media(prefers-reduced-motion:reduce){.eng-panel{animation:none}}
      `}</style>
    </section>
  );
};
export default Engineering;
