import SCIENCE_LAB_IMAGE_FILE from "../assets/images/science_lab_students_1793972939369.webp";
import LIBRARY_IMAGE_FILE from "../assets/images/library_study_hall_1793972940401.webp";
import SPORTS_IMAGE_FILE from "../assets/images/school_sports_athletics_1793972940434.webp";
import CULTURAL_IMAGE_FILE from "../assets/images/cultural_dance_celebration_1793972940275.webp";
import {
  Notice,
  EventItem,
  GalleryItem,
  AcademicLevel,
  Facility,
} from "../types/index.ts";

export const HERO_IMAGE =
  "/assets/aistudio/73632707-1698-46a1-bcb2-8057f0cfa4a0_90eec765.png";

// High-fidelity generated imagery
export const SCIENCE_LAB_IMAGE = SCIENCE_LAB_IMAGE_FILE;
export const LIBRARY_IMAGE = LIBRARY_IMAGE_FILE;
export const SPORTS_IMAGE = SPORTS_IMAGE_FILE;
export const CULTURAL_IMAGE = CULTURAL_IMAGE_FILE;

export const SCHOOL_INFO = {
  name: "Sagarmatha Himal Darsan Boarding School",
  nepaliName: "सगरमाथा हिमाल दर्शन बोर्डिङ स्कूल",
  motto: "Discipline, Dedication, Excellence – Building a Brighter Future.",
  establishedYear: "2010 A.D.",
  bikramSambatYear: "2067 B.S.",
  affiliation:
    "Recognized by Ministry of Education, Science & Technology & NEB Nepal",
  schoolCode: "SHD-2055-NEP",
  phone: "+977-01-4821098",
  mobile: "+977-9702695097",
  email: "sagarmathahimaldarshan@gmail.com",
  admissionsEmail: "admissions@sagarmathaschool.edu.np",
  address: "Belgachi-3, Sundar Haraicha, Morang",
  officeHours: "Sunday – Friday: 9:30 AM – 4:30 PM (Saturday, Sunday Closed)",
};

export const QUICK_STATS = [
  {
    label: "Academic Excellence",
    value: "15+ Yrs",
    desc: "Serving since 2010 A.D.",
  },
  {
    label: "SEE Distinction Track",
    value: "100%",
    desc: "Consistent top valley rank",
  },
  { label: "Enrolled Students", value: "450+", desc: "Nursery to Grade 10" },
  {
    label: "Qualified Faculty",
    value: "25+",
    desc: "Trained & passionate educators",
  },
  {
    label: "Student-Teacher Ratio",
    value: "18:1",
    desc: "Personalized student mentorship",
  },
  {
    label: "Co-Curricular Clubs",
    value: "5+",
    desc: "Robotics, Sports, Arts, Dance, Music",
  },
];

export const ACADEMIC_LEVELS: AcademicLevel[] = [
  {
    id: "pre-primary",
    name: "Pre-Primary / Montessori Wing",
    grades: "Playgroup, Nursery, LKG, UKG",
    ageGroup: "Ages 2.5 to 5.5 Years",
    description:
      "A nurturing sensory-rich learning environment utilizing modern Montessori pedagogy, phonics mastery, motor skill enrichment, and joyful social discovery.",
    curriculum: [
      "Montessori sensorial apparatus & practical life activities",
      "Early Jolly Phonics & bilingual literacy (English & Nepali)",
      "Foundational numeracy, pattern recognition & spatial reasoning",
      "Music, rhythmic movement, creative arts & storytelling",
    ],
    keyFeatures: [
      "Child-safe indoor play area with padded soft flooring",
      "Dedicated child psychology-trained female care staff",
      "Nutritious hygienic morning tiffin program",
      "Daily activity reports & parent observation logs",
    ],
  },
  {
    id: "primary",
    name: "Primary Wing",
    grades: "Grade 1 to Grade 5",
    ageGroup: "Ages 6 to 10 Years",
    description:
      "Laying robust conceptual foundations in STEM, languages, civic values, and creative inquiry through interactive activity-based learning modules.",
    curriculum: [
      "Core Mathematics, Integrated Science & Environmental Studies",
      "English Language Arts & Nepali Bhasha fluency",
      "Social Studies, Cultural Heritage & Moral Education",
      "Foundational Computer Science & Algorithmic Thinking",
    ],
    keyFeatures: [
      "Smart audio-visual enabled interactive classrooms",
      "Weekly hands-on elementary science exploration sessions",
      "Reader-of-the-month library reading challenge",
      "Continuous Assessment System (CAS) with zero-stress testing",
    ],
  },
  {
    id: "lower-secondary",
    name: "Lower Secondary Wing",
    grades: "Grade 6 to Grade 8",
    ageGroup: "Ages 11 to 13 Years",
    description:
      "Transitioning from concrete to analytical thinking. Fostering inquiry, experimental verification, digital citizenship, and interdisciplinary collaboration.",
    curriculum: [
      "Advanced Mathematics (Algebra, Geometry, Statistics)",
      "Physics, Chemistry, Biology laboratory foundations",
      "Nepali, English Literature, Social Studies & Geography",
      "Computer Coding (Python basics, HTML/CSS) & ICT Literacy",
      "Optional Mathematics & Occupation, Business & Technology (OBTE)",
    ],
    keyFeatures: [
      "Dedicated lab hours in Physics, Chemistry, and Biology",
      "Inter-house debate, quiz, and scientific poster tournaments",
      "Mandatory leadership participation in school clubs and Scouts",
      "Quarterly student counseling & career aptitude workshops",
    ],
  },
  {
    id: "secondary",
    name: "Secondary (SEE Wing)",
    grades: "Grade 9 & Grade 10",
    ageGroup: "Ages 14 to 16 Years",
    description:
      "Rigorous national Secondary Education Examination (SEE) preparation coupled with deep conceptual mastery, mock test series, and mentorship.",
    curriculum: [
      "Compulsory Subjects: English, Nepali, Compulsory Math, Science, Social Studies",
      "Elective Group I: Optional Mathematics / Economics / Geography",
      "Elective Group II: Computer Science / Accountancy / Health & Physical Ed.",
    ],
    keyFeatures: [
      "Distinction mentoring batches with senior subject specialists",
      "Bi-weekly model examination simulations following NEB patterns",
      "Individualized doubt-clearing clinics & evening study guidance",
      "Laboratory practical examination masterclasses",
    ],
  },
];

