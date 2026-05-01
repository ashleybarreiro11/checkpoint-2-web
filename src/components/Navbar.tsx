import { NavLink } from "react-router-dom";

export function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white px-6 py-4">
      <h1 className="text-base font-semibold text-gray-900 mb-3">
        Space Reservation System
      </h1>
      <nav className="flex gap-1">
        <NavLink
          to="/spaces"
          className={({ isActive }) =>
            `text-sm px-4 py-1.5 rounded-lg transition-colors ${
              isActive
                ? "bg-gray-900 text-white"
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
            }`
          }
        >
          Spaces
        </NavLink>
        <NavLink
          to="/reservations"
          className={({ isActive }) =>
            `text-sm px-4 py-1.5 rounded-lg transition-colors ${
              isActive
                ? "bg-gray-900 text-white"
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
            }`
          }
        >
          Reservations
        </NavLink>
      </nav>
    </header>
  );
}
