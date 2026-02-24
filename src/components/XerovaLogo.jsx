const SIZE_CONFIG = {
  sm: { height: 40, fontSize: 20, icon: 40, gap: 10 },
  md: { height: 56, fontSize: 30, icon: 56, gap: 12 },
  lg: { height: 80, fontSize: 48, icon: 80, gap: 12 },
  xl: { height: 112, fontSize: 72, icon: 112, gap: 16 },
}

/**
 * @param {{
 *   variant?: 'default' | 'minimal' | 'gradient' | 'geometric',
 *   size?: 'sm' | 'md' | 'lg' | 'xl',
 *   showText?: boolean
 * }} props
 */
export function XerovaLogo({ variant = 'default', size = 'lg', showText = true }) {
  const sizeConfig = SIZE_CONFIG[size] ?? SIZE_CONFIG.lg

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: `${sizeConfig.gap}px`,
    minHeight: `${sizeConfig.height}px`,
  }

  const textStyle = {
    fontWeight: 800,
    letterSpacing: '-0.03em',
    fontSize: `${sizeConfig.fontSize}px`,
    lineHeight: 1,
    margin: 0,
  }

  const getTextStyle = () => {
    switch (variant) {
      case 'minimal':
        return { ...textStyle, color: '#1e293b' }
      case 'gradient':
        return {
          ...textStyle,
          background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }
      case 'geometric':
        return { ...textStyle, color: '#4f46e5' }
      default:
        return { ...textStyle, color: '#0f172a' }
    }
  }

  const iconSize = sizeConfig.icon

  const renderIcon = () => {
    switch (variant) {
      case 'minimal':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="28" stroke="#334155" strokeWidth="2" fill="none" opacity="0.2" />
            <path d="M18 18 L32 32 L46 18" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 46 L32 32 L46 46" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="32" r="3.5" fill="#334155" />
          </svg>
        )
      case 'gradient':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id={`xerovaGradient1-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
              <linearGradient id={`xerovaGradient2-${size}`} x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
            <circle cx="32" cy="32" r="30" fill={`url(#xerovaGradient1-${size})`} opacity="0.15" />
            <path
              d="M16 16 L32 32 L48 16"
              stroke={`url(#xerovaGradient1-${size})`}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 48 L32 32 L48 48"
              stroke={`url(#xerovaGradient2-${size})`}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="32" r="4.5" fill={`url(#xerovaGradient1-${size})`} />
          </svg>
        )
      case 'geometric':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32 8 L52 22 L52 42 L32 56 L12 42 L12 22 Z" fill="#4f46e5" opacity="0.1" />
            <path d="M32 8 L52 22 L52 42 L32 56 L12 42 L12 22 Z" stroke="#4f46e5" strokeWidth="2.5" fill="none" />
            <path d="M20 24 L32 32 L44 24" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20 40 L32 32 L44 40" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="32" r="3" fill="#4f46e5" />
          </svg>
        )
      default:
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id={`xerovaDefaultGradient-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4f46e5" />
                <stop offset="100%" stopColor="#7c3aed" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill={`url(#xerovaDefaultGradient-${size})`} />
            <path d="M16 16 L32 32 L48 16" stroke="white" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 48 L32 32 L48 48" stroke="white" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="32" r="4" fill="white" />
          </svg>
        )
    }
  }

  return (
    <div style={containerStyle}>
      <div style={{ flexShrink: 0 }}>{renderIcon()}</div>
      {showText && <span style={getTextStyle()}>XEROVA</span>}
    </div>
  )
}

export default XerovaLogo
