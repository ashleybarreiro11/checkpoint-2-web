export type SpaceType =
  | "meeting room"
  | "private office"
  | "shared desk"
  | "creative room";

export interface Space {
  id: number;
  name: string;
  type: SpaceType;
  capacity: number;
  location: string;
  pricePerHour: number;
  available: boolean;
}

export interface Reservation {
  id: string;
  space: Space;
  hours: number;
  total: number;
  date: string;
}

export interface Filters {
  type: SpaceType | "all";
  available: "all" | "available" | "unavailable";
}
