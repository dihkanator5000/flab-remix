import { RouterProvider, useRouter, matchRoute } from "./lib/router";
import { QuoteProvider } from "./lib/quote";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { QuoteDrawer } from "./components/QuoteDrawer";
import { MotionRoot } from "./components/motion/MotionRoot";
import { PageMotion } from "./components/motion/PageMotion";
import { ScrollProgress } from "./components/motion/ScrollProgress";
import { Home } from "./pages/Home";
import { Portfolio } from "./pages/Portfolio";
import { Services } from "./pages/Services";
import { ServiceDetail } from "./pages/ServiceDetail";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Testimonials } from "./pages/Testimonials";
import { ReviewDetail } from "./pages/ReviewDetail";
import { Blog } from "./pages/Blog";
import { PostDetail } from "./pages/PostDetail";
import { NotFound } from "./pages/NotFound";

function MainRoute() {
  const { path } = useRouter();
  const route = matchRoute(path);

  switch (route.name) {
    case "home": return <Home />;
    case "portfolio": return <Portfolio />;
    case "services": return <Services />;
    case "service": return <ServiceDetail slug={route.params.slug} />;
    case "about": return <About />;
    case "contact": return <Contact />;
    case "testimonials": return <Testimonials />;
    case "review": return <ReviewDetail slug={route.params.slug} />;
    case "blog": return <Blog />;
    case "post": return <PostDetail slug={route.params.slug} />;
    default: return <NotFound />;
  }
}

function AppShell() {
  const { path } = useRouter();

  return (
    <QuoteProvider>
      <MotionRoot />
      <ScrollProgress />

      <button
        type="button"
        className="skip-link"
        onClick={() => {
          const main = document.getElementById("main");
          main?.focus();
        }}
      >
        Skip to content
      </button>

      <Navbar />

      <main id="main" tabIndex={-1}>
        <MainRoute />
        <PageMotion key={path} />
      </main>

      <Footer />
      <QuoteDrawer />
    </QuoteProvider>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
