function cx(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  }

  const variantClasses = {
    primary: 'bg-indigo-600 text-white border border-indigo-600 hover:bg-indigo-700',
    secondary: 'bg-white text-indigo-700 border border-white hover:bg-indigo-100',
    outline: 'bg-transparent text-slate-900 border border-slate-300 hover:bg-slate-100',
  }

  return (
    <button
      type="button"
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200',
        sizeClasses[size] || sizeClasses.md,
        variantClasses[variant] || variantClasses.primary,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
