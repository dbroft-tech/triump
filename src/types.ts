export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  date: string;
  series: string;
  thumbnail: string;
  videoUrl?: string;
  audioUrl?: string;
  description: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}
