import { Fragment } from 'react';
import { contact, currentRole, offClock } from '@/data/portfolio';
import { educationFull } from '@/data/legacy';
import { MaskLines, PlateHead, Reveal } from '../ui';

const degree = educationFull[0];
const notes: [string, string][] = [
  ['Now', `${currentRole.title} — ${currentRole.company}`],
  ['Project', currentRole.project],
  ['Trained as', `${degree.degree.replace(' - BTech', '')}, ${degree.field} — ${degree.institution}`],
  ['Works on', 'Flood hydraulics · catchment hydrology · SAR flood mapping · UAV photogrammetry'],
  ['Based in', contact.place],
];

const About = () => (
  <section id="about" className="a-section" style={{ background: 'linear-gradient(to bottom, transparent, var(--paper) 140px)' }}>
    <div className="a-wrap">
      <PlateHead n="01" label="The surveyor" right="Field notes" />
      <h2 className="a-h2 about-h" style={{ marginBottom: 'clamp(36px,5vw,70px)' }}>
        <MaskLines lines={[<>Rivers are data</>, <>with <span className="a-em">consequences.</span></>]} />
      </h2>

      <div className="about-grid" style={{ display: 'grid', gap: 'clamp(32px,6vw,96px)' }}>
        <Reveal>
          <p className="a-lede" style={{ color: 'var(--ink)', maxWidth: '34ch', fontSize: 'clamp(1.3rem,2.1vw,1.9rem)', lineHeight: 1.3 }}>
            I’m an agricultural engineer who ended up in hydrology: I build the models that say how fast a flood arrives, how deep it gets,
            and which villages, fields and bridges are in the way.
          </p>
          <p className="a-lede" style={{ marginTop: 22 }}>
            The work runs from the sky down: radar and optical satellites to see the flood, hydrologic and hydraulic models to explain it, and drones and field survey to check the ground truth.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="a-spec">
            {notes.map(([k, v]) => (<Fragment key={k}><div className="k">{k}</div><div>{v}</div></Fragment>))}
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className="off-grid" style={{ marginTop: 'clamp(56px,8vw,110px)', display: 'grid', gap: '22px 40px', alignItems: 'start' }}>
          <div className="a-label" style={{ color: 'var(--ink)' }}>Off the clock</div>
          {offClock.map((o) => (<div key={o.k}><div className="a-h3" style={{ fontSize: '1.5rem' }}>{o.k}</div><p style={{ color: 'var(--ink-soft)', marginTop: 4, fontSize: 15 }}>{o.v}</p></div>))}
        </div>
      </Reveal>
    </div>
    <style>{`
      .about-grid{grid-template-columns:1fr}
      .off-grid{grid-template-columns:1fr}
      @media(min-width:900px){
        .about-h{font-size:clamp(3.4rem,8vw,7.6rem)}
        .about-grid{grid-template-columns:minmax(0,6fr) minmax(0,5fr);align-items:start}
        .off-grid{grid-template-columns:160px repeat(3,1fr)}
      }
    `}</style>
  </section>
);
export default About;
