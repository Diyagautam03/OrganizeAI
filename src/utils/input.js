export const generateRandomColor = () => {
  const colors = [];
  for (let i = 0; i < 5; i++) {
    const hue = Math.floor(Math.random() * 361);
    const saturation = Math.floor(Math.random() * 41) + 60; // 60% to 100%

    colors.push(`hsl(${hue}, ${saturation}%, ${70}%)`);
  }

  return colors;
};
