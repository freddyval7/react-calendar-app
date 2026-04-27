import { useState } from "react";
import { Calendar, type EventPropGetter, type View } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";

import { Navbar } from "../components/Navbar";
import { localizer } from "../../helpers/calendarLocalizer";
import { getMessagesEs } from "../../helpers/getMessages";
import { CalendarEvent } from "../components/CalendarEvent";
import { CalendarModal } from "../components/CalendarModal";
import { useUiStore } from "../../hooks/useUiStore";
import { useCalendarStore } from "../../hooks/useCalendarStore";
import { FabAddNew } from "../components/FabAddNew";
import { FabDelete } from "../components/FabDelete";
import type { EventLike } from "../../interfaces/EventInterface";

export const CalendarPage = () => {
  const { events, setActiveEvent } = useCalendarStore();
  const { openDateModal } = useUiStore();

  // Temporal workaround to avoid the pagination bug in React +19
  const [currentView, setCurrentView] = useState<View>(
    (localStorage.getItem("currentView") as View) || "month",
  );
  const [currentDate, setCurrentDate] = useState<Date | undefined>(undefined);

  const eventStyleGetter: EventPropGetter<EventLike> = () => {
    const style = {
      backgroundColor: "#347CF7",
      borderRadius: "0px",
      opacity: 0.8,
      color: "white",
    };

    return {
      style,
    };
  };

  const onViewChanged = (event: View) => {
    localStorage.setItem("currentView", event);
    setCurrentView(event);
  };

  const onSelect = (event: EventLike) => {
    setActiveEvent(event);
  };

  return (
    <>
      <Navbar />

      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: "calc(100vh - 80px)" }}
        culture="es"
        messages={getMessagesEs()}
        eventPropGetter={eventStyleGetter}
        onView={onViewChanged}
        view={currentView}
        date={currentDate}
        onNavigate={(date) => {
          setCurrentDate(date);
        }}
        components={{
          event: CalendarEvent,
        }}
        onDoubleClickEvent={openDateModal}
        onSelectEvent={onSelect}
      />
      <CalendarModal />
      <FabAddNew />
      <FabDelete />
    </>
  );
};
