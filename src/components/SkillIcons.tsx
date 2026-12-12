import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

export function PythonIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M11.91 2C7.42 2 7.7 3.95 7.7 3.95l.01 2.02h4.28v.61H6.01S3 6.24 3 10.67c0 4.43 2.62 4.27 2.62 4.27h1.56v-2.05s-.08-2.62 2.58-2.62h4.44s2.5.04 2.5-2.42V4.49S17.07 2 11.91 2zm-2.46 1.44a.78.78 0 1 1 0 1.56.78.78 0 0 1 0-1.56z" />
      <path d="M12.09 22c4.49 0 4.21-1.95 4.21-1.95l-.01-2.02h-4.28v-.61h5.98S21 17.76 21 13.33c0-4.43-2.62-4.27-2.62-4.27h-1.56v2.05s.08 2.62-2.58 2.62H9.8s-2.5-.04-2.5 2.42v3.36S6.93 22 12.09 22zm2.46-1.44a.78.78 0 1 1 0-1.56.78.78 0 0 1 0 1.56z" opacity="0.82" />
    </svg>
  )
}

export function JavaIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 12h9a3 3 0 0 1 0 6H8a4 4 0 0 1-2-7.46" />
      <path d="M15 12h2.5a2 2 0 0 1 0 4H16" />
      <path d="M5 20h13" />
      <path d="M9 3c1.5 1.5-1 2.8 0 4.5" />
      <path d="M13 3c1.5 1.5-1 2.8 0 4.5" />
    </svg>
  )
}

export function CIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M15.4 9.6a4.3 4.3 0 1 0 0 4.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function JavaScriptIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M8.5 17.5c.6.9 1.3 1.4 2.4 1.4 1.2 0 1.9-.6 1.9-1.7V9.5h-2.1v7.6c0 .4-.2.6-.6.6-.4 0-.7-.2-1-.6l-1.6.4zm6.4.4c.7 1 1.7 1.6 3.2 1.6 1.9 0 3.2-1 3.2-2.7 0-1.5-.9-2.2-2.7-2.9l-.5-.2c-.9-.4-1.3-.6-1.3-1.2 0-.5.4-.9 1-.9.6 0 1 .3 1.3.9l1.7-1c-.6-1.1-1.6-1.7-3-1.7-1.8 0-3 1.1-3 2.6 0 1.5.9 2.2 2.5 2.8l.5.2c1 .4 1.4.7 1.4 1.3 0 .6-.5 1-1.3 1-.9 0-1.5-.4-1.9-1.1l-1.1 1.3z" />
    </svg>
  )
}

export function SqlIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" />
      <path d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
    </svg>
  )
}

export function ReactIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" {...props}>
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  )
}

export function Html5Icon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.2 3h15.6l-1.4 15.8L12 21l-6.4-2.2L4.2 3zm3.2 4.1.4 4.7h6.4l-.2 2.3-2 .6-2-.6-.1-1.3H7.9l.2 2.9L12 17l3.9-1.2.5-5.7H9.6l-.2-1.8h7.1l.2-1.2H7.4z" />
    </svg>
  )
}

export function Css3Icon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.2 3h15.6l-1.4 15.8L12 21l-6.4-2.2L4.2 3zm3.3 4.1.2 1.8h6.7l-.2 1.5H9.1l.2 1.8h4.7l-.3 2.5-1.7.5-1.7-.5-.1-1.2H8.2l.2 2.6L12 17.1l3.6-1 .6-6.9.2-2.1H7.5z" />
    </svg>
  )
}

export function TailwindIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.47 12 7 12z" />
    </svg>
  )
}

export function ViteIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" {...props}>
      <path d="M21 5 12 20 3 5l9 3.2L21 5Z" />
      <path d="M13.5 6 10 12h3.2l-1.2 4.5" strokeLinecap="round" />
    </svg>
  )
}

export function SpringBootIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 21c4.97 0 9-4.03 9-9 0-3.3-1.8-6.2-4.5-7.75C16.2 7.4 13.8 10 10.5 10c-3.5 0-6 2.5-6 6 0 2.8 2.2 5 7.5 5Z" />
      <path d="M8 15c2.2-1.8 5.2-2.6 8.5-2.6" />
      <circle cx="12" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function DotNetIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <circle cx="4.5" cy="15.5" r="1.3" />
      <path d="M7.5 17V7h1.9l3.7 6.5V7h1.8v10h-1.8L9.3 10.4V17H7.5zm9.5 0V7h5v1.6h-3.1v2.4h2.8v1.6h-2.8v2.8H22V17h-5z" />
    </svg>
  )
}

export function AspNetIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.7 2.4 2.7 14.6 0 17" />
      <path d="M12 3.5c-2.7 2.4-2.7 14.6 0 17" />
    </svg>
  )
}

export function RestApiIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M7 8 3 12l4 4" />
      <path d="M17 8l4 4-4 4" />
      <path d="M14 5l-4 14" />
    </svg>
  )
}

export function JwtIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...props}>
      <path d="M12 3v18" />
      <path d="M4.2 7.5 19.8 16.5" />
      <path d="M19.8 7.5 4.2 16.5" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function RbacIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
      <circle cx="12" cy="10.2" r="1.8" />
      <path d="M9.2 15.2a3.3 3.3 0 0 1 5.6 0" />
    </svg>
  )
}

