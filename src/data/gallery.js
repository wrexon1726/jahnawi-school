import { photos } from "@/data/photos";

export const galleryCategories = ["All", "Campus", "Celebrations", "Classrooms"];

/** The gallery page — add a photo to photos.js, then list it here with its category */
export const gallery = [
  { ...photos.culturalProgramme, category: "Celebrations" },
  { ...photos.campusFront, category: "Campus" },
  { ...photos.flagHoisting, category: "Celebrations" },
  { ...photos.studentsClassroom, category: "Classrooms" },
  { ...photos.diwaliRangoli, category: "Celebrations" },
  { ...photos.campusCourtyard, category: "Campus" },
  { ...photos.classroomGathering, category: "Classrooms" },
  { ...photos.campusBuilding, category: "Campus" },
  { ...photos.classroomTribute, category: "Classrooms" },
  { ...photos.campusMorning, category: "Campus" },
  { ...photos.campusCorridor, category: "Campus" },
];
