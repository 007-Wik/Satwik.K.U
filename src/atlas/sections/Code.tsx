import { useState } from 'react';
import { moreRepos, repositories as personalRepos } from '@/data/legacy';
import { contact, findings, hydrocastRepo } from '@/data/portfolio';
import { MaskLines, PlateHead, Reveal } from '../ui';

// Two accounts, kept apart: personal research, and the university project. Consulting work lives on the company page.
type Repo = typeof hydrocastRepo;
const accounts: { label: string; handle: string; url: string; repos: Repo[]; more: string[] }[] = [
  { label: 'Personal research', handle: 'Satwik-1234', url: contact.github, repos: personalRepos, more: moreRepos.personal },
  { label: 'CCCSS · Shivaji University', handle: 'satwikcccss-crypto', url: contact.githubCccss, repos: [hydrocastRepo], more: moreRepos.cccss },
];
const all = accounts.flatMap((a) => a.repos);

const Code = () => {
  const [id, setId] = useState<string>(all[0].id);
  const r = all.find((x) => x.id === id)!;
  return (
    <section id="methods" className="a-section" style={{ background: 'rgba(250,250,248,.92)' }}>
      <div className="a-wrap">
        <PlateHead n="06" label="Open methods" right={`${all.length} public records`} />
        <h2 className="a-h2" style={{ marginBottom: 'clamp(30px,4vw,56px)' }}>
          <MaskLines lines={[<>Reproducible,</>, <><span className="a-em">or it didn’t happen.</span></>]} />
        </h2>

        <div className="fd-grid" style={{ display: 'grid', marginBottom: 'clamp(50px,7vw,100px)' }}>
          {findings.map((f, k) => (
            <Reveal key={f.v} delay={k * 0.07}>
              <div style={{ borderTop: '1px solid var(--rule-strong)', padding: '20px 22px 24px 0', height: '100%' }}>
                <div className="a-serif" style={{ fontSize: 'clamp(2rem,3.4vw,3.2rem)', lineHeight: 1, color: 'var(--signal)' }}>{f.v}</div>
                <p className="a-label" style={{ marginTop: 12, lineHeight: 1.7 }}>{f.k}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="repo-grid" style={{ display: 'grid', gap: 'clamp(24px,4vw,60px)' }}>
          <div style={{ display: 'grid', gap: 'clamp(34px,4vw,54px)' }}>
            {accounts.map((a) => (
              <div key={a.handle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, flexWrap: 'wrap', paddingBottom: 12 }}>
                  <span className="a-label" style={{ color: 'var(--ink)' }}>{a.label}</span>
                  <a className="a-label a-link" href={a.url} target="_blank" rel="noopener noreferrer" data-cursor="GitHub">github.com/{a.handle} ↗</a>
                </div>
                {a.repos.map((x) => (
                  <button key={x.id} onClick={() => setId(x.id)} onMouseEnter={() => setId(x.id)} data-cursor="View" aria-pressed={id === x.id}
                    style={{ display: 'block', width: '100%', textAlign: 'left', padding: '16px 0', borderTop: '1px solid var(--rule-strong)', opacity: id === x.id ? 1 : 0.5, transition: 'opacity .25s, padding .3s', paddingLeft: id === x.id ? 14 : 0, cursor: 'none' }}>
                    <div className="a-label" style={{ color: id === x.id ? 'var(--signal)' : undefined }}>{x.category}</div>
                    <div className="a-h3" style={{ fontSize: 'clamp(1.3rem,2.1vw,1.8rem)', marginTop: 4 }}>{x.title}</div>
                  </button>
                ))}
                <div className="a-rule" />
                <p className="a-label" style={{ marginTop: 14, lineHeight: 2, letterSpacing: '.08em' }}>
                  <span style={{ color: 'var(--ink)' }}>Also here</span> —{' '}
                  {a.more.map((n, k) => (
                    <span key={n}>{k > 0 && ' · '}<a className="a-link" href={`${a.url}/${n}`} target="_blank" rel="noopener noreferrer">{n.replace(/-+$/, '')}</a></span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <div key={r.id} className="repo-panel">
            <div className="a-plate" style={{ padding: 'clamp(18px,2.4vw,34px)' }}>
              <div className="a-label" style={{ color: 'var(--signal)' }}>{r.category}</div>
              <p className="a-serif" style={{ margin: '14px 0 24px', fontSize: 'clamp(1.5rem,2.3vw,2.1rem)', lineHeight: 1.15 }}>{r.summary}</p>
              <div className="a-spec">
                <div className="k">Method</div><div>{r.method}</div>
                <div className="k">Data</div><div>{r.data}</div>
                <div className="k">Output</div><div>{r.output}</div>
                <div className="k">Record</div><div style={{ overflowWrap: 'anywhere' }}>{r.name}</div>
              </div>
              <div style={{ marginTop: 22 }}>
                <a className="a-btn solid" href={r.url} target="_blank" rel="noopener noreferrer" data-cursor="Open"><span>Read the method ↗</span></a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`.fd-grid{grid-template-columns:1fr 1fr}.repo-grid{grid-template-columns:1fr}@media(min-width:960px){.fd-grid{grid-template-columns:repeat(4,1fr)}.repo-grid{grid-template-columns:minmax(0,4fr) minmax(0,7fr);align-items:start}.repo-panel{position:sticky;top:90px}}`}</style>
    </section>
  );
};
export default Code;
