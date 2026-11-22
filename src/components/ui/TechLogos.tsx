import React from 'react';

interface TechLogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const ReactLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" {...props}>
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
    <g stroke="#61DAFB" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

export const JavaScriptLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 630 630" {...props}>
    <rect width="630" height="630" fill="#F7DF1E" rx="80" />
    <path d="M423.2 492.19c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-77.8 86.7-77.8 37.64 0 64.7 13.1 84.15 47.4l-46.1 29.6c-10.15-18.2-21.14-25.4-38.1-25.4-17.34 0-28.33 11-28.33 25.4 0 17.76 11 24.95 36.37 36l14.8 6.34c50.33 21.57 78.7 43.56 78.7 93 0 53.3-41.87 82.5-95.2 82.5-52.87 0-87.13-25.8-103.6-58.8l46.2-30.8zM232.5 496c8.46 15.23 16.07 28.34 34.68 28.34 18.2 0 29.6-7.2 29.6-34.7V290.7h58.8v200.5c0 57.1-33.84 82.9-83.3 82.9-44.83 0-71.5-23.7-84.6-52.9L232.5 496z" fill="#000000" />
  </svg>
);

export const TypeScriptLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <rect width="128" height="128" rx="16" fill="#3178C6" />
    <path fill="#FFFFFF" d="M72.2 43.5h39.7v8.8H97v49.1H87.1V52.3H72.2v-8.8zm-15.6 27.2c-2.4-1.6-5.5-2.6-8.9-2.6-4.5 0-7.3 1.9-7.3 5.3 0 3.2 2.2 4.7 8.3 6.9 10.3 3.7 15.3 8.3 15.3 16.5 0 10.4-8.3 16.1-20.7 16.1-7.8 0-14.7-2.6-18.8-6.6l4.2-7.5c3.6 3.2 8.7 5.2 13.9 5.2 6.1 0 9.7-2.7 9.7-6.2 0-3.6-2.5-5.2-9-7.6-9.8-3.6-14.6-8-14.6-15.9 0-9.8 7.6-15.5 18.8-15.5 7.1 0 12.6 1.9 16.3 4.9l-4.2 6.8z" />
  </svg>
);

export const PythonLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" {...props}>
    <path fill="#3776AB" d="M54.3 1.5c-24.8 0-23.2 10.8-23.2 10.8l.1 11.2h23.6v3.4H21.5S6.9 25.2 6.9 50.1c0 24.8 12.8 24 12.8 24h7.6v-10.7s-.4-12.8 12.6-12.8h21.7s12.2-.2 12.2-12V13.8S75.7 1.5 54.3 1.5zm-13.1 7.2c2.4 0 4.3 1.9 4.3 4.3 0 2.4-1.9 4.3-4.3 4.3-2.4 0-4.3-1.9-4.3-4.3s1.9-4.3 4.3-4.3z" />
    <path fill="#FFD438" d="M55.7 108.5c24.8 0 23.2-10.8 23.2-10.8l-.1-11.2H55.2v-3.4h33.2s14.6 1.7 14.6-23.2c0-24.8-12.8-24-12.8-24h-7.6v10.7s.4 12.8-12.6 12.8H48.3s-12.2.2-12.2 12v24.8s-1.9 12.3 19.6 12.3zm13.1-7.2c-2.4 0-4.3-1.9-4.3-4.3 0-2.4 1.9-4.3 4.3-4.3 2.4 0 4.3 1.9 4.3 4.3 0 2.4-1.9 4.3-4.3 4.3z" />
  </svg>
);

export const DjangoLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <rect width="128" height="128" rx="16" fill="#092E20" />
    <path fill="#FFFFFF" d="M52.3 22h14.8v56.8c-3.6 1.1-7.5 1.6-11.8 1.6-16.5 0-25.6-8.9-25.6-25 0-16.4 9.9-26.6 22.6-26.6 5 0 8.7 1.2 10.9 2.5V22h-10.9zm0 21.6c-1.8-.8-4.2-1.2-6.7-1.2-6.5 0-11 5.2-11 14.7 0 9.2 4.3 14.1 10.9 14.1 2.3 0 4.6-.5 6.8-1.5V43.6zm23.6-2.5h14.6v38.8c0 7.3-.8 12.7-2.6 16.5-2.8 5.8-8.2 9-16.7 9-3.9 0-7.8-.7-10.2-1.7l2.8-12.2c1.7.7 3.9 1.1 6.1 1.1 5.4 0 7.8-2.6 7.8-10.4V41.1zm0-19.1h14.6v11.8H75.9V22z" />
  </svg>
);

