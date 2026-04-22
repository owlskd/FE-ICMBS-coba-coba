export type HeroSlide = {
  id: number;
  position: number;
  kicker: string | null;
  title: string;
  subtitle: string | null;
  tagline: string | null;
  media_type: "image" | "video";
  video_url: string | null;
  button_label: string | null;
  button_url: string | null;
  image: string | null;
  is_active: boolean;
};

export type SchoolProfile = {
  id: number;
  school_name: string;
  history: string | null;
  vision: string;
  mission: string;
  address: string;
  phone: string;
  email: string;
  logo: string | null;
  campus_image: string | null;
  principal_name: string | null;
  principal_position: string | null;
  principal_photo: string | null;
  principal_excerpt: string | null;
  principal_greeting: string | null;
  social_media: Record<string, string>;
  hero_images: string[];
};

export type NewsItem = {
  id: number;
  title: string;
  slug: string;
  content: string;
  thumbnail: string | null;
  category: string;
  published_at: string | null;
};

export type Achievement = {
  id: number;
  title: string;
  field: string;
  level: string;
  student_name: string;
  year: string;
  image: string | null;
};

export type Facility = {
  id: number;
  name: string;
  tagline: string | null;
  description: string;
  image: string | null;
};

export type Alumni = {
  id: number;
  name: string;
  graduation_year: number;
  major: string;
  current_job: string | null;
  company: string | null;
  achievement: string | null;
  higher_education: string | null;
  photo: string | null;
  testimonial: string | null;
};

export type AlumniCategoryStat = {
  key: string;
  label: string;
  label_id: string;
  label_en: string | null;
  count: number;
  color: string;
};

export type MklProgram = {
  id: number;
  name: string;
  description: string;
  schedule: string;
  coach: string;
  photo: string | null;
};

export type Agenda = {
  id: number;
  title: string;
  start_date: string;
  end_date: string | null;
  location: string;
  status: string;
  summary: string | null;
};

export type Gallery = {
  id: number;
  title: string;
  description: string | null;
  images: string[];
  category: string;
  date: string | null;
};

export type Announcement = {
  id: number;
  title: string;
  content: string;
  priority: string;
  published_at: string | null;
  expired_at: string | null;
};

export type StudentOrganization = {
  id: number;
  name: string;
  period: string;
  leader_name: string;
  vice_leader_name: string | null;
  description: string;
  image: string | null;
};

export type LeadershipTraining = {
  id: number;
  title: string;
  start_date: string;
  end_date: string | null;
  location: string;
  participants_count: number;
  description: string;
  image: string | null;
};

export type SchoolVideo = {
  id: number;
  title: string;
  description: string | null;
  video_url: string;
  thumbnail: string | null;
};

export type NavigationItem = {
  label: string;
  href?: string;
  cta?: boolean;
  children?: NavigationItem[];
};
