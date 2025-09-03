import Head from 'next/head';
import Hero from '../components/Hero';
import LogosMarquee from '../components/LogosMarquee';
import ValueProps from '../components/ValueProps';
import Services from '../components/Services';
import PartnersStrip from '../components/PartnersStrip';
import Regions from '../components/Regions';
import CaseTeasers from '../components/CaseTeasers';
import Methodology from '../components/Methodology';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>AuctaMorph | RPA, Agentic AI & Digital Transformation</title>
        <meta name="description" content="Automation programs that deliver measurable ROI across ANZ, Middle East, and Europe." />
        <meta name="og:title" content="AuctaMorph | RPA, Agentic AI & Digital Transformation" />
        <meta name="og:description" content="RPA at scale, Document AI/IDP, and Agentic AI for enterprise operations." />
      </Head>
      <Hero />
      <LogosMarquee />
      <ValueProps />
      <Services />
      <PartnersStrip />
      <Regions />
      <CaseTeasers />
      <Methodology />
      <CTA />
      <Footer />
    </>
  );
}
