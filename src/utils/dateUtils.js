export const fmtDate = () => {
  return new Date().toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const formatRelativeTime = (date) => {
  // puedes implementar tu propia lógica si lo deseas
  return new Date(date).toLocaleString();
};