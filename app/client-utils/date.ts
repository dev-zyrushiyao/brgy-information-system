export function formatDate(date: Date) {
  const newDate = new Date(date).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return newDate;
}
