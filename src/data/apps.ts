import type { ImageMetadata } from 'astro';

import vaultoIcon from '../assets/apps/vaulto/icon.webp';
import vaultoFiles from '../assets/apps/vaulto/files.webp';
import vaultoVault from '../assets/apps/vaulto/vault.webp';
import vaultoSearch from '../assets/apps/vaulto/search.webp';
import vaultoAnalyzer from '../assets/apps/vaulto/analyzer.webp';
import vaultoPdf from '../assets/apps/vaulto/pdf-viewer.webp';
import vaultoCategories from '../assets/apps/vaulto/categories.webp';
import vaultoSetup from '../assets/apps/vaulto/vault-setup.webp';

import scanshiftIcon from '../assets/apps/scanshift/icon.webp';
import scanshiftHome from '../assets/apps/scanshift/home.webp';
import scanshiftTools from '../assets/apps/scanshift/tools.webp';
import scanshiftPdfTools from '../assets/apps/scanshift/pdf-tools.webp';
import scanshiftSettings from '../assets/apps/scanshift/settings.webp';

import fishIcon from '../assets/apps/floaty-fish/icon.webp';
import fishGameplay from '../assets/apps/floaty-fish/gameplay.webp';
import fishUpgrades from '../assets/apps/floaty-fish/upgrades.webp';
import fishPause from '../assets/apps/floaty-fish/pause.webp';

export interface Screenshot {
  src: ImageMetadata;
  alt: string;
}

export interface App {
  slug: string;
  name: string;
  kicker: string;
  category: string;
  tagline: string;
  summary: string;
  playUrl: string;
  accent: string;
  icon: ImageMetadata;
  /** The first three screenshots are the ones shown on the page; all of them open in the gallery. */
  screenshots: Screenshot[];
  orientation: 'portrait' | 'landscape';
  facts: { value: string; label: string }[];
  features: string[];
  engineering: string[];
  stack: string[];
}

