export const layers = [
  { id: "home", name: "Cirrus", hint: "Home", altitude: 12000 },
  { id: "who", name: "Altocumulus", hint: "Who", altitude: 6000 },
  { id: "work", name: "Cumulus", hint: "Work", altitude: 2000 },
  { id: "signal", name: "Stratus", hint: "Signal & Kit", altitude: 500 },
  { id: "contact", name: "Ground", hint: "Contact", altitude: 0 },
];

const metres = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
export const formatAltitude = (altitude: number) => `${metres.format(altitude)} m`;
