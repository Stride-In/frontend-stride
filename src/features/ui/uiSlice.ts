import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Page } from "../../types/domain";
import { bookings, services } from "../../data/mock-data";

type AudienceTab = "FOR STUDENTS" | "FOR MENTORS";

type UiState = {
  page: Page;
  selectedServiceId: string;
  selectedBookingId: string;
  homeSearchQuery: string;
  activeHomeNav: string;
  activeAudienceTab: AudienceTab;
};

const initialState: UiState = {
  page: "home",
  selectedServiceId: services[0].id,
  selectedBookingId: bookings[0].id,
  homeSearchQuery: "",
  activeHomeNav: "Marketplace",
  activeAudienceTab: "FOR STUDENTS",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    navigate(state, action: PayloadAction<Page>) {
      state.page = action.payload;
    },
    openService(state, action: PayloadAction<string>) {
      state.selectedServiceId = action.payload;
      state.page = "service";
    },
    openBooking(state, action: PayloadAction<string>) {
      state.selectedBookingId = action.payload;
      state.page = "bookingDetail";
    },
    setHomeSearchQuery(state, action: PayloadAction<string>) {
      state.homeSearchQuery = action.payload;
    },
    setActiveHomeNav(state, action: PayloadAction<string>) {
      state.activeHomeNav = action.payload;
    },
    setActiveAudienceTab(state, action: PayloadAction<AudienceTab>) {
      state.activeAudienceTab = action.payload;
    },
  },
});

export const {
  navigate,
  openBooking,
  openService,
  setActiveAudienceTab,
  setActiveHomeNav,
  setHomeSearchQuery,
} = uiSlice.actions;

export const uiReducer = uiSlice.reducer;
