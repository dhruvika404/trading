export const BOOK_TICKET_URL = "https://in.bookmyshow.com/";

export const openBookTicketInNewTab = () => {
  if (typeof window === "undefined") return;
  window.open(BOOK_TICKET_URL, "_blank", "noopener,noreferrer");
};

