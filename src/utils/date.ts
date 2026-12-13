// Frontmatter 的日期（如 2026-01-15）會被解析成 UTC 午夜，
// 一律以 UTC 格式化，避免建置機器的時區讓日期差一天。
const dateFormatter = new Intl.DateTimeFormat("zh-TW", {
  timeZone: "UTC",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const partsOf = (date: Date) => {
  const parts = Object.fromEntries(
    dateFormatter.formatToParts(date).map((part) => [part.type, part.value]),
  );
  return { year: parts.year, month: parts.month, day: parts.day };
};

/** `<time datetime>` 用的機器可讀格式：YYYY-MM-DD */
export const toDatetimeAttr = (date: Date): string =>
  date.toISOString().slice(0, 10);

/** 顯示用的完整日期，維持站內一致的 YYYY-MM-DD 樣式 */
export const formatDate = (date: Date): string => {
  const { year, month, day } = partsOf(date);
  return `${year}-${month}-${day}`;
};

/** 歸檔頁年份標題下方使用的月日：MM-DD */
export const formatMonthDay = (date: Date): string => {
  const { month, day } = partsOf(date);
  return `${month}-${day}`;
};
