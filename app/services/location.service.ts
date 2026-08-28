import { CityItem, StateItem } from "../types/locations";
import { apiFetch } from "./api";

export const locationService = {
  states: () => apiFetch<StateItem[]>("/directory/locations/states"),

  cities: (state: string) =>
    apiFetch<CityItem[]>(`/directory/locations/states/${state}/cities`),
};
