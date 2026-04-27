import { createSlice } from "@reduxjs/toolkit";
import { addHours } from "date-fns";
import type { EventLike } from "../../interfaces/EventInterface";

const tempEvent = {
  _id: new Date().getTime(),
  title: "Cumpleaños de mi hermano",
  notes: "Hay que comprar el libro",
  start: new Date(),
  end: addHours(new Date(), 2),
  bgColor: "#fafafa",
  user: {
    _id: "1",
    name: "John Doe",
  },
};

export const calendarSlice = createSlice({
  name: "calendar",
  initialState: {
    events: [tempEvent],
    activeEvent: null as EventLike | null,
  },
  reducers: {
    onSetActiveEvent: (state, { payload }) => {
      state.activeEvent = payload;
    },
    onAddNewEvent: (state, { payload }) => {
      state.events.push(payload);
      state.activeEvent = null;
    },
    onUpdateEvent: (state, { payload }) => {
      state.events = state.events.map((event) => {
        if (event._id === payload._id) {
          return payload;
        }
        return event;
      });
    },
    onDeleteEvent: (state) => {
      if (state.activeEvent === null) return;
      state.events = state.events.filter(
        (event) => event._id !== state.activeEvent?._id,
      );
      state.activeEvent = null;
    },
  },
});

export const { onSetActiveEvent, onAddNewEvent, onUpdateEvent, onDeleteEvent } =
  calendarSlice.actions;
