export type PageSection = 
  | 'home' 
  | 'placements' 
  | 'projects' 
  | 'alumni' 
  | 'achievements' 
  | 'academics' 
  | 'gallery' 
  | 'contact';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'AI & ML' | 'Systems & Cloud' | 'IoT & Robotics' | 'Regional Impact' | 'Web3 & Security';
  abstract: string;
  description: string;
  year: string;
  team: string[];
  supervisor?: string;
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  image: string;
  metrics?: { label: string; value: string }[];
  featured?: boolean;
  award?: string;
}

export interface AlumniItem {
  id: string;
  name: string;
  batch: string;
  program: 'B.Tech CSE' | 'M.Tech CSE' | 'Ph.D' | 'M.Tech CSE & Ph.D';
  currentRole: string;
  company: string;
  category: 'Big Tech & Enterprises' | 'Fast Growing Startups' | 'Research & Academia' | 'Founders & Leaders';
  location: string;
  photo: string;
  linkedinUrl?: string;
  githubUrl?: string;
  quote?: string;
  achievements?: string[];
  pastCompanies?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category: 'Hackathons & Contests' | 'Research & Publications' | 'Patents & IP' | 'Department Milestones' | 'Faculty Honors';
  year: string;
  awardedBy: string;
  description: string;
  badgeText: string;
  teamOrAuthor?: string;
  highlightStat?: string;
  link?: string;
  image?: string;
}

export interface FacultyItem {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  experienceYears: number;
  researchInterests: string[];
  email: string;
  photo: string;
  publicationsCount: number;
  patentsCount: number;
  googleScholarUrl?: string;
  bio: string;
}

export interface ResearchLab {
  id: string;
  name: string;
  code: string;
  leadFaculty: string;
  focusAreas: string[];
  equipment: string[];
  activeProjectsCount: number;
  image: string;
  description: string;
}

export interface PlacementStatistic {
  year: string;
  highestPackageLPA: number;
  averagePackageLPA: number;
  medianPackageLPA: number;
  placementRatePercentage: number;
  totalOffers: number;
  participatingCompanies: number;
}

export interface RecruiterPartner {
  name: string;
  logo: string;
  tier: 'Dream / Super-Dream' | 'Core Engineering' | 'Global IT' | 'Research & PSUs';
  category: string;
  rolesHired: string[];
  hiringSince: string;
}

export interface RecruiterTestimonial {
  id: string;
  recruiterName: string;
  designation: string;
  company: string;
  companyTier: 'Tier-1 Product' | 'Global IT & Consulting' | 'Enterprise Tech' | 'R&D / PSU';
  companyLogo?: string;
  avatar: string;
  batchHired: string;
  rolesHired: string[];
  feedback: string;
  keyStrength: string;
  rating: number;
  location: string;
  verifiedPartner: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus & Infrastructure' | 'Hackathons & Events' | 'Labs & Innovation' | 'Convocation & Milestones' | 'Student Life';
  image: string;
  caption: string;
  date: string;
  featured?: boolean;
}

export interface RecruiterDriveInquiry {
  companyName: string;
  hrName: string;
  hrEmail: string;
  hrPhone: string;
  jobRoles: string;
  expectedCtcRange: string;
  preferredMode: 'Virtual' | 'On-Campus (Aizawl)' | 'Hybrid';
  targetBatch: string[];
  additionalNotes?: string;
}

export interface DepartmentBuzzPost {
  id: string;
  platform: 'linkedin' | 'x' | 'instagram' | 'youtube';
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  authorRole: string;
  verified: boolean;
  timeAgo: string;
  date: string;
  content: string;
  hashtags: string[];
  image?: string;
  badge?: string;
  stats: {
    likes: number;
    comments: number;
    shares: number;
  };
  linkUrl?: string;
  targetSection?: PageSection;
}