export const PhpLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <ellipse cx="64" cy="64" rx="60" ry="38" fill="#777BB4" />
    <path fill="#FFFFFF" d="M36 46h16c8 0 12 3 10 10s-7 10-14 10h-6l-3 16H25l11-36zm14 13c3 0 5-1 6-4s-1-4-4-4h-7l-2 8h7zm28-13h14l-8 36H70l3-12h-9l-3 12H47l8-36h14l-2 10h9l2-10zm25 0h16c8 0 12 3 10 10s-7 10-14 10h-6l-3 16H92l11-36zm14 13c3 0 5-1 6-4s-1-4-4-4h-7l-2 8h7z" />
  </svg>
);

export const LaravelLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <path fill="#FF2D20" d="M117 38.6L99.2 28.3c-1.3-.7-2.9-.7-4.2 0L67.7 44.2l-1.3-4.1c-.8-2.4-2.8-4.2-5.3-4.7L33.7 29.7c-2.4-.5-4.9.4-6.4 2.3L11.5 52.8c-1.5 1.9-1.8 4.5-.8 6.7l13.6 30.2c1.1 2.4 3.4 4 6 4.1l29.4 1.2c.4 0 .7 0 1.1-.1l38-12.8c2.4-.8 4.2-2.8 4.8-5.3l13.4-33.8c.8-2.1.4-4.5-1-6.2zM28.7 84.7L18.4 61.8l11.4-14.7 20 4.1-13.8 30.8c-.3.8-.7 1.7-.9 2.6l-6.4.1zm29.8-3.4l-7.7-17 19.3-11.2 7.7 17-19.3 11.2zm33.1-9.9L74.8 83.2l-7.4-16.2 16.8-9.7 13.9 14.1c-.1 0-.1 0 0 0z" />
  </svg>
);

export const KotlinLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <defs>
      <linearGradient id="kg" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#C757BC" />
        <stop offset="100%" stopColor="#E24462" />
      </linearGradient>
    </defs>
    <path fill="url(#kg)" d="M128 0H0v128h128L64 64z" />
    <path fill="#7F52FF" d="M0 0h64L0 64z" />
    <path fill="#C757BC" d="M64 64L0 128h64l64-64z" />
  </svg>
);

export const JavaLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <path fill="#EA2D2E" d="M49.6 92.5s-6.7 3.8 4.8 5.2c13.9 1.6 21.1 1.5 36.4-1.8 0 0 4.3 2.7 10.4 5-30.8 13.5-70.1-1.3-51.6-8.4zm-2.7-14.2s-7.6 5.4 3.7 7c14.6 2 27.2 2.3 48.7-2.6 0 0 3 2.4 7.6 4.1-37.1 12.3-80.1.7-60-8.5zm25.9-46.6c4.6 5.3 2.4 10.1-.5 15.8-5.7 11.2-2.3 16.6 9.4 23.9-8.4-10.7-14.9-20.2-1.3-30.8 9.3-7.2 6.5-16.5-7.6-26.6 6.8 5.4 7.4 9.8 0 17.7zM42.3 107.8c18.5 1.4 37.3.8 58.7-3.6 0 0-3.3 2.6-8.4 4.8-24.5 6.6-67.9 5.8-50.3-1.2z" />
    <path fill="#5382A1" d="M84.7 78.4c7.6-14.9 3.5-23.7-3.9-30.8-2.6-2.5-4.1-4.8-4.6-7.3 6.9 2.5 13.9 8.6 15.6 15.3 2.7 10.5-2.5 17.4-7.1 22.8zm-29.3-38c-8.7-9.5 2.1-23.5 12.2-27.1-7.8 4.3-11.4 12.6-6.5 19.3 2.4 3.3 1.9 6.2-5.7 7.8z" />
  </svg>
);

