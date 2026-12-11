export const messages = Array.from({ length: 6 }, (_, index) => ({
  id: String(index + 1),
  subject: `Message ${index + 1}`,
  body: `This is the body of message ${index + 1}.`,
  color: ['#f4c7c3', '#fce8b2', '#b7e1cd', '#c6dafc', '#e1bee7', '#ffe0b2'][index],
}));
