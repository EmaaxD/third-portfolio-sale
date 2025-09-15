import Head from "next/head";
import Layout from "../components/general/Layout";
import HeroSection from "../components/featured/HeroSection";
import ServicesSection from "../components/featured/ServicesSection";
import KorbaSection from "@/components/featured/KorbaSection";
import TrailHiveSection from "@/components/featured/TrailHiveSection";
import AwardsSection from "@/components/featured/AwardsSection";
import ContactSection from "@/components/featured/ContactSection";

export default function Home() {
  return (
    <>
      <Head>
        <title>Portfolio - Creative Web Designer & Developer</title>
        <meta
          name="description"
          content="I create beautiful experiences through modern web design and development. Specializing in React, Next.js, and stunning user interfaces."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <HeroSection />
        <ServicesSection />
        {/* TODO: Add remaining sections */}
        <KorbaSection />
        <TrailHiveSection />
        <AwardsSection />
        <ContactSection />
      </Layout>
    </>
  );
}
