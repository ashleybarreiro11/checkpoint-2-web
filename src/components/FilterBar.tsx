import { useContext } from "react";
import { WorkspaceContext } from "../context/AppContext";
import type { SpaceType } from "../types";

export function FilterBar() {
  const { spaces, filters, setTypeFilter, setAvailabilityFilter } =
    useContext(WorkspaceContext)!;

  const types: (SpaceType | "all")[] = [
    "all",
    ...Array.from(new Set(spaces.map((s) => s.type))),
  ];

  const selectClass =
    "text-xs text-gray-700 border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-gray-300";

  return (
    <div className="flex gap-4 flex-wrap mb-6">
      <div className="flex items-center gap-2">
        <label className="text-xs text-gray-400">Type</label>
        <select
          value={filters.type}
          onChange={(e) => setTypeFilter(e.target.value as SpaceType | "all")}
          className={selectClass}
        >
          {types.map((t) => (
            <option key={t} value={t}>
              {t === "all" ? "All" : t}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-xs text-gray-400">Availability</label>
        <select
          value={filters.available}
          onChange={(e) =>
            setAvailabilityFilter(
              e.target.value as "all" | "available" | "unavailable",
            )
          }
          className={selectClass}
        >
          <option value="all">All</option>
          <option value="available">Available</option>
          <option value="unavailable">Not available</option>
        </select>
      </div>
    </div>
  );
}
