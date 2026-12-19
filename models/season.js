const SEASONS = [
  "summer", // 0  January
  "summer", // 1  February
  "autumn", // 2  March
  "autumn", // 3  April
  "autumn", // 4  May
  "winter", // 5  June
  "winter", // 6  July
  "winter", // 7  August
  "spring", // 8  September
  "spring", // 9  October
  "spring", // 10 November
  "summer", // 11 December
];

export function getMeteorologicalSeason(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError("date must be a valid Date");
  }

  return SEASONS.at(date.getMonth());
}
