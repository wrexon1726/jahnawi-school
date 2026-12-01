import { photos } from "@/data/photos";

/** Clubs and activities — the student life page (the icons are the school's own artwork in public/icons) */
export const activities = [
  {
    title: "Creative arts",
    text: "Drawing, painting, craft workshops, music and dance classes that spark imagination.",
    icon: "/icons/learning.png",
  },
  {
    title: "Sports & fitness",
    text: "Football, cricket, badminton, yoga and regular drills that build teamwork and health.",
    icon: "/icons/graduation.png",
  },
  {
    title: "Academic clubs",
    text: "Storytelling, reading circles, science experiments and maths puzzles that make learning playful.",
    icon: "/icons/reading.png",
  },
];

/** Celebrations and events through the year, with photos from campus */
export const celebrations = [
  {
    title: "National days",
    text: "Independence Day and Republic Day begin with flag hoisting, followed by drills, songs and speeches by students.",
    photo: photos.flagHoisting,
  },
  {
    title: "Cultural programmes",
    text: "Students perform folk dances, songs and plays that celebrate the traditions of Jharkhand and India.",
    photo: photos.culturalProgramme,
  },
  {
    title: "Festivals",
    text: "Diwali rangoli, Holi, Saraswati Puja and other festivals bring the whole school together in colour.",
    photo: photos.diwaliRangoli,
  },
  {
    title: "Days of remembrance",
    text: "We honour great Indians on their anniversaries, so children learn the stories behind the nation.",
    photo: photos.classroomTribute,
  },
];