export function MySqlIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 17c2-5 5.5-9.5 10.5-10 2.5-.2 4.2 1 4.5 3 .3 2-1.5 3.6-4.2 4 1.6 1 2.7 2.4 3.2 4" />
      <path d="M9.5 13c1.2-.5 2.4-.5 3.5 0" />
      <circle cx="15.2" cy="9.4" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function MongoDbIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.3 2.5c-.2-.3-.4-.3-.6 0C9.4 5.7 7 9.2 7 13.1c0 3.7 2.2 6.4 4.5 7.5l.5 1.9h.7l.3-1.9c2.4-1.1 4.5-3.8 4.5-7.5 0-3.9-2.4-7.4-5.2-10.6zm-.3 16.3V7.3c.1 0 .2.1.3.2 0 3.8 0 7.6-.3 11.3z" />
    </svg>
  )
}

export function AzureIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.3 4.2 7.2 17.8H3.4l6.3-11.2 3.6-2.4zm1 1.4-2.8 7.5 5.1 4.8H9.2l1.6 2.1h9.8L14.3 5.6z" />
    </svg>
  )
}

export function AwsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6.5 15.5c3.5 2.4 7.8 2.4 11.5.2" />
      <path d="M16 14.5l2.5 1-.8 2.4" />
      <path d="M6 12l2-6 2 6M6.6 10.3h2.8" />
      <path d="M12 6l1 6 1.5-4.2L16 12l1-6" />
    </svg>
  )
}

export function GcpIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M7.5 17.5h9.2a4.3 4.3 0 0 0 .8-8.5A5.5 5.5 0 0 0 6.8 10a3.8 3.8 0 0 0 .7 7.5Z" />
      <circle cx="12" cy="12.5" r="2" />
    </svg>
  )
}

export function DockerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13 6h2.2v2.2H13V6zm-3 0h2.2v2.2H10V6zM7 9h2.2v2.2H7V9zm3 0h2.2v2.2H10V9zm3 0h2.2v2.2H13V9zm-9 3h13.5c.8 0 1.4-.4 1.9-1 .4-.6.6-1.4.4-2.1.8.4 1.5 1.1 1.7 2 .8-.1 1.6.1 2.2.6-.4 1-.9 1.6-1.9 2.1-.6 3.5-3.6 6.2-8.8 6.2-4.6 0-7.8-2.3-9-6.2-.1-.9-.1-1.6 0-1.6z" />
    </svg>
  )
}

export function GitHubActionsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <polygon points="10.2,8.8 15.8,12 10.2,15.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function CicdIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M17 4l3 3-3 3" />
      <path d="M4 11V9a2 2 0 0 1 2-2h14" />
      <path d="M7 20l-3-3 3-3" />
      <path d="M20 13v2a2 2 0 0 1-2 2H4" />
    </svg>
  )
}

export function KafkaIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="11" cy="12" r="2.6" />
      <circle cx="11" cy="4.5" r="1.8" />
      <circle cx="11" cy="19.5" r="1.8" />
      <circle cx="17.5" cy="8" r="1.8" />
      <circle cx="17.5" cy="16" r="1.8" />
      <path d="M11 7.1v2.3M11 14.6v2.3M13.3 10.7l2.6-1.6M13.3 13.3l2.6 1.6" />
    </svg>
  )
}

export function MicroservicesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" {...props}>
      <rect x="3.5" y="4" width="6.5" height="6.5" rx="1" />
      <rect x="14" y="4" width="6.5" height="6.5" rx="1" />
      <rect x="8.8" y="13.5" width="6.5" height="6.5" rx="1" />
      <path d="M10 7.2h4M7.2 10.5l2.2 3M16.8 10.5l-2.2 3" />
    </svg>
  )
}

export function GenerativeAiIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.5 14.1 9l6.4 2.1-6.4 2.1L12 19.7 9.9 13.2 3.5 11.1 9.9 9 12 2.5Zm6.8 13 1 2.8 2.7 1-2.7 1-1 2.7-1-2.7-2.7-1 2.7-1 1-2.8Z" />
    </svg>
  )
}

export function GeminiIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2c.6 5.1 4.9 9.4 10 10-5.1.6-9.4 4.9-10 10-.6-5.1-4.9-9.4-10-10 5.1-.6 9.4-4.9 10-10Z" />
    </svg>
  )
}

export function PromptEngineeringIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="m7.5 10 3 2-3 2" />
      <path d="M12.5 14h4" />
    </svg>
  )
}

export function ImageProcessingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <circle cx="9" cy="9.5" r="1.4" fill="currentColor" stroke="none" />
      <path d="m4.5 17 4.8-4.8a1.2 1.2 0 0 1 1.7 0L14 15.2l2-2a1.2 1.2 0 0 1 1.7 0L20 15.5" />
    </svg>
  )
}

export function ArduinoIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" {...props}>
      <path d="M7.5 16a4 4 0 1 1 0-8c2.2 0 3.4 2.1 4.5 4 1.1 1.9 2.3 4 4.5 4a4 4 0 1 0 0-8c-2.2 0-3.4 2.1-4.5 4-1.1 1.9-2.3 4-4.5 4Z" />
      <path d="M6.2 12h2.6M15.2 12h2.6M16.5 10.7v2.6" />
    </svg>
  )
}

export function TkinterIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M3.5 9h17" />
      <rect x="6.5" y="11.5" width="5" height="5" rx="0.8" />
      <path d="M14 12.5h3.5M14 15.5h3.5" />
    </svg>
  )
}

export function UiUxIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3.5" y="4" width="7.5" height="7.5" rx="1.5" />
      <circle cx="16.8" cy="7.8" r="3.8" />
      <path d="M4 19.5h16M7 15.5v4M17 15.5v4" />
    </svg>
  )
}
