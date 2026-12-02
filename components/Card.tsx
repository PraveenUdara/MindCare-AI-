interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  selected?: boolean;
}

export function Card({ children, className = '', onClick, selected }: CardProps) {
  const baseClass = 'bg-surface rounded-3xl p-6 transition-all';
  const interactiveClass = onClick ? 'cursor-pointer hover:scale-[1.02]' : '';
  const selectedClass = selected ? 'border-2 border-primary-brand bg-primary-accent/10' : 'border-2 border-border';

  return (
    <div
      className={`${baseClass} ${interactiveClass} ${selectedClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
