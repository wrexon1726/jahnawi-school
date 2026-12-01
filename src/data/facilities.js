import {
  RiBookShelfLine,
  RiBuilding2Line,
  RiFirstAidKitLine,
  RiFlaskLine,
  RiHome4Line,
  RiPlantLine,
  RiRestaurantLine,
  RiTrophyLine,
} from "@remixicon/react";

/** Campus facilities — the facilities page and the home page's highlights */
export const facilities = [
  {
    title: "Airy classrooms",
    text: "Well-lit classrooms opening onto the verandah, with space for group work and display boards.",
    Icon: RiBuilding2Line,
  },
  {
    title: "Library & reading corner",
    text: "Story books, reference books and magazines to build a daily reading habit.",
    Icon: RiBookShelfLine,
  },
  {
    title: "Science activities",
    text: "Simple experiments and models that make science lessons hands-on.",
    Icon: RiFlaskLine,
  },
  {
    title: "Play & sports",
    text: "An open courtyard for assembly, games, yoga, drills and sports days.",
    Icon: RiTrophyLine,
  },
  {
    title: "Residential hostel",
    text: "A supervised hostel for students who live on campus, with a steady daily routine.",
    Icon: RiHome4Line,
  },
  {
    title: "Meals for boarders",
    text: "Regular, wholesome meals for hostel students at fixed times through the day.",
    Icon: RiRestaurantLine,
  },
  {
    title: "Health & safety",
    text: "First aid on campus, a watchful staff and a gate that is supervised during school hours.",
    Icon: RiFirstAidKitLine,
  },
  {
    title: "Green surroundings",
    text: "A quiet setting in Gola, away from busy roads — a calm place to learn and grow.",
    Icon: RiPlantLine,
  },
];

/** A day in the hostel */
export const hostelRoutine = [
  "Morning prayer, exercise and breakfast before school",
  "Lessons in class through the school day",
  "Evening games and free time in the courtyard",
  "Supervised study hours with help from teachers",
  "Dinner, a short quiet time and lights out",
];
