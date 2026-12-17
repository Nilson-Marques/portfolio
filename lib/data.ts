import wazuhDashboard from "@/public/wazuh-endpoint-telemetry.png";
import type { Skill, Project, Certification, Education, Experience } from "./types";

export const skills: Skill[] = [
  { name: "Security Operations", category: "security", detail: "Alert triage, log review and detection fundamentals" },
  { name: "Incident Response", category: "security", detail: "Preparation, investigation, containment and lessons learned" },
  { name: "Digital Forensics", category: "security", detail: "Practical coursework using Autopsy and Wireshark" },
  { name: "Cloud IAM", category: "security", detail: "Learning least privilege, roles and access review in AWS" },
  { name: "Network Analysis", category: "tools", detail: "Wireshark, packet inspection and protocol basics" },
  { name: "SIEM", category: "tools", detail: "Wazuh lab with Linux server and Windows endpoint" },
  { name: "Linux", category: "tools", detail: "Command line, system administration and lab work" },
  { name: "Python", category: "tools", detail: "Small security automation and log analysis exercises" },
  { name: "CompTIA Security+", category: "frameworks", detail: "SY0-701 exam preparation in progress" },
  { name: "GDPR", category: "frameworks", detail: "Studying privacy, data protection and organisational duties" },
  { name: "DORA", category: "frameworks", detail: "Studying digital operational resilience requirements" },
  { name: "NIS2 & ISO 27001", category: "frameworks", detail: "Building familiarity with security governance and controls" },
  { name: "Networking", category: "foundation", detail: "Cisco networking coursework and practical fundamentals" },
  { name: "Secure Development", category: "foundation", detail: "Front-end engineering background with security-aware practices" },
];

export const projects: Project[] = [
  {
    title: "Wazuh SOC Lab: Custom Mshta Detection",
    github: "https://github.com/Nilson-Marques/wazuh-soc-lab#verified-alert",
    description:
      "Sysmon recorded my mshta.exe test on Windows 11, but Wazuh’s default rules raised no alert. I wrote rule 100100, repeated the test and verified a level 12 alert mapped to MITRE ATT&CK T1218.005.",
    tags: ["Wazuh", "Sysmon", "Windows 11", "MITRE ATT&CK"],
    status: "completed",
    highlight: true,
    domain: "Detection engineering",
  },
   {
  title: "Malta Hub",
  description:
    "A complete guide for foreigners living and working in Malta, covering jobs, relocation, cost of living, transport, essential services, useful apps, and Mediterranean lifestyle.",
  tags: ["Next.js", "React", "Supabase", "Netlify", "Travel & Expat"],
  status: "live",
  github: "https://github.com/Nilson-Marques",
  demo: "https://maltahubinfo.netlify.app/#apps",
  highlight: true,
  domain: "Web Development & Community Resources",
  },
  {
    title: "Wazuh SOC Home Lab",
    github: "https://github.com/Nilson-Marques/wazuh-soc-lab",
    screenshot: {
      image: wazuhDashboard,
      alt: "Wazuh endpoint dashboard showing event counts, MITRE ATT&CK tactics, and compliance categories",
    },
    description:
      "In my first hands-on SOC lab, I configured an Ubuntu VM in Google Cloud, enrolled a Windows endpoint, and verified that Wazuh received telemetry. The dashboard showed event counts, MITRE ATT&CK tactic mappings, and compliance breakdowns.",
    tags: ["Wazuh", "SIEM", "Windows", "Google Cloud", "Detection"],
    status: "ongoing",
    highlight: true,
    domain: "Security operations",
  },
  {
    title: "Wazuh SOC Lab: Custom Mshta Detection",
    github: "https://github.com/Nilson-Marques/wazuh-soc-lab#verified-alert",
    description:
      "I collected Sysmon process-creation events from a Windows 11 endpoint in Wazuh on Google Cloud. When the default rules did not alert on a benign test, I wrote and validated a custom rule that generated a level 12 alert for script execution via mshta.exe (MITRE ATT&CK T1218.005).",
    tags: ["Wazuh", "SIEM", "Sysmon", "Google Cloud", "MITRE ATT&CK"],
    status: "completed",
    highlight: true,
    domain: "Security operations",
  },
  {
    title: "Network Traffic & Digital Forensics",
    description:
      "Analysed packet captures with Wireshark during practical forensics coursework, reviewing HTTP objects, DNS activity, TLS server names and suspicious indicators.",
    tags: ["Wireshark", "PCAP", "DNS", "TLS", "Forensics"],
    status: "completed",
    domain: "Network analysis",
  },
  {
    title: "AWS IAM Least-Privilege Lab",
    description:
      "Practising how to give a teammate read-only access to the details of a lab EC2 instance, using identity-based permissions and the principle of least privilege.",
    tags: ["AWS", "IAM", "EC2", "Least privilege"],
    status: "ongoing",
    domain: "Cloud security",
  },
  {
    title: "Security Learning Log",
    description:
      "A growing record of short hands-on exercises linked to Security+ topics: access control, networking, Linux, threat detection and incident response.",
    tags: ["Security+ SY0-701", "Labs", "Python", "Incident response"],
    status: "ongoing",
    domain: "Continuous learning",
  },

];

