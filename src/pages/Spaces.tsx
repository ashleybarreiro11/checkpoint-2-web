import { useContext } from "react";
import { WorkspaceContext } from "../context/AppContext";
import { SpaceCard } from "../components/SpaceCard";
import { FilterBar } from "../components/FilterBar";

export function SpacesView() {
  const { filteredSpaces, summary } = useContext(WorkspaceContext)!;

  return (
    <div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-3 mb-6">
        {[
          { label: "Total spaces", value: summary.totalSpaces },
          { label: "Available", value: summary.availableSpaces },
          { label: "Active reservations", value: summary.activeReservations },
          {
            label: "Total revenue",
            value: `$${summary.totalRevenue.toLocaleString("es-CO")}`,
          },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="p-4 rounded-xl border border-gray-200 bg-white text-center"
          >
            <div className="text-xl font-semibold text-gray-900">{value}</div>
            <div className="text-xs text-gray-400 mt-1">{label}</div>
          </div>
        ))}
      </div>

      <FilterBar />

      {filteredSpaces.length === 0 ? (
        <p className="text-sm text-gray-400">
          There are no spaces that match the filters.
        </p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
          {filteredSpaces.map((space) => (
            <SpaceCard key={space.id} space={space} />
          ))}
        </div>
      )}
    </div>
  );
}
