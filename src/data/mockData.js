export const USERS = {
  citizen: { name: "Alex Mercer", role: "citizen", badge: "Eco Guardian", xp: 1250 },
  admin: { name: "Dr. Elena S.", role: "admin", department: "Environmental Protection" }
};

export const INCIDENTS = [
  { id: 1, type: "Air", severity: "High", location: "Sector 7G", status: "Verified", time: "10m ago", description: "Black smoke reported from factory chimney." },
  { id: 2, type: "Water", severity: "Medium", location: "River North", status: "Pending", time: "2h ago", description: "Unusual discoloration in water." },
  { id: 3, type: "Noise", severity: "Low", location: "Downtown", status: "Resolved", time: "5h ago", description: "Construction noise post-curfew." },
  { id: 4, type: "Waste", severity: "Critical", location: "Park East", status: "Verified", time: "1d ago", description: "Illegal dumping of chemical barrels." },
];

export const ZONES = Array.from({ length: 20 }, (_, i) => ({
  id: `z-${i}`,
  riskScore: Math.floor(Math.random() * 100),
  trend: Math.random() > 0.5 ? 'up' : 'down',
  aqi: 40 + Math.floor(Math.random() * 150),
}));

export const ANALYTICS_DATA = [
  { name: 'Mon', reports: 12, resolved: 10 },
  { name: 'Tue', reports: 19, resolved: 15 },
  { name: 'Wed', reports: 8, resolved: 12 },
  { name: 'Thu', reports: 25, resolved: 20 },
  { name: 'Fri', reports: 32, resolved: 28 },
  { name: 'Sat', reports: 15, resolved: 10 },
  { name: 'Sun', reports: 10, resolved: 8 },
];