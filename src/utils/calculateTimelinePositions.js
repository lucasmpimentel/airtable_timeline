export function calculateXPosition(startDate, minDate, maxDate, containerWidth) {
  const start = new Date(startDate);
  const min = new Date(minDate);
  const max = new Date(maxDate);

  const totalDays = (max - min) / (1000 * 60 * 60 * 24);
  const daysFromStart = (start - min) / (1000 * 60 * 60 * 24);

  return (daysFromStart / totalDays) * containerWidth;
}

export function calculateWidth(startDate, endDate, minDate, maxDate, containerWidth) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const min = new Date(minDate);
  const max = new Date(maxDate);

  const totalDays = (max - min) / (1000 * 60 * 60 * 24);
  const itemDays = (end - start) / (1000 * 60 * 60 * 24);

  const realWidth = (itemDays / totalDays) * containerWidth;

  const minWidth = 200;

  const maxWidth = containerWidth * 0.3;

  return Math.max(minWidth, Math.min(realWidth, maxWidth));
}