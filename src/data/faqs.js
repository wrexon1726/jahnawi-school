import { siteConfig } from "@/config/site";
import { formatAddress } from "@/utils/format";

const { name, school, admissions } = siteConfig;

/**
 * The questions parents ask — shown on the home page (HomeFaq) and published as FAQPage
 * structured data, which AI answers draw on. Keep answers true to what the school offers.
 */
export const faqs = [
  {
    question: `What classes and curriculum does ${name} offer?`,
    answer: `${name} teaches children from ${school.classes} following the ${school.curriculum}. Lessons combine strong foundations in languages, mathematics and science with art, music, sport and values education.`,
  },
  {
    question: "How can parents apply for admission?",
    answer: `Fill in the online enrolment form on the Admissions page, or visit the school office. The office then calls you to arrange a short interaction with your child and to verify documents. Admissions are open for the ${admissions.session} session.`,
  },
  {
    question: "Is there a hostel for residential students?",
    answer: `Yes. ${siteConfig.legalName} is a residential school, so students can either live in the supervised hostel or attend as day scholars.`,
  },
  {
    question: "Is the school co-educational?",
    answer: "Yes — boys and girls learn together in every class, from LKG to Grade 8.",
  },
  {
    question: "What co-curricular activities are available?",
    answer:
      "Students take part in drawing, craft, music and dance, sports and yoga, reading circles, science activities, and celebrations such as Independence Day, Republic Day and Diwali.",
  },
  {
    question: `Where is ${name} located?`,
    answer: `The school is in ${formatAddress(siteConfig.address)}. Use the contact page to send an enquiry or find directions.`,
  },
];

/** Shown on the admissions page */
export const admissionFaqs = [
  {
    question: "When do admissions open?",
    answer: `Admissions for the ${admissions.session} session are open now. Seats are limited in each class, so we recommend applying early.`,
  },
  {
    question: "Which classes can my child apply for?",
    answer: `Applications are accepted for ${admissions.classes[0]} to ${admissions.classes.at(-1)}, subject to seat availability and the age guide on this page.`,
  },
  {
    question: "Does applying online confirm a seat?",
    answer:
      "No. The online form registers your interest. A seat is confirmed after the interaction with your child, document verification and payment of the admission fee at the school office.",
  },
  {
    question: "Can my child join in the middle of the session?",
    answer:
      "Mid-session admissions are considered when a seat is available, usually with a transfer certificate from the previous school. Choose the current session on the form and the office will guide you.",
  },
  {
    question: "Are fee concessions available?",
    answer: "Please ask the school office about fees and any concessions when they contact you about your application.",
  },
];
