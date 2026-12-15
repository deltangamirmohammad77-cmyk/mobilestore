export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export const isPhone = (v) =>
  /^(\+?\d{10,14}|09\d{9})$/.test(v.replace(/[\s-]/g, ""));
