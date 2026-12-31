// "icon" must be one of: github, linkedin, facebook, email
import { profile } from './profile';

export const socialLinks = [
  { label: 'GitHub', icon: 'github', url: 'https://github.com/Silver-wolf33' },
  { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/sarwar-hossen-b93922403' },
  { label: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/hossen.sarwar7/' },
  // Add your address and remove the slashes to show Instagram:
  // { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/YOUR_NAME/' },
  { label: 'Email', icon: 'email', url: `mailto:${profile.email}` },
];
