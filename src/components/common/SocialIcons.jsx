export function FacebookIcon({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-8.2h2.75l.41-3.2h-3.16V7.53c0-.93.26-1.56 1.59-1.56h1.7V3.1C15.98 3.05 15 3 13.85 3c-2.5 0-4.2 1.53-4.2 4.33v2.27H6.9v3.2h2.75V21h3.85Z" />
    </svg>
  )
}

export function InstagramIcon({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function TelegramIcon({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M21.6 4.2 2.9 11.5c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.8l3-14c.3-1.3-.5-1.9-1.9-1.7Zm-4.3 3.6L9 14.4l-.3 3-1.4-4.4L18 6.5c.3-.2.6.1.4.3l-1.1 1Z" />
    </svg>
  )
}

export function YoutubeIcon({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12c0-2.6-.2-4.1-.5-5-.3-.9-1-1.5-1.9-1.7C17.9 5 12 5 12 5s-5.9 0-7.6.3c-.9.2-1.6.8-1.9 1.7C2.2 7.9 2 9.4 2 12s.2 4.1.5 5c.3.9 1 1.5 1.9 1.7C6.1 19 12 19 12 19s5.9 0 7.6-.3c.9-.2 1.6-.8 1.9-1.7.3-.9.5-2.4.5-5Zm-12 3V9l5.2 3-5.2 3Z" />
    </svg>
  )
}
