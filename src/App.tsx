import { Navigate, Route, Routes } from "react-router-dom";
import { WorkspaceContextProvider } from "./context/AppContext";
import { SpacesView } from "./pages/Spaces";
import { ReservationsView } from "./pages/Reservations";
import { Navbar } from "./components/Navbar";

export default function App() {
  return (
    <WorkspaceContextProvider>
      <div className="min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <main className="px-6 py-6 max-w-6xl mx-auto">
          <Routes>
            <Route path="/spaces" element={<SpacesView />} />
            <Route path="/reservations" element={<ReservationsView />} />
            <Route path="*" element={<Navigate to="/spaces" replace />} />
          </Routes>
        </main>
      </div>
    </WorkspaceContextProvider>
  );
}
