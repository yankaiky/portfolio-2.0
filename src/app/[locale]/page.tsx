import {
  Contact,
  Footer,
  Hero,
  Navbar,
  Process,
  Projects,
  Stack,
} from "@/components";

const Page = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Yan Kaiky",
            url: "https://yankaiky.dev",
            image: "https://yankaiky.dev/me.png",
            jobTitle: "Full Stack & Mobile Engineer",
            sameAs: [
              "https://yankaiky.com",
              "https://yankaiky.com.br",
              "https://github.com/yankaiky",
              "https://linkedin.com/in/yankaiky",
            ],
          }),
        }}
      />

      <Navbar />

      <main id="main-content" className="relative">
        <Hero />
        <Projects />
        <Stack />
        <Process />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Page;
