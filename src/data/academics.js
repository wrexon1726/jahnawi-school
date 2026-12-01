import {
  RiBookOpenLine,
  RiCalculatorLine,
  RiChatSmile2Line,
  RiComputerLine,
  RiEarthLine,
  RiFlaskLine,
  RiHeartsLine,
  RiMusic2Line,
  RiPaletteLine,
  RiRunLine,
  RiTranslate2,
  RiUserHeartLine,
} from "@remixicon/react";
import { photos } from "@/data/photos";

/** The three stages of school, LKG to Grade 8 — home and academics pages */
export const stages = [
  {
    name: "Pre-primary",
    grades: "LKG – UKG",
    ages: "Ages 4–6",
    text: "Learning through play, stories, rhymes and hands-on activities, so children grow curious, social and ready to read and count.",
    focus: ["Phonics & early reading", "Numbers & shapes", "Fine motor skills", "Rhymes, art & play"],
    photo: photos.diwaliRangoli,
  },
  {
    name: "Primary",
    grades: "Grade 1 – 5",
    ages: "Ages 6–11",
    text: "Firm foundations in languages and mathematics, with environmental studies that connect lessons to the world around the child.",
    focus: ["English & Hindi", "Mathematics", "Environmental studies", "Computer basics"],
    photo: photos.studentsClassroom,
  },
  {
    name: "Middle school",
    grades: "Grade 6 – 8",
    ages: "Ages 11–14",
    text: "Subject teaching in science, mathematics and social science that builds reasoning, independent study and readiness for Grade 9.",
    focus: ["Science", "Mathematics", "Social science", "Third language"],
    photo: photos.classroomGathering,
  },
];

/** Subjects taught across the school */
export const subjects = [
  { name: "English", Icon: RiBookOpenLine },
  { name: "Hindi", Icon: RiTranslate2 },
  { name: "Mathematics", Icon: RiCalculatorLine },
  { name: "Science & EVS", Icon: RiFlaskLine },
  { name: "Social science", Icon: RiEarthLine },
  { name: "Computer", Icon: RiComputerLine },
  { name: "Art & craft", Icon: RiPaletteLine },
  { name: "Music & dance", Icon: RiMusic2Line },
  { name: "Physical education", Icon: RiRunLine },
  { name: "Moral education", Icon: RiHeartsLine },
  { name: "General knowledge", Icon: RiChatSmile2Line },
  { name: "Life skills", Icon: RiUserHeartLine },
];

/** How lessons are taught */
export const approach = [
  {
    title: "Activity-based learning",
    text: "Children learn by doing — models, experiments, games and group work make ideas stick.",
  },
  {
    title: "Attention to every child",
    text: "Teachers know each student, notice where they struggle and help them catch up early.",
  },
  {
    title: "Values in everyday life",
    text: "Respect, honesty and humility — our motto in practice — are part of every school day.",
  },
  {
    title: "Partnership with parents",
    text: "Regular parent–teacher meetings and report cards keep families involved in progress.",
  },
];

/** How progress is checked through the year */
export const assessment = [
  {
    title: "Everyday observation",
    text: "Class work, homework, reading and participation show how a child is learning day to day.",
  },
  {
    title: "Periodic tests",
    text: "Short unit tests through the term help students revise and help teachers adjust their teaching.",
  },
  {
    title: "Term examinations",
    text: "Half-yearly and annual examinations from the primary years, following the CBSE pattern.",
  },
  {
    title: "Report cards & meetings",
    text: "Parents receive report cards and meet teachers to talk about strengths and next steps.",
  },
];
