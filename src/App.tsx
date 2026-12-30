import { Router as BaseRouter, Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import HomePage from "@/pages/HomePage";
import WeddingsPage from "@/pages/WeddingsPage";
import FuneralsPage from "@/pages/FuneralsPage";
import NamingCeremoniesPage from "@/pages/NamingCeremoniesPage";
import NamingCeremoniesAdultPage from "@/pages/NamingCeremoniesAdultPage";
import NamingCeremoniesChildPage from "@/pages/NamingCeremoniesChildPage";
import CelebrationsPage from "@/pages/CelebrationsPage";
import MCPage from "@/pages/MCPage";
import AboutPage from "@/pages/AboutPage";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";
import GalleryPage from "@/pages/GalleryPage";
import ContactPage from "@/pages/ContactPage";
import PricesPage from "@/pages/PricesPage";
import FAQPage from "@/pages/FAQPage";
import NotFound from "@/pages/NotFoundPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/services/weddings" component={WeddingsPage} />
      <Route path="/services/funerals" component={FuneralsPage} />
      <Route path="/services/naming-ceremonies/adult" component={NamingCeremoniesAdultPage} />
      <Route path="/services/naming-ceremonies/child" component={NamingCeremoniesChildPage} />
      <Route path="/services/naming-ceremonies" component={NamingCeremoniesPage} />
      <Route path="/services/celebrations" component={CelebrationsPage} />
      <Route path="/services/mc" component={MCPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/blog/:slug" component={BlogPostPage} />
      <Route path="/gallery" component={GalleryPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/prices" component={PricesPage} />
      <Route path="/faq" component={FAQPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <BaseRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Router />
        </main>
        <Footer />
      </div>
      <Toaster />
    </BaseRouter>
  );
}

export default App;