export const FACILITIES: Facility[] = [
  {
    id: "science-labs",
    title: "Modern Science & STEM Laboratories",
    description:
      "Fully equipped separate laboratories for Physics, Chemistry, and Biology furnished with precision optical microscopes, chemical fume hoods, electrical apparatus, and demonstration models.",
    iconName: "FlaskConical",
    image: SCIENCE_LAB_IMAGE,
    specs: [
      "Separate Physics, Chem & Bio suites",
      "Safety eye-wash and fire suppressors",
      "Hands-on practical every week",
    ],
  },
  {
    id: "ict-lab",
    title: "Computer & AI Innovation Center",
    description:
      "Air-conditioned modern computer facility with 60+ networked high-speed workstations, dedicated gigabit fiber internet, robotics hardware kits, and coding environments.",
    iconName: "Laptop",
    specs: [
      "High-speed optical fiber backbone",
      "Python, Scratch, and Web Dev tools",
      "Smart projection & interactive whiteboards",
    ],
  },
  {
    id: "library",
    title: "Central Library & Himalayan Resource Hall",
    description:
      "An expansive archive housing over 15,000 academic titles, international encyclopedias, peer-reviewed scientific periodicals, Nepalese history archives, and quiet study alcoves.",
    iconName: "BookOpen",
    image: LIBRARY_IMAGE,
    specs: [
      "15,000+ curated volumes",
      "Digital catalog system",
      "Quiet individual carrels & group discussion bay",
    ],
  },
  {
    id: "sports",
    title: "Sports Arena & Athletic Complex",
    description:
      "Extensive sports facilities including full basketball and volleyball courts, outdoor running track, football turf, badminton arena, table tennis hall, and martial arts dojo.",
    iconName: "Trophy",
    image: SPORTS_IMAGE,
    specs: [
      "Regulation basketball & badminton courts",
      "Full-time NIS certified sports coaches",
      "Annual Inter-House Sports Olympiad",
    ],
  },
  {
    id: "transport",
    title: "Safe Fleet Transportation",
    description:
      "A fleet of 12 well-maintained GPS-tracked school buses covering key sectors and neighborhoods across the valley with certified experienced drivers and attendant escorts.",
    iconName: "Bus",
    specs: [
      "Real-time GPS tracking",
      "First-aid kit & emergency communications on every bus",
      "Pre-defined monitored pickup points",
    ],
  },
  {
    id: "cafeteria",
    title: "Hygienic Dining & Clean Water",
    description:
      "A spotless cafeteria serving fresh, dietitian-approved warm meals and snacks. Commercial RO-UV multi-stage water filtration stations positioned across all corridors.",
    iconName: "Utensils",
    specs: [
      "Strict hygiene certifications",
      "Freshly prepared vegetarian & non-veg options",
      "Central RO-UV purified drinking water points",
    ],
  },
];

