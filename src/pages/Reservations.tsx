import { useContext } from "react";
import { WorkspaceContext } from "../context/AppContext";
import { ReservationCard } from "../components/ReservationCard";

export function ReservationsView() {
  const { reservations, summary } = useContext(WorkspaceContext)!;

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-900 mb-4">
        My Reservations
      </h2>

      <div className="grid grid-cols-3 gap-4 mb-6 max-w-lg">
        {[
          {
            label: "Total revenue",
            value: `$${summary.totalRevenue.toLocaleString("es-CO")}`,
          },
          { label: "Active reservations", value: summary.activeReservations },
          { label: "Available spaces", value: summary.availableSpaces },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="p-4 rounded-xl border border-gray-200 bg-white"
          >
            <div className="text-lg font-semibold text-gray-900">{value}</div>
            <div className="text-xs text-gray-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {reservations.length === 0 ? (
        <p className="text-sm text-gray-400">
          You have no active reservations yet.
        </p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
          {reservations.map((res) => (
            <ReservationCard key={res.id} reservation={res} />
          ))}
        </div>
      )}
    </div>
  );
}