export const PostgresLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <path fill="#4169E1" d="M63.7 9.8C34 9.8 9.8 34 9.8 63.7c0 29.8 24.2 53.9 53.9 53.9s53.9-24.2 53.9-53.9c0-29.7-24.2-53.9-53.9-53.9zm27.4 68.6c-1.3 4.8-5.1 8.8-9.9 10.7-2.3.9-4.8 1.4-7.4 1.4-3.5 0-6.9-.9-9.9-2.6-4.6-2.6-7.8-6.9-9-12-.4-1.8-.7-3.7-.7-5.6 0-3.1.7-6.2 2-9 2.6-5.6 7.4-9.7 13.3-11.4 2.8-.8 5.7-1.2 8.7-1.2 3.8 0 7.5.7 10.9 2.1 4.7 2 8.4 5.5 10.5 10 1.5 3.3 2.3 6.9 2.3 10.6.1 2.4-.3 4.8-.8 7z" />
    <path fill="#FFFFFF" d="M72.2 46.5c-1.8-.4-3.7-.6-5.6-.6-4.9 0-9.6 1.3-13.7 3.8-6.3 3.9-10.7 9.9-12.2 17-1.1 4.9-.8 10 .8 14.7 2.1 6.3 6.6 11.4 12.6 14.2 4 1.9 8.5 2.8 13.1 2.8 3.5 0 7-.6 10.3-1.8 6.7-2.5 11.9-7.7 14.1-14.4.7-2.2 1.1-4.5 1.1-6.9 0-4.3-1.2-8.5-3.4-12.2-3.3-5.5-8.6-9.6-14.8-11.6-1.5-.5-3.2-.8-4.9-.9l2.6-4.1z" />
  </svg>
);

export const MySqlLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <rect width="128" height="128" rx="16" fill="#00758F" />
    <path fill="#F29111" d="M38.8 77.2c-5.2-1.7-8.9-6.3-9.5-11.8-.4-4 1-7.9 3.9-10.7 3.4-3.3 8.3-4.8 13-4 1.7.3 3.3.9 4.8 1.8l-1.9 5.8c-1-.6-2.2-1-3.4-1.2-2.8-.4-5.6.5-7.4 2.4-1.8 1.8-2.6 4.3-2.3 6.9.4 3.5 2.7 6.3 6 7.2 2.3.6 4.7.4 6.9-.6l2.1 5.7c-3.7 1.7-8 1.8-12.2.5zm27.4-25.7l5.8 21.8 5.7-21.8h7.9l-9.8 32.5h-7.6L62.4 62l-5.8 22H49L39.2 51.5h7.9l5.7 21.8 5.8-21.8h7.6zm31.7 12.3c2.9-1.2 5.9-1.5 8.9-.9 3.2.7 5.8 2.7 7.2 5.6 1.4 3 1.4 6.4.1 9.4-1.4 3.3-4.2 5.7-7.6 6.7-3.5 1-7.2.6-10.3-1.1l2.4-5.6c1.9 1 4.1 1.3 6.3.7 2-.5 3.6-1.9 4.4-3.8.8-1.8.8-3.9 0-5.7-.8-1.7-2.3-2.9-4.2-3.3-1.8-.4-3.6-.1-5.3.7l-1.9-2.7z" />
  </svg>
);

export const MachineLearningLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" {...props}>
    <circle cx="32" cy="14" r="6" fill="#D7192D" stroke="#D7192D" strokeWidth="2" />
    <circle cx="16" cy="34" r="6" fill="#181818" stroke="#D7192D" strokeWidth="2" />
    <circle cx="48" cy="34" r="6" fill="#181818" stroke="#D7192D" strokeWidth="2" />
    <circle cx="24" cy="52" r="5" fill="#353535" stroke="#F5F5F5" strokeWidth="2" />
    <circle cx="40" cy="52" r="5" fill="#353535" stroke="#F5F5F5" strokeWidth="2" />
    <line x1="32" y1="20" x2="16" y2="28" stroke="#D7192D" strokeWidth="2" />
    <line x1="32" y1="20" x2="48" y2="28" stroke="#D7192D" strokeWidth="2" />
    <line x1="16" y1="40" x2="24" y2="47" stroke="#888888" strokeWidth="2" />
    <line x1="16" y1="40" x2="40" y2="47" stroke="#888888" strokeWidth="2" />
    <line x1="48" y1="40" x2="24" y2="47" stroke="#888888" strokeWidth="2" />
    <line x1="48" y1="40" x2="40" y2="47" stroke="#888888" strokeWidth="2" />
  </svg>
);