export const NOTICES: Notice[] = [
  {
    id: "notice-1",
    title:
      "Admissions Open for Academic Session 2026/2027 (Nursery to Grade 9)",
    date: "April 28, 2026",
    category: "Admission",
    isUrgent: true,
    circularNo: "SHD/ADM/2083-04",
    summary:
      "Online and on-campus application forms are now open for Nursery through Grade 9, and Grade 11 (+2 Science & Management). Entrance evaluation dates announced.",
    content: `Dear Parents and Guardians,\n\nWe are pleased to announce that registrations for the upcoming academic session 2026/2027 (2083 B.S.) are officially open.\n\nKey Dates:\n- Application Window: April 28 – May 20, 2026\n- First Entrance Assessment: Saturday, May 10, 2026 (11:00 AM)\n- Second Entrance Assessment: Saturday, May 17, 2026 (11:00 AM)\n\nRequired Documents:\n1. Completed online application or physical form.\n2. Photocopy of Birth Certificate (Government of Nepal).\n3. Grade Sheet/Report Card from the preceding school (Grade 1 upwards).\n4. Two recent passport-size photographs of the student.\n\nScholarships are available for meritorious candidates scoring 3.6+ GPA in previous board evaluations and talented sports individuals.`,
  },
  {
    id: "notice-2",
    title: "Schedule for Third Terminal Examination & Parent-Teacher Meeting",
    date: "April 22, 2026",
    category: "Examination",
    isUrgent: false,
    circularNo: "SHD/EXAM/2083-11",
    summary:
      "The comprehensive timetable for the Third Terminal Examinations for Grades 1 to 10 has been published. Parents are requested to review examination guidelines.",
    content: `Attention Students and Guardians,\n\nThe Third Terminal Examination for the academic year 2083 will commence from Jestha 15, 2083 (May 29, 2026). All students must ensure their admit cards are stamped from the accounts department by Jestha 10.\n\nExam Timing: 09:30 AM to 12:30 PM\nSchool buses will run 30 minutes after completion of exams.\n\nThe Parent-Teacher Conference (PTM) for progress review will be conducted on Saturday, Ashadh 06, 2083.`,
  },
  {
    id: "notice-3",
    title: "Annual Inter-House Science & Robotics Exhibition 2026",
    date: "April 15, 2026",
    category: "Academic",
    isUrgent: false,
    circularNo: "SHD/ECA/2083-02",
    summary:
      "Students from Grades 4 through 12 are invited to submit their innovative project abstracts to their respective science house captains by May 5.",
    content: `The Annual Science & Innovation Gala will take place on Friday and Saturday, May 22-23, 2026, in the main school courtyard and indoor auditorium.\n\nThemes for this year:\n- Sustainable Himalayan Clean Energy Solutions\n- Automated Robotics & Smart Agriculture\n- Water Conservation & Eco-Friendly Waste Recycling\n\nExternal judges from the Nepal Academy of Science and Technology (NAST) will evaluate exhibits. Parents and community members are warmly invited.`,
  },
  {
    id: "notice-4",
    title: "Public Holiday Announcement: Buddha Jayanti Observance",
    date: "April 10, 2026",
    category: "Holiday",
    isUrgent: false,
    circularNo: "SHD/ADMIN/2083-07",
    summary:
      "The school administrative offices and classes will remain closed on the auspicious occasion of Buddha Jayanti. Regular schedule resumes following day.",
    content: `All teachers, staff, students, and parents are hereby notified that the school will observe a public holiday on the auspicious occasion of Buddha Jayanti (Baisakh 28, 2083).\n\nRegular academic classes and bus routes will resume on the next working day promptly at 8:45 AM. We wish everyone peace and enlightened mindfulness on this sacred occasion.`,
  },
];

