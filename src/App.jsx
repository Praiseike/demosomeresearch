import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import ImpactDetail from "./pages/ImpactDetail";
import Impacts from "./pages/Impacts";
import Journal from "./pages/Journal";
import Leadership from "./pages/Leadership";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";
import Partners from "./pages/Partners";
import Repository from "./pages/Repository";
import ServiceDetail from "./pages/ServiceDetail";
import Services from "./pages/Services";
import Testimonials from "./pages/Testimonials";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/about-us" element={<Navigate to="/about" replace />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/impacts" element={<Impacts />} />
        <Route path="/impact" element={<Navigate to="/impacts" replace />} />
        <Route path="/impacts/:slug" element={<ImpactDetail />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/repository" element={<Repository />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/leadership" element={<Leadership />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Legal kind="privacy" />} />
        <Route path="/ethics" element={<Legal kind="ethics" />} />
        <Route path="/accessibility" element={<Legal kind="accessibility" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