export const OnnxLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <rect width="128" height="128" rx="16" fill="#005CED" />
    <path fill="#FFFFFF" d="M38 32h14v64H38V32zm20 32a20 20 0 1 1 40 0 20 20 0 0 1-40 0zm14 0a6 6 0 1 0 12 0 6 6 0 0 0-12 0zm20-32h14v64h-14V32z" />
  </svg>
);

export const DockerLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <path fill="#2496ED" d="M124.8 62.4c-1.3-.9-7.9-5-16.7-3.8-1.5-6.2-6.5-10.9-12.7-12.1-.8-.2-1.7-.2-2.5-.2l-2.7.2c-1.5-8.4-8.7-14.7-17.4-14.7H60.2c-1.2 0-2.3.9-2.3 2.1v24.2H4.5c-2.4 0-4.5 2-4.5 4.5 0 21.6 13.9 39.8 33.7 45.9 8.2 2.5 17.5 3.8 28.7 3.8 38.3 0 65.6-20.7 65.6-46.3 0-1.2-.2-2.4-.4-3.6h-2.8zM42.3 35.8h11.2v10.5H42.3V35.8zm-14.4 0h11.2v10.5H27.9V35.8zm-14.5 0h11.2v10.5H13.4V35.8zm28.9-13.6h11.2v10.5H42.3V22.2zm-14.4 0h11.2v10.5H27.9V22.2zM42.3 49.3h11.2v10.5H42.3V49.3zm-14.4 0h11.2v10.5H27.9V49.3zm-14.5 0h11.2v10.5H13.4V49.3zm-13.3 0H10v10.5H.1V49.3z" />
  </svg>
);

export const NginxLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <path fill="#009639" d="M64 4.5L9.6 35.9v62.7L64 130.1l54.4-31.5V35.9L64 4.5zm30.8 83.2h-13L51.3 53v34.7H38.7V46.8h13L82.2 81.5V46.8h12.6v40.9z" />
  </svg>
);

export const DigitalOceanLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <path fill="#0080FF" d="M64 12c-28.7 0-52 23.3-52 52 0 14.6 6 27.7 15.7 37.1l14.7-14.7c-5.4-5.5-8.8-13.1-8.8-21.4 0-16.8 13.6-30.4 30.4-30.4 16.8 0 30.4 13.6 30.4 30.4 0 16.8-13.6 30.4-30.4 30.4v21.6c28.7 0 52-23.3 52-52 0-28.7-23.3-52-52-52zm-35.3 75.3H12V104h16.7V87.3zm12.3 12.3H28.7V116H41v-16.4zm-12.3 0H16.4V112h12.3v-12.4z" />
  </svg>
);

export const CloudinaryLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <path fill="#3448C5" d="M89.2 46.5c-2.4-12.4-13.3-21.7-26.4-21.7-11.8 0-21.9 7.6-25.4 18.2C34.7 44.2 32 46 30 48.6c-7.6 2.3-13.1 9.4-13.1 17.7 0 10.2 8.3 18.5 18.5 18.5h54.8c11.5 0 20.8-9.3 20.8-20.8 0-10.7-8.1-19.5-18.6-20.7-1.1-2.4-2-4.7-3.2-6.8zm-19.4 8.2c6.2 0 11.2 5 11.2 11.2 0 6.2-5 11.2-11.2 11.2-6.2 0-11.2-5-11.2-11.2 0-6.2 5-11.2 11.2-11.2z" />
  </svg>
);

