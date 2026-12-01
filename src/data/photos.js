/**
 * Every photo on the site, with its alt text and size, so a picture reads the same wherever
 * it's used. Files live in public/images/common/. Add new photos here first.
 */
const photo = (file, alt, width, height) => ({ src: `/images/common/${file}`, alt, width, height });

export const photos = {
  campusFront: photo(
    "campus-front.jpeg",
    "The Jahnawi Vidya Mandir school building and courtyard on a sunny morning",
    1040,
    780,
  ),
  campusCourtyard: photo(
    "campus-courtyard.jpeg",
    "Classrooms along the open courtyard of Jahnawi Vidya Mandir",
    1040,
    780,
  ),
  campusMorning: photo("campus-morning.jpeg", "The school building and verandah before classes begin", 1040, 780),
  campusBuilding: photo("campus-building.jpeg", "The single-storey classroom block with its tiled roof", 1040, 780),
  campusCorridor: photo("campus-corridor.jpeg", "Classroom doors opening onto the school verandah", 1040, 780),
  flagHoisting: photo(
    "flag-hoisting.jpeg",
    "Students in uniform standing in rows at the flag-hoisting ceremony in the decorated courtyard",
    1280,
    720,
  ),
  classroomGathering: photo(
    "classroom-gathering.jpeg",
    "Teachers and students gathered in a classroom for a commemoration",
    1280,
    720,
  ),
  studentsClassroom: photo(
    "students-classroom.jpeg",
    "Students in school uniform with ID cards standing together in their classroom",
    1280,
    720,
  ),
  diwaliRangoli: photo(
    "diwali-rangoli.jpeg",
    "Students sitting beside the colourful “Happy Diwali” rangoli they made in the courtyard",
    1280,
    720,
  ),
  culturalProgramme: photo(
    "cultural-programme.jpeg",
    "Students performing a traditional folk dance at a cultural programme in front of the school",
    1600,
    1204,
  ),
  classroomTribute: photo(
    "classroom-tribute.jpeg",
    "A teacher offering a tribute at a garlanded portrait while students look on",
    1280,
    720,
  ),
};
