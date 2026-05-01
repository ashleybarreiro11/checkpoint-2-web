import { useContext } from "react";
import type { Reservation } from "../types";
import { WorkspaceContext } from "../context/AppContext";

interface Props {
  reservation: Reservation;
}

export function ReservationCard({ reservation }: Props) {
  const { cancelReservation } = useContext(WorkspaceContext)!;

  return (
    <div className="flex flex-col gap-3 p-5 rounded-xl border border-gray-200 bg-white">
      <h4 className="text-sm font-semibold text-gray-900">
        {reservation.space.name}
      </h4>

      <div className="flex flex-col gap-1 text-xs text-gray-500">
        <span>{reservation.date}</span>
        <span>{reservation.hours} hour(s)</span>
        <span className="text-gray-700 font-medium">
          Total: ${reservation.total.toLocaleString("es-CO")}
        </span>
      </div>

      <button
        onClick={() => cancelReservation(reservation.id)}
        className="mt-1 text-xs text-red-500 hover:text-red-700 border border-red-200 hover:border-red-400 rounded-lg px-3 py-1.5 transition-colors w-fit"
      >
        Cancel reservation
      </button>
    </div>
  );
}
