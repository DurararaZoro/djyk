import { describe, expect, it } from "vitest";
import { artist, genres, venues, events } from "./artist-content";
describe("Client-provided artist facts", () => {
  it("includes exactly the ten supplied genres", () => {
    expect(genres).toEqual([
      "Bollywood",
      "Commercial",
      "Punjabi",
      "Marathi",
      "EDM",
      "House",
      "Techno",
      "Hip-Hop",
      "R&B",
      "Retro",
    ]);
  });
  it("preserves the four supplied venues", () => {
    expect(venues).toEqual([
      { name: "Fisco Poolside", location: "Poolside" },
      { name: "Agent Jack", location: "Borivali" },
      { name: "Times Square", location: "Malad" },
      { name: "Fisco", location: "Dahisar" },
    ]);
  });
  it("does not invent missing contact details", () => {
    expect([artist.phone, artist.email, artist.instagram]).toEqual(["", "", ""]);
  });
  it("includes the six requested event formats", () => {
    expect(events.map((event) => event.name)).toEqual([
      "Club Nights",
      "Festivals",
      "College Events",
      "Weddings",
      "Corporate Events",
      "Private Events",
    ]);
  });
});
