import type { Event } from "react-big-calendar";

interface Props {
  event: Event & { user?: { name: string; _id: string } };
}

export const CalendarEvent = ({ event }: Props) => {
  const { title, user } = event;

  return (
    <>
      <strong>{title}</strong>
      <p> - {user?.name ?? "No usuario"}</p>
    </>
  );
};
