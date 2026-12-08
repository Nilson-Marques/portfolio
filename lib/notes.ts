type LearningNote = {
  slug: string;
  topic: "Security operations" | "Cloud security" | "Network analysis";
  title: string;
  summary: string;
  sections: { title: string; text: string }[];
};

export const notes: LearningNote[] = [
  {
    slug: "first-pass-alert-triage",
    topic: "Security operations",
    title: "What to capture in a first-pass alert review",
    summary: "A short checklist for turning an alert into a clear, repeatable investigation record.",
    sections: [
      { title: "Record the context", text: "Start with the alert time and time zone, the affected host, the detection rule, and the original event. Keep the evidence separate from your interpretation so someone else can reproduce the review." },
      { title: "Check what came before and after", text: "Look at nearby events from the same host or account. Record what you can confirm, what you still need, and the next step you would take if another analyst picked up the case." },
    ],
  },
  {
    slug: "least-privilege-access-review",
    topic: "Cloud security",
    title: "Three questions for a least-privilege review",
    summary: "A way to turn a broad request for cloud access into a specific set of permissions.",
    sections: [
      { title: "Define the task", text: "Ask who needs access, what action they need to perform, and which resources are in scope. Reading resource details and changing resource configuration are separate needs." },
      { title: "Verify the boundary", text: "In a lab, check that the intended task succeeds and unrelated actions are denied. Record the results and revisit the grant when the task ends or the role changes." },
    ],
  },
  {
    slug: "reading-a-packet-capture",
    topic: "Network analysis",
    title: "Reading a packet capture with context",
    summary: "A practical order for making sense of DNS, connection setup, and encrypted traffic.",
    sections: [
      { title: "Build a short timeline", text: "Identify the relevant endpoints and time window. Compare DNS activity with the connection that follows so your observations have a clear sequence." },
      { title: "Separate metadata from content", text: "An encrypted connection can still reveal timing and endpoints. Capture the metadata you can observe and write down which questions would require endpoint or application logs." },
    ],
  },
];
