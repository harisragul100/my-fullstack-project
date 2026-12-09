import { Route, Routes } from "react-router-dom";
import MainLayout from "./Layouts/MainLayouts";
import Home from "./pages/Home";
import Services from "./pages/services";
import ServiceDetails from "./pages/ServiceDetails";
import About from "./pages/about";
import Contact from "./pages/Contact";
import NotFound from "./pages/notfound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetails />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
