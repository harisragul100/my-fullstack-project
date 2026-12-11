import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

function MainLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#9DF074] via-[#6CE48D] to-[#41D49E] sm:p-5 lg:p-8">
      {/* Subtle decorative rings matching the reference frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-8 hidden h-52 w-52 rounded-full border-[18px] border-white/20 sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-1/4 hidden h-10 w-10 rounded-full border-[5px] border-white/35 sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-12 hidden h-64 w-64 rounded-full border-[20px] border-white/20 sm:block"
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col overflow-hidden bg-white sm:min-h-[calc(100vh-4rem)] sm:rounded-2xl sm:shadow-2xl">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default MainLayout;
