import { Helmet } from 'react-helmet-async';
import AtlasShell from '@/atlas/AtlasShell';
import { LightboxProvider } from '@/atlas/ui';
import Hero from '@/atlas/sections/Hero';
import About from '@/atlas/sections/About';
import Expertise from '@/atlas/sections/Expertise';
import Work from '@/atlas/sections/Work';
import Hydrocast from '@/atlas/sections/Hydrocast';
import Atlas from '@/atlas/sections/Atlas';
import Code from '@/atlas/sections/Code';
import Practice from '@/atlas/sections/Practice';
import Engineering from '@/atlas/sections/Engineering';
import Toolbox from '@/atlas/sections/Toolbox';
import Certs from '@/atlas/sections/Certs';
import Contact from '@/atlas/sections/Contact';

const nav = [
  { label: 'Disciplines', href: '#expertise' },
  { label: 'Case studies', href: '#work' },
  { label: 'Hydrocast', href: '#hydrocast' },
  { label: 'Atlas', href: '#atlas' },
  { label: 'Methods', href: '#methods' },
  { label: 'Practice', href: '#practice' },
  { label: 'Contact', href: '#contact' },
];

// Order: who → what I do → case studies → the running system → maps → methods → career → tools → credentials.
const Index = () => (
  <>
    <Helmet>
      <title>Satwik K. Udupi — Flood Hydraulics, Hydrology & SAR</title>
      <meta name="description" content="Satwik K. Udupi — flood hydraulics and hydrology. Dam-break and flood modelling (HEC-RAS, HEC-HMS), Sentinel-1 SAR flood mapping, watershed studies and the HydroCast flood early-warning system." />
    </Helmet>
    <AtlasShell nav={nav} cta={{ label: 'Pravaha Tattva', to: '/pravaha-tattva' }} brand={<><span style={{ fontSize: 15 }}>◉</span><span>S.K.U<span className="brand-long"> — Hydraulics & Hydrology</span></span></>}>
      <LightboxProvider>
        <Hero />
        <About />
        <Expertise />
        <Work />
        <Hydrocast />
        <Atlas />
        <Code />
        <Practice />
        <Engineering />
        <Toolbox />
        <Certs />
        <Contact />
      </LightboxProvider>
    </AtlasShell>
  </>
);
export default Index;
