import {
  Gavel,
  Scale,
  Users,
  Briefcase,
  MapPinned,
  UserCheck,
  Lock,
  MessageSquare,
  Receipt,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  gavel: Gavel,
  scale: Scale,
  users: Users,
  briefcase: Briefcase,
  land: MapPinned,
  handshake: UserCheck,
  lock: Lock,
  message: MessageSquare,
  receipt: Receipt,
};

type IconBoxProps = {
  name: string;
  className?: string;
  size?: 'sm' | 'md';
};

export default function IconBox({ name, className = '', size = 'md' }: IconBoxProps) {
  const Icon = ICONS[name] ?? Scale;
  const box = size === 'sm' ? 'h-10 w-10' : 'h-12 w-12';
  const icon = size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';

  return (
    <span
      className={`inline-flex ${box} shrink-0 items-center justify-center border border-accent bg-accent text-gold ${className}`}
      aria-hidden="true"
    >
      <Icon className={icon} strokeWidth={1.6} />
    </span>
  );
}
