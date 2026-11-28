// Content in the visitor's language: French text from ./fr, with English as the fallback.
import type { Lang } from '../i18n/ui';
import { profile } from './profile';
import { apps } from './apps';
import { experience } from './experience';
import { featured } from './school';
import { education, languages } from './education';
import { skills } from './skills';
import { appsFr, educationFr, experienceFr, featuredFr, languagesFr, profileFr, skillsFr } from './fr/content';

export function getProfile(lang: Lang) {
  if (lang === 'en') return profile;
  return { ...profile, ...profileFr, availability: { ...profile.availability, ...profileFr.availability } };
}

export function getApps(lang: Lang) {
  return lang === 'en' ? apps : apps.map((app) => ({ ...app, ...appsFr[app.slug] }));
}

export function getExperience(lang: Lang) {
  return lang === 'en' ? experience : experience.map((job, i) => ({ ...job, ...experienceFr[i] }));
}

export function getFeatured(lang: Lang) {
  return lang === 'en' ? featured : featured.map((project) => ({ ...project, ...featuredFr[project.name] }));
}

export function getEducation(lang: Lang) {
  return lang === 'en' ? education : education.map((item, i) => ({ ...item, ...educationFr[i] }));
}

export function getLanguages(lang: Lang) {
  return lang === 'en' ? languages : languages.map((language, i) => ({ ...language, ...languagesFr[i] }));
}

export function getSkills(lang: Lang) {
  if (lang === 'en') return skills;
  return skills.map((group) => ({
    title: skillsFr.titles[group.title] ?? group.title,
    items: group.items.map((item) => skillsFr.items[item] ?? item),
  }));
}
