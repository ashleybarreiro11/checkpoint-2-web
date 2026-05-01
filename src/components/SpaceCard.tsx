import { useState, useContext } from "react";
import type { Space } from "../types";
import { WorkspaceContext } from "../context/AppContext";

interface Props {
  space: Space;
}

export function SpaceCard({ space }: Props) {
  const { reserveSpace } = useContext(WorkspaceContext)!;
  const [hours, setHours] = useState<number>(1);

  const handleReserve = () => {
    if (hours < 1) return;
    reserveSpace(space.id, hours);
  };

  return (
    <div
      className={`flex flex-col gap-3 p-5 rounded-xl border bg-white ${space.available ? "border-gray-200" : "border-gray-100 opacity-70"}`}
    >
      <div className="flex items-start justify-between">
        <h3 className="text-sm font-semibold text-gray-900">{space.name}</h3>
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full ${space.available ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-400"}`}
        >
          {space.available ? "Available" : "Not Available"}
        </span>
      </div>

      <span className="text-xs text-gray-400 uppercase tracking-wide">
        {space.type}
      </span>

      <div className="flex flex-col gap-1 text-xs text-gray-500">
        <span>{space.location}</span>
        <span>Capacity: {space.capacity}</span>
        <span className="text-gray-700 font-medium">
          ${space.pricePerHour.toLocaleString("es-CO")}/hr
        </span>
      </div>

      {space.available && (
        <div className="flex items-center gap-2 pt-1 border-t border-gray-100">
          <input
            type="number"
            min={1}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="w-14 text-xs text-center border border-gray-200 rounded-md py-1 focus:outline-none focus:ring-1 focus:ring-gray-300"
          />
          <span className="text-xs text-gray-400">hours</span>
          <button
            onClick={handleReserve}
            className="ml-auto text-xs font-medium bg-gray-900 text-white px-3 py-1 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Reserve
          </button>
        </div>
      )}
    </div>
  );
}
