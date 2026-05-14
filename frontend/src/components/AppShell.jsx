import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const AppShell = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <main className="city-grid-bg min-h-screen p-4 md:p-6">
      <div className="grid gap-4 md:grid-cols-[260px_1fr]">
        <div className="hidden md:block">
          <Sidebar />
        </div>
        {mobileOpen ? (
          <div className="glass fixed inset-0 z-40 p-4 md:hidden">
            <div className="mb-3 flex justify-end">
              <button
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-cyan-400/30 px-3 py-1 text-sm"
              >
                Close
              </button>
            </div>
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        ) : null}
        <section>
          <Navbar onMenuClick={() => setMobileOpen(true)} />
          {children}
        </section>
      </div>
    </main>
  );
};

export default AppShell;