export const apps: App[] = [
  {
    slug: 'vaulto',
    name: 'Vaulto File Manager',
    kicker: 'File manager & encrypted vault',
    category: 'Tools',
    tagline: 'A fast file manager with an encrypted private vault.',
    summary:
      'Browse, search, clean up and protect everything on your phone. Files moved to the vault are encrypted on the device and disappear from the gallery and from every other app.',
    playUrl: 'https://play.google.com/store/apps/details?id=com.aams.vaultofiles',
    accent: '#22c3dd',
    icon: vaultoIcon,
    orientation: 'portrait',
    screenshots: [
      { src: vaultoFiles, alt: 'Vaulto file browser listing documents, photos and ZIP archives in the Download folder' },
      { src: vaultoVault, alt: 'Private vault holding encrypted documents and photos' },
      { src: vaultoSearch, alt: 'Fast search results across all storage with file type filters' },
      { src: vaultoAnalyzer, alt: 'Storage analyzer showing space used by file type and the biggest folders' },
      { src: vaultoPdf, alt: 'Built-in PDF viewer showing a travel guide' },
      { src: vaultoCategories, alt: 'File categories: images, videos, music, documents, downloads and APK files' },
      { src: vaultoSetup, alt: 'Vault setup screen explaining AES-256 encryption and the recovery password' },
    ],
    facts: [
      { value: 'AES-256', label: 'encrypted vault' },
      { value: '5', label: 'languages, Arabic in RTL' },
      { value: '0', label: 'user data collected' },
    ],
    features: [
      'Private vault with AES-256 encryption, PIN or fingerprint unlock and a recovery password',
      'Instant search across all storage, with type, size and date filters',
      'Storage analyzer: biggest folders, duplicate files and empty-folder cleanup',
      'ZIP tools, password-protected archives included, plus built-in PDF, image, video, audio and HTML viewers',
    ],
    engineering: [
      'Envelope encryption: an AES-256-GCM data key wrapped by a PBKDF2-HMAC-SHA256 key derived from the PIN, and biometric unlock through a hardware-backed Android Keystore key',
      'A single encrypted metadata index, so no file names or paths sit on disk in plain text, and vault files are securely wiped on delete',
      'Localized in English, French, Italian, German and Arabic, with a full right-to-left layout',
      'Monetized with rewarded ads and a one-time Google Play purchase',
    ],
    stack: ['Flutter', 'Dart', 'AES-GCM', 'Android Keystore', 'Play Billing', 'AdMob'],
  },
  {
    slug: 'scanshift',
    name: 'ScanShift',
    kicker: 'PDF scanner, OCR & converter',
    category: 'Productivity',
    tagline: 'Scan, read and convert documents. 100% on-device.',
    summary:
      'A document scanner and file converter that never uploads anything. The release build does not even request internet access.',
    playUrl: 'https://play.google.com/store/apps/details?id=com.aams.footlumo',
    accent: '#7b61ff',
    icon: scanshiftIcon,
    orientation: 'portrait',
    screenshots: [
      { src: scanshiftTools, alt: 'ScanShift tools: images to PDF, PDF to JPG, PDF to Word and image to text' },
      { src: scanshiftHome, alt: 'ScanShift home screen with the document library and the Scan button' },
      { src: scanshiftSettings, alt: 'Settings for scan filters, page size, export quality and the privacy screen' },
      { src: scanshiftPdfTools, alt: 'PDF tools to merge, split, compress, protect and unlock documents' },
    ],
    facts: [
      { value: '13', label: 'file converters' },
      { value: '20', label: 'languages' },
      { value: '100%', label: 'on-device, no internet' },
    ],
    features: [
      'Automatic edge detection, perspective correction and smart filters (Magic Color, Enhance, black & white)',
      'Text recognition: copy text, create searchable PDFs, export to Word or plain text',
      '13 converters: images ↔ PDF, PDF to Word, merge, split, compress, protect and unlock',
      'Free tier, Pro subscriptions and a lifetime purchase through Google Play Billing',
    ],
    engineering: [
      'A native Kotlin engine behind a typed platform channel, with image filters written in C++ and called through JNI',
      'Pixels never cross the channel, only file paths: bitmaps are decoded at the size needed, bounded and recycled',
      'PDF and DOCX writers run in Dart isolates and stream page by page, so memory stays flat for any document size',
      'Atomic writes, non-destructive edits and on-device verification of purchase signatures',
    ],
    stack: ['Flutter', 'Dart', 'Kotlin', 'C++ / JNI', 'ML Kit', 'PDFBox', 'SQLite', 'Riverpod'],
  },
  {
    slug: 'floaty-fish',
    name: 'Floaty Fish',
    kicker: '3D underwater action game',
    category: 'Game',
    tagline: 'A 3D ocean shooter with eight giant bosses.',
    summary:
      'Drag to swim while your fish fires on its own. Every level-up offers three upgrade cards, so each run builds a different combo on the way down to the Hadal Abyss.',
    playUrl: 'https://play.google.com/store/apps/details?id=com.aams.floatyfish',
    accent: '#ff8c42',
    icon: fishIcon,
    orientation: 'landscape',
    screenshots: [
      { src: fishGameplay, alt: 'Gameplay: the fish swims through a reef, firing at glowing jellyfish' },
      { src: fishUpgrades, alt: 'Level-up screen offering three upgrade cards: Twin Shot, Shock Aura and Dash Strike' },
      { src: fishPause, alt: 'Pause menu with the run score and sound, music and vibration toggles' },
    ],
    facts: [
      { value: '8', label: 'ocean zones & bosses' },
      { value: '6', label: 'playable fish, 18 skins' },
      { value: '3D', label: 'engine written from scratch' },
    ],
    features: [
      'Eight ocean zones, each guarded by its own boss; after the last one the tide rises for a harder loop',
      'Six playable fish with their own abilities, 18 skins and 14 upgrade cards',
      'Leaderboards, achievements and cloud save with Google Play Games',
      'A music track for every zone and boss, daily missions and permanent upgrades',
    ],
    engineering: [
      'A small 3D engine built on Flutter’s Canvas.drawVertices: procedural meshes, per-vertex lighting, back-face culling and depth sorting',
      'GLSL fragment shader for the water: god rays, surface shimmer and marine snow',
      'Game simulation in pure Dart, fully separated from rendering and covered by unit tests',
      'Purchases credited before acknowledgement, de-duplicated by token and verified on the device',
    ],
    stack: ['Flutter', 'Flame', 'Dart', 'GLSL', 'Play Games Services', 'Play Billing', 'AdMob'],
  },
];