export const GitLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <path fill="#F05032" d="M123.7 57.6L70.4 4.3c-3.6-3.6-9.5-3.6-13.1 0L4.3 57.3c-3.6 3.6-3.6 9.5 0 13.1l53 53c3.6 3.6 9.5 3.6 13.1 0l53.3-52.7c3.6-3.6 3.6-9.5 0-13.1zm-48.4 22.8c-2.8 1.9-6.3 2.6-9.7 2.1l-6.8 6.8c.4 1.2.6 2.5.6 3.8 0 6.4-5.2 11.6-11.6 11.6s-11.6-5.2-11.6-11.6c0-6.4 5.2-11.6 11.6-11.6 1.3 0 2.6.2 3.8.6l6.6-6.6V56c-1.2-.4-2.5-.6-3.8-.6-6.4 0-11.6-5.2-11.6-11.6 0-6.4 5.2-11.6 11.6-11.6s11.6 5.2 11.6 11.6c0 1.3-.2 2.6-.6 3.8l17.7 17.7c1.2-.4 2.5-.6 3.8-.6 6.4 0 11.6 5.2 11.6 11.6 0 4.1-2.1 7.7-5.4 9.7z" />
  </svg>
);

export const GitHubLogo: React.FC<TechLogoProps> = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" {...props}>
    <path fill="#FFFFFF" fillRule="evenodd" clipRule="evenodd" d="M64 5.3c-32.4 0-58.7 26.3-58.7 58.7 0 25.9 16.8 47.9 40.1 55.7 2.9.5 4-1.3 4-2.8v-10c-16.3 3.5-19.8-7.9-19.8-7.9-2.7-6.8-6.5-8.6-6.5-8.6-5.3-3.6.4-3.6.4-3.6 5.9.4 9 6 9 6 5.2 9 13.7 6.4 17.1 4.9.5-3.8 2-6.4 3.7-7.9-13-1.5-26.7-6.5-26.7-29 0-6.4 2.3-11.7 6-15.8-.6-1.5-2.6-7.5.6-15.6 0 0 5-1.6 16.1 6 4.7-1.3 9.7-2 14.8-2s10.1.7 14.8 2c11.1-7.6 16.1-6 16.1-6 3.2 8.1 1.2 14.1.6 15.6 3.8 4.1 6 9.4 6 15.8 0 22.6-13.7 27.5-26.8 29 2.1 1.8 4 5.4 4 10.9v16.2c0 1.6 1.1 3.4 4 2.8 23.3-7.8 40.1-29.8 40.1-55.7 0-32.4-26.3-58.7-58.7-58.7z" />
  </svg>
);

// Map technology names to their SVG components
export const renderTechLogo = (techName: string, size = 28) => {
  switch (techName.toLowerCase()) {
    case 'react':
      return <ReactLogo size={size} />;
    case 'react native':
      return <ReactLogo size={size} />;
    case 'javascript':
      return <JavaScriptLogo size={size} />;
    case 'typescript':
      return <TypeScriptLogo size={size} />;
    case 'python':
      return <PythonLogo size={size} />;
    case 'django':
    case 'django rest framework':
      return <DjangoLogo size={size} />;
    case 'php':
      return <PhpLogo size={size} />;
    case 'laravel':
      return <LaravelLogo size={size} />;
    case 'kotlin':
      return <KotlinLogo size={size} />;
    case 'java':
      return <JavaLogo size={size} />;
    case 'postgresql':
      return <PostgresLogo size={size} />;
    case 'mysql':
      return <MySqlLogo size={size} />;
    case 'machine learning':
      return <MachineLearningLogo size={size} />;
    case 'onnx':
      return <OnnxLogo size={size} />;
    case 'docker':
      return <DockerLogo size={size} />;
    case 'nginx':
      return <NginxLogo size={size} />;
    case 'digitalocean':
      return <DigitalOceanLogo size={size} />;
    case 'cloudinary':
      return <CloudinaryLogo size={size} />;
    case 'git':
      return <GitLogo size={size} />;
    case 'github':
      return <GitHubLogo size={size} />;
    default:
      return <MachineLearningLogo size={size} />;
  }
};
