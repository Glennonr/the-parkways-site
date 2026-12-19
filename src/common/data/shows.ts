// **Editing the list of shows here will update the Shows page and the home page**


export type Show = {
    id: number;
    date: string;
    venue: string;
    ticketLink: string;
    image: string;
    headline: string;
    time?: string;
    location?: string;
};

export const shows: Show[] = [];

// Compare calendar days in the band's time zone. Accept the old written dates and ISO dates.
export function getUpcomingShows(now = new Date(), listings: readonly Show[] = shows) {
    const today = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "America/New_York",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(now);

    return listings.flatMap(show => {
        const match = /^(\d+(?::\d+)?\s*(?:am|pm))\s+(.+)$/i.exec(show.date);
        const date = match?.[2] ?? show.date;
        const timestamp = Date.parse(`${date} UTC`);
        if (!Number.isFinite(timestamp)) return [];

        const day = new Date(timestamp).toISOString().slice(0, 10);
        return day >= today ? [{ ...show, date, time: show.time || match?.[1], day }] : [];
    }).sort((a, b) => a.day.localeCompare(b.day));
}
