export const timeValidator = (startTime: string, endTime: string) => {
  const [startHours, startMinutes, startSeconds] = startTime
    .split(":")
    .map(Number);
  const [endHours, endMinutes, endSeconds] = endTime.split(":").map(Number);
  const startTotalSeconds =
    startHours * 3600 + startMinutes * 60 + startSeconds;
  const endTotalSeconds = endHours * 3600 + endMinutes * 60 + endSeconds;
  if (startTotalSeconds >= endTotalSeconds) {
    return false;
  } else {
    return true;
  }
};
