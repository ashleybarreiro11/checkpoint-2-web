import { createContext, useState, type PropsWithChildren } from "react";
import { initialSpaces } from "../data";
import type { Space, Reservation, Filters, SpaceType } from "../types";

export type WorkspaceContextValue = {
  spaces: Space[];
  reservations: Reservation[];
  filters: Filters;
  filteredSpaces: Space[];
  summary: {
    totalSpaces: number;
    availableSpaces: number;
    activeReservations: number;
    totalRevenue: number;
  };
  reserveSpace: (spaceId: number, hours: number) => void;
  cancelReservation: (reservationId: string) => void;
  setTypeFilter: (type: SpaceType | "all") => void;
  setAvailabilityFilter: (
    available: "all" | "available" | "unavailable",
  ) => void;
};

export const WorkspaceContext = createContext<
  WorkspaceContextValue | undefined
>(undefined);

export function WorkspaceContextProvider({ children }: PropsWithChildren) {
  const [spaces, setSpaces] = useState<Space[]>(initialSpaces);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [filters, setFilters] = useState<Filters>({
    type: "all",
    available: "all",
  });

  const reserveSpace = (spaceId: number, hours: number) => {
    const space = spaces.find((s) => s.id === spaceId);
    if (!space || !space.available) return;

    const newReservation: Reservation = {
      id: `res-${Date.now()}`,
      space: { ...space },
      hours,
      total: hours * space.pricePerHour,
      date: new Date().toLocaleDateString("es-CO"),
    };

    setSpaces((prev) =>
      prev.map((s) => (s.id === spaceId ? { ...s, available: false } : s)),
    );
    setReservations((prev) => [...prev, newReservation]);
  };

  const cancelReservation = (reservationId: string) => {
    const reservation = reservations.find((r) => r.id === reservationId);
    if (!reservation) return;

    setSpaces((prev) =>
      prev.map((s) =>
        s.id === reservation.space.id ? { ...s, available: true } : s,
      ),
    );
    setReservations((prev) => prev.filter((r) => r.id !== reservationId));
  };

  const setTypeFilter = (type: SpaceType | "all") => {
    setFilters((prev) => ({ ...prev, type }));
  };

  const setAvailabilityFilter = (
    available: "all" | "available" | "unavailable",
  ) => {
    setFilters((prev) => ({ ...prev, available }));
  };

  const filteredSpaces = spaces.filter((space) => {
    const matchType = filters.type == "all" || space.type === filters.type;
    const matchAvail =
      filters.available === "all" ||
      (filters.available === "available" && space.available) ||
      (filters.available === "unavailable" && !space.available);
    return matchType && matchAvail;
  });

  const summary = {
    totalSpaces: spaces.length,
    availableSpaces: spaces.filter((s) => s.available).length,
    activeReservations: reservations.length,
    totalRevenue: reservations.reduce((acc, r) => acc + r.total, 0),
  };

  const value: WorkspaceContextValue = {
    spaces,
    reservations,
    filters,
    filteredSpaces,
    summary,
    reserveSpace,
    cancelReservation,
    setTypeFilter,
    setAvailabilityFilter,
  };

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}