export const certifications: Certification[] = [
  {
    title: "CompTIA Security+ (SY0-701)",
    issuer: "CompTIA",
    year: "In progress",
    topics: ["Threats", "Security operations", "IAM", "Risk management"],
    status: "in-progress",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "2022",
    topics: ["CIA Triad", "Malware", "Phishing", "DDoS"],
    status: "completed",
  },
  {
    title: "Cybersecurity Essentials",
    issuer: "Cisco Networking Academy",
    year: "2022",
    topics: ["Encryption", "Access control", "Incident response"],
    status: "completed",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2022",
    topics: ["IP addressing", "Subnetting", "Routing and switching"],
    status: "completed",
  },
  {
    title: "Network Security",
    issuer: "Cisco Networking Academy",
    year: "2022",
    topics: ["Firewalls", "VPNs", "IDS", "Device security"],
    status: "completed",
  },
];

export const education: Education[] = [
  {
    degree: "MSc Information Technology Management and Cybersecurity",
    institution: "GBS Higher Education",
    location: "Malta",
    year: "2026–2027",
    status: "in-progress",
  },
  {
    degree: "Postgraduate Certificate in Cyber Forensics and Investigation",
    institution: "Fabad / Daryus",
    location: "Brazil",
    year: "2022",
    status: "completed",
  },
  {
    degree: "Postgraduate Specialisation in IT Management",
    institution: "Instituto Vale do Cricaré",
    location: "Brazil",
    year: "2017",
    status: "completed",
  },
  {
    degree: "Systems Analysis and Development",
    institution: "Instituto Vale do Cricaré",
    location: "Brazil",
    year: "2017",
    status: "completed",
  },
];

export const experience: Experience[] = [
  {
    role: "Corporal Firefighter",
    company: "Espírito Santo State Fire Department, Brazil",
    period: "2013–present",
    points: [
      "More than a decade of public-safety service in a high-trust, procedure-driven environment.",
      "Respond to time-critical incidents, assess risk, communicate clearly and coordinate with a team under pressure.",
      "Bring operational discipline and incident-management experience to a developing cybersecurity career.",
    ],
  },
  {
    role: "Emergency Medical Responder",
    company: "Red Cross Malta",
    period: "2026–present",
    points: [
      "Support first-response operations and communicate with people during urgent situations.",
      "Apply calm decision-making, clear handovers and established response procedures.",
    ],
  },
  {
    role: "IT Intern",
    company: "Espírito Santo State Fire Department, IT Division",
    period: "2015–2016",
    hours: "300 hours",
    points: [
      "Supported hardware, software and network troubleshooting for public-sector IT operations.",
      "Worked with technical and non-technical teams in a mission-critical environment.",
    ],
  },
];

export const contact = {
  email: "nilsonmarquesdonascimento@gmail.com",
  github: "https://github.com/Nilson-Marques",
  location: "Malta",
};
