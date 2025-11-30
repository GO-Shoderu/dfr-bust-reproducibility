export const alertData = {
  userId: "ACM2278",
  department: "Sales – Cloud Services",
  detectionDate: "2024-11-27 14:32:18 UTC",
  modelUsed: "Isolation Forest v3.2",
  anomalyScore: 87,
  threshold: 75,
};

export const timelineEvents = [
  {
    id: 1,
    type: "Login",
    time: "02:47:12",
    color: "blue",
    details: "User authenticated from WS-5832",
  },
  {
    id: 2,
    type: "File Access",
    time: "02:51:33",
    color: "yellow",
    details: "Accessed /projects/classified/",
  },
  {
    id: 3,
    type: "USB Insert",
    time: "02:55:08",
    color: "red",
    details: "SanDisk Ultra 64GB mounted",
  },
  {
    id: 4,
    type: "External Upload",
    time: "03:12:44",
    color: "red",
    details: "POST to transfer-now.io (142MB)",
  },
  {
    id: 5,
    type: "Logout",
    time: "03:18:29",
    color: "blue",
    details: "Session terminated",
  },
];

export const forensicInsights = [
  {
    severity: "red",
    title: "After-hours login",
    description:
      "User authenticated at 02:47 AM from workstation WS-5832, outside normal business hours (9 AM - 6 PM).",
  },
  {
    severity: "red",
    title: "Removable drive mounted",
    description:
      "USB device (SanDisk Ultra 64GB) connected 8 minutes after login. Device ID: USB\\VID_0781&PID_5581.",
  },
  {
    severity: "yellow",
    title: "Accessed unusual files",
    description:
      "Read access to 47 files in /projects/classified/ directory. First-time access to this path for user.",
  },
  {
    severity: "red",
    title: "Outbound connection to external site",
    description:
      "HTTPS POST request to file-sharing service (transfer-now.io) containing 142MB archive. IP: 185.199.108.153.",
  },
];

export const evidenceArtefacts = [
  {
    name: "auth_log.json",
    size: "24 KB",
    type: "Authentication Logs",
  },
  {
    name: "usb_events.csv",
    size: "8 KB",
    type: "USB Activity",
  },
  {
    name: "file_access.csv",
    size: "156 KB",
    type: "File System Audit",
  },
  {
    name: "exfiltration.json",
    size: "12 KB",
    type: "Network Traffic",
  },
];