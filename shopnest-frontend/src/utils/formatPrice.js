export const convertToINR = (price) => {
  const inrPrice = Number(price || 0) * 83;

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(inrPrice);
};
