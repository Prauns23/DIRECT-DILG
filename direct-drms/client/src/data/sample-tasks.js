// SAMPLE DATA for UI development. Replace with API data later.
const minutesAgo = (m) => new Date(Date.now() - m * 60_000).toISOString();
const daysFromNow = (d) =>
  new Date(Date.now() + d * 86_400_000).toISOString().slice(0, 10);

export const sampleUsers = {
  "u-admin": { id: "u-admin", name: "Sample Admin" },
  "u-encoder": { id: "u-encoder", name: "Sample Encoder" },
  "u-jca": { id: "u-jca", name: "John Chris Agustin" },
  "u-amas": { id: "u-amas", name: "Alyssa Mae Salmanca" },
};

export const sampleTasks = [
  {
    id: "t1",
    title:
      "Submission of the 4th Quarter Validation and Assessment for Barangay Road Clearing Operations",
    description:
      "Collect the validation reports from all LGUs and upload the consolidated file to the shared drive.",
    dueDate: daysFromNow(3),
    assignees: ["u-jca", "u-amas"],
    attachments: 2,
    lastActivityAt: minutesAgo(25),
    lastActivityBy: "u-jca",
    lastOpened: { "u-admin": minutesAgo(10) },
  },
  {
    id: "t2",
    title: "December BIDA Accomplishment Report",
    description:
      "Encode the monthly accomplishment report in the online system.",
    dueDate: daysFromNow(5),
    assignees: ["u-admin"],
    attachments: 1,
    lastActivityAt: minutesAgo(95),
    lastActivityBy: "u-admin",
    lastOpened: { "u-admin": minutesAgo(95) },
  },
  {
    id: "t3",
    title: "Monthly Monitoring of DILG MC 2021-054",
    description: "Update the shared monitoring sheet for every LGU.",
    dueDate: daysFromNow(9),
    assignees: ["u-encoder", "u-jca"],
    attachments: 2,
    lastActivityAt: minutesAgo(180),
    lastActivityBy: "u-encoder",
    lastOpened: {},
  },
  {
    id: "t4",
    title:
      "Sworn Certification on the Absence of POGOs, IGLs, and Other Forms of Online Scam",
    description:
      "Collect the sworn certifications and upload them to the drive.",
    dueDate: daysFromNow(12),
    assignees: ["u-amas"],
    attachments: 3,
    lastActivityAt: minutesAgo(300),
    lastActivityBy: "u-amas",
    lastOpened: { "u-admin": minutesAgo(1600) },
  },
  {
    id: "t5",
    title: "Monitoring of Barangay Full Disclosure Policy (BFDP)",
    description:
      "Update the Google Sheet monitoring form for the 4th quarter posting period.",
    dueDate: daysFromNow(14),
    assignees: ["u-admin", "u-amas", "u-jca", "u-encoder"],
    attachments: 1,
    lastActivityAt: minutesAgo(11500),
    lastActivityBy: "u-admin",
    lastOpened: {},
  },
  {
    id: "t6",
    title: "Weekly Report on TELPOMS",
    description: "",
    dueDate: daysFromNow(2),
    assignees: ["u-encoder"],
    attachments: 0,
    lastActivityAt: minutesAgo(2900),
    lastActivityBy: "u-encoder",
    lastOpened: {},
  },
  {
    id: "t7",
    title:
      "Annual Conduct of Continuous Accreditation of Barangay-based CSO/NGOs",
    description: "Upload the accreditation results for each barangay.",
    dueDate: daysFromNow(20),
    assignees: [],
    attachments: 0,
    lastActivityAt: minutesAgo(5800),
    lastActivityBy: "u-jca",
    lastOpened: {},
  },
  {
    id: "t8",
    title: "Untitled Task",
    description: "",
    dueDate: daysFromNow(25),
    assignees: [],
    attachments: 0,
    lastActivityAt: minutesAgo(7200),
    lastActivityBy: "u-admin",
    lastOpened: {},
  },
];

// One list of events feeds both "Recent Activity" and "Contributions"
export const sampleActivity = [
  {
    id: "a1",
    taskId: "t1",
    userId: "u-jca",
    at: minutesAgo(25),
    action: "edited",
  },
  {
    id: "a2",
    taskId: "t2",
    userId: "u-admin",
    at: minutesAgo(95),
    action: "edited",
  },
  {
    id: "a3",
    taskId: "t1",
    userId: "u-jca",
    at: minutesAgo(140),
    action: "attached",
  },
  {
    id: "a4",
    taskId: "t3",
    userId: "u-encoder",
    at: minutesAgo(180),
    action: "edited",
  },
  {
    id: "a5",
    taskId: "t4",
    userId: "u-amas",
    at: minutesAgo(300),
    action: "attached",
  },
  {
    id: "a6",
    taskId: "t2",
    userId: "u-admin",
    at: minutesAgo(1500),
    action: "edited",
  },
  {
    id: "a7",
    taskId: "t6",
    userId: "u-encoder",
    at: minutesAgo(2900),
    action: "created",
  },
  {
    id: "a8",
    taskId: "t2",
    userId: "u-admin",
    at: minutesAgo(4400),
    action: "created",
  },
  {
    id: "a9",
    taskId: "t7",
    userId: "u-jca",
    at: minutesAgo(5800),
    action: "created",
  },
  {
    id: "a10",
    taskId: "t8",
    userId: "u-admin",
    at: minutesAgo(7200),
    action: "created",
  },
  {
    id: "a11",
    taskId: "t5",
    userId: "u-admin",
    at: minutesAgo(11500),
    action: "edited",
  },
];
