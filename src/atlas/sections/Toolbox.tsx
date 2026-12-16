import { benches, spoken } from '@/data/portfolio';
import { MaskLines, PlateHead, Reveal } from '../ui';

const count = benches.reduce((n, b) => n + b.tools.length, 0);

const Toolbox = () => (
  <section id="toolbox" className="a-section" style={{ background: 'rgba(240,240,236,.94)' }}>
    <div className="a-wrap">
      <PlateHead n="09" label="Toolbox" right={`${count} instruments · ${benches.length} benches`} />
      <h2 className="a-h2" style={{ marginBottom: 'clamp(36px,5vw,70px)' }}>
        <MaskLines lines={[<>The instruments</>, <>on <span className="a-em">my desk.</span></>]} />
      </h2>

      {benches.map((b, k) => (
        <Reveal key={b.name} delay={0.04}>
          <div className="tb-row">
            <div className="tb-head">
              <div className="a-label" style={{ color: 'var(--signal)' }}>Bench {String(k + 1).padStart(2, '0')}</div>
              <h3 className="a-h3" style={{ fontSize: 'clamp(1.5rem,2.2vw,2rem)', margin: '8px 0 14px' }}>{b.name}</h3>
              {b.note && <p className="a-label" style={{ lineHeight: 1.9, letterSpacing: '.08em' }}>{b.note}</p>}
            </div>
            <div className="tb-cells">
              {b.tools.map((t) => (
                <div className="tb-cell" key={t.name}>
                  <div className="tb-logo">
                    {t.logo ? <img src={t.logo} alt="" /> : <span className="tb-word">{t.name}</span>}
                  </div>
                  <div className="tb-name">{t.name}</div>
                  <div className="a-label" style={{ marginTop: 5, lineHeight: 1.6, letterSpacing: '.08em' }}>{t.use}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
      <div className="a-rule" />

      <Reveal>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginTop: 'clamp(28px,4vw,44px)' }}>
          <span className="a-label" style={{ color: 'var(--ink)', marginRight: 6 }}>Speaks</span>
          {spoken.map((l) => <span className="a-tag" key={l}>{l}</span>)}
        </div>
      </Reveal>
    </div>
    <style>{`
      .tb-row{display:grid;grid-template-columns:1fr;border-top:1px solid var(--rule-strong)}
      .tb-head{padding:22px 0 18px}
      .tb-cells{display:grid;grid-template-columns:1fr 1fr;border-left:1px solid var(--rule)}
      .tb-cell{position:relative;padding:22px 20px 24px;border-right:1px solid var(--rule);border-top:1px solid var(--rule);background:var(--paper-light);transition:background .35s}
      .tb-cell::before{content:'';position:absolute;left:0;right:0;top:-1px;height:2px;background:var(--signal);transform:scaleX(0);transform-origin:left;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
      .tb-cell:hover{background:var(--paper)}
      .tb-cell:hover::before{transform:scaleX(1)}
      .tb-logo{height:52px;display:flex;align-items:center;margin-bottom:18px}
      .tb-logo img{max-height:44px;max-width:132px;width:auto;object-fit:contain;mix-blend-mode:multiply;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
      .tb-cell:hover .tb-logo img{transform:translateY(-3px)}
      .tb-word{font-family:var(--f-sans);font-weight:800;font-size:19px;letter-spacing:.04em;text-transform:uppercase}
      .tb-name{font-weight:600;font-size:16px;letter-spacing:-.005em}
      @media(min-width:700px){.tb-cells{grid-template-columns:repeat(4,1fr)}}
      @media(min-width:1000px){
        .tb-row{grid-template-columns:minmax(0,3fr) minmax(0,9fr);gap:clamp(24px,3vw,56px)}
        .tb-head{padding:26px 0 30px}
        .tb-cell{border-top:0}
      }
    `}</style>
  </section>
);
export default Toolbox;
