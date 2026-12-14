const street: [number, string][] = [
  [1, "Berlin Demo Brandenburg Gate"],
  [2, "Berlin Springpfuhl"],
  [3, "Berlin Victory Column"],
  [4, "Berlin Demo Brandenburg Gate"],
  [5, "Berlin Viktoriapark"],
  [6, "Berlin National Monument for the Wars of Liberation"],
  [7, "Berlin Viktoriapark"],
  [8, "Berlin Friedrichstrasse"],
  [9, "Street of 17th June"],
  [10, "Berlin Springpfuhl"],
  [11, "Berlin Springpfuhl"],
  [12, "Berlin Friedrichstrasse"],
  [13, "Bottle of Whisky"],
  [14, "Bottle of Whisky"],
  [15, "Berlin Gardens of the World"],
  [17, "Berlin Friedrichstrasse"],
  [18, "Berlin Springpfuhl"],
  [19, "Berlin Victory Column"],
  [20, "Berlin Friedrichstrasse"],
  [21, "Berlin Demo Brandenburg Gate"],
  [22, "Street of 17th June"],
  [23, "Berlin Springpfuhl"],
];

export const photos = [
  ...street.map(([number, location], index) => ({
    src: `/gallery/Street-${number}.webp`,
    alt: `Street photography ${index + 1}`,
    category: "Street",
    location,
  })),
  ...Array.from({ length: 17 }, (_, index) => ({
    src: `/gallery/Urlaub (${index + 1}).JPG`,
    alt: `Travel photography ${index + 1}`,
    category: "Nature",
    location: index < 5 || index === 16 ? "Denmark" : "Schöneberg North Sea",
  })),
];

export type Photo = (typeof photos)[number];