export const EVENTS: EventItem[] = [
  {
    id: "event-1",
    title: "Annual Grand Sports Meet & Athletic Championship",
    date: "May 12 – May 14, 2026",
    time: "9:00 AM – 4:00 PM Daily",
    location: "Main School Ground & Athletic Track",
    category: "Sports",
    description:
      "A three-day festival of endurance, sportsmanship, and teamwork featuring track and field sprints, inter-house relays, football, basketball championships, and martial arts showcases.",
    image: SPORTS_IMAGE,
    highlights: [
      "Inter-House Relay Sprints",
      "High Jump & Shot Put Finals",
      "March Past by Junior Red Cross & Scouts",
      "Trophy Ceremony with Chief Guests",
    ],
  },
  {
    id: "event-2",
    title: "Himalayan Cultural Harmony Day & Parents’ Gala",
    date: "June 05, 2026",
    time: "10:00 AM – 3:30 PM",
    location: "Open School Courtyard & Auditorium",
    category: "Cultural",
    description:
      "Celebrating the vibrant cultural mosaic of Nepal with folk dances from Himalayan, Hilly, and Terai traditions, choral music, theatrical drama, and student artistic exhibits.",
    image: CULTURAL_IMAGE,
    highlights: [
      "Traditional Tharu, Tamang & Newari Folk Dances",
      "School Choir Orchestral Performance",
      "Senior Student Art & Sculpture Showcase",
      "Principal’s Annual Honor Roll Citation",
    ],
  },
  {
    id: "event-3",
    title: "Inter-School Youth Model United Nations & Debate",
    date: "June 20, 2026",
    time: "8:30 AM – 5:00 PM",
    location: "Conference & Seminar Hall",
    category: "Competition",
    description:
      "Delegates from 18 valley schools gather at Sagarmatha Himal Darsan to debate geopolitical resilience, climate adaptation in the Hindu Kush Himalaya, and global education equity.",
    highlights: [
      "18 Participating Schools",
      "UN Simulated Committees",
      "Distinguished Guest Keynotes",
      "Best Delegate Awards & Commendations",
    ],
  },
  {
    id: "event-4",
    title: "STEM Discovery & Robotics Hackathon",
    date: "July 11, 2026",
    time: "9:30 AM – 4:30 PM",
    location: "Computer Innovation Center & Science Labs",
    category: "Academic",
    description:
      "A 6-hour intensive challenge where student teams construct autonomous line-following rovers, write IoT environmental monitoring scripts, and present solutions.",
    image: SCIENCE_LAB_IMAGE,
    highlights: [
      "Microcontroller Programming",
      "Arduino & Raspberry Pi Kits",
      "Live Obstacle Course Testing",
      "Mentorship by University Researchers",
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Iconic Courtyard & Main Academic Wings",
    category: "Campus",
    image: HERO_IMAGE,
    caption:
      "Panoramic view of Sagarmatha Himal Darsan Boarding School courtyard flanked by covered columned walkways under clear Himalayan skies.",
    date: "2026",
  },
  {
    id: "gal-2",
    title: "Senior Chemistry & Biology Practical Session",
    category: "Science & Labs",
    image: SCIENCE_LAB_IMAGE,
    caption:
      "Students conducting experimental titrations and microscopic cell analysis in our modern, well-ventilated science laboratory.",
    date: "April 2026",
  },
  {
    id: "gal-3",
    title: "Central Library & Reading Hall",
    category: "Classrooms",
    image: LIBRARY_IMAGE,
    caption:
      "Sunlit library reading room providing calm sanctuary, reference encyclopedias, and literature for passionate student scholars.",
    date: "March 2026",
  },
  {
    id: "gal-4",
    title: "Annual Sports Day 100m Relay Sprint Finals",
    category: "Sports",
    image: SPORTS_IMAGE,
    caption:
      "Intense inter-house athletic competition as runners sprint toward the finish line with roaring cheers from house supporters.",
    date: "February 2026",
  },
  {
    id: "gal-5",
    title: "Himalayan Cultural Dance at Annual Function",
    category: "Cultural",
    image: CULTURAL_IMAGE,
    caption:
      "Students performing traditional folk dance in authentic regional costumes during the grand Parents’ Day celebration on stage.",
    date: "January 2026",
  },
];

export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Online or Campus Inquiry",
    description:
      "Submit an online application through this portal or visit our Admissions Desk on campus to collect the comprehensive prospectus.",
  },
  {
    step: "02",
    title: "Entrance Assessment",
    description:
      "A friendly diagnostic evaluation in English, Mathematics, and Science designed to assess foundational readiness and grade placement.",
  },
  {
    step: "03",
    title: "Interactive Parent-Student Session",
    description:
      "A conversational dialogue between the Principal, academic coordinators, and guardians to discuss child strengths and school values.",
  },
  {
    step: "04",
    title: "Enrollment & Welcome Kit",
    description:
      "Confirmation of admission, fee settlement, uniform measurement, textbook issuance, and orientation date assignment.",
  },
];

export const LEADERSHIP_TEAM = [
  {
    name: "Mr. Dipak Dhungana",
    role: "Founder Chairman & Chief Patron",
    qualification: "Ph.D. in Educational Leadership",
    message:
      "For nearly three decades, our vision has been unwavering: to nurture disciplined minds that can scale the highest summits of global achievement while staying anchored in honesty, humility, and Nepalese heritage.",
  },
  {
    name: "Mr. Bidur Dhungana ",
    role: "Managing Director",
    qualification: "M.Ed. (Curriculum & Instruction), B.Sc.",
    message:
      "Every child who steps into our courtyard brings unique potential. Our duty is not to fill a vessel, but to ignite a lifelong fire of intellectual curiosity, empathy, and moral courage.",
  },
  {
    name: "Mr. Bijay Gautam",
    role: "Academic Director",
    qualification: "M.Sc. in Physics, M.A. English",
    message:
      "Our academic architecture blends national curriculum rigor with real-world experiential STEM learning and personalized student mentoring.",
  },
];
