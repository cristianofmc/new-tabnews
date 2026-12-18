import { getMeteorologicalSeason } from "#models/season.js";

describe("getMeteorologicalSeason", () => {
  describe("returns the season for every month", () => {
    test.each([
      { month: "January", date: "2026-01-15T12:00:00", expected: "summer" },
      { month: "February", date: "2026-02-15T12:00:00", expected: "summer" },
      { month: "March", date: "2026-03-15T12:00:00", expected: "autumn" },
      { month: "April", date: "2026-04-15T12:00:00", expected: "autumn" },
      { month: "May", date: "2026-05-15T12:00:00", expected: "autumn" },
      { month: "June", date: "2026-06-15T12:00:00", expected: "winter" },
      { month: "July", date: "2026-07-15T12:00:00", expected: "winter" },
      { month: "August", date: "2026-08-15T12:00:00", expected: "winter" },
      { month: "September", date: "2026-09-15T12:00:00", expected: "spring" },
      { month: "October", date: "2026-10-15T12:00:00", expected: "spring" },
      { month: "November", date: "2026-11-15T12:00:00", expected: "spring" },
      { month: "December", date: "2026-12-15T12:00:00", expected: "summer" },
    ])("$month is $expected", ({ date, expected }) => {
      expect(getMeteorologicalSeason(new Date(date))).toBe(expected);
    });
  });

  describe("changes season on the first day of the month", () => {
    test.each([
      { date: "2026-02-28T23:59:59", expected: "summer" },
      { date: "2026-03-01T00:00:00", expected: "autumn" },
      { date: "2026-05-31T23:59:59", expected: "autumn" },
      { date: "2026-06-01T00:00:00", expected: "winter" },
      { date: "2026-08-31T23:59:59", expected: "winter" },
      { date: "2026-09-01T00:00:00", expected: "spring" },
      { date: "2026-11-30T23:59:59", expected: "spring" },
      { date: "2026-12-01T00:00:00", expected: "summer" },
    ])("$date is $expected", ({ date, expected }) => {
      expect(getMeteorologicalSeason(new Date(date))).toBe(expected);
    });
  });

  describe("handles the turn of the year and leap years", () => {
    test("December 31 is summer", () => {
      expect(getMeteorologicalSeason(new Date("2026-12-31T23:59:59"))).toBe(
        "summer",
      );
    });

    test("January 1 is summer", () => {
      expect(getMeteorologicalSeason(new Date("2027-01-01T00:00:00"))).toBe(
        "summer",
      );
    });

    test("February 29 on a leap year is summer", () => {
      expect(getMeteorologicalSeason(new Date("2028-02-29T12:00:00"))).toBe(
        "summer",
      );
    });
  });

  describe("rejects invalid input", () => {
    test.each([
      { label: "a string", value: "2026-12-15" },
      { label: "a number", value: 1765584000000 },
      { label: "undefined", value: undefined },
      { label: "null", value: null },
    ])("throws TypeError for $label", ({ value }) => {
      expect(() => getMeteorologicalSeason(value)).toThrow(TypeError);
    });

    test("throws TypeError for an invalid Date", () => {
      expect(() => getMeteorologicalSeason(new Date("banana"))).toThrow(
        TypeError,
      );
    });
  });
});
