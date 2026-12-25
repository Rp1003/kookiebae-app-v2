const WIDTHS = {
  default: 'max-w-[1040px]',
  wide: 'max-w-[1200px]',
  narrow: 'max-w-[720px]',
  prose: 'max-w-[680px]',
} as const;

export function Container({
  children,
  size = 'default',
  className = '',
}: {
  children: React.ReactNode;
  size?: keyof typeof WIDTHS;
  className?: string;
}) {
  return <div className={`mx-auto px-5 ${WIDTHS[size]} ${className}`}>{children}</div>;
}
