export const getMonth = () => {
  const currentDate = new Date();
  let year = currentDate.getFullYear();
  let month = currentDate.getMonth() + 1;
  if (month > 12) {
    month = 1;
    year += 1;
  }
  const monthString = `${year}-${month.toString().padStart(2, '0')}`;
  return [monthString, monthString];
};
