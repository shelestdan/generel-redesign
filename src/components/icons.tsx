import type { ReactNode } from 'react';

type IconProps = {
  size?: number;
  strokeWidth?: number;
  fill?: string;
};

function SvgIcon({
  size = 18,
  strokeWidth = 2,
  fill = 'none',
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M5 12h13" />
      <path d="m13 6 6 6-6 6" />
    </SvgIcon>
  );
}

export function Check(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="m5 12 4 4L19 6" />
    </SvgIcon>
  );
}

export function ChevronLeft(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="m15 18-6-6 6-6" />
    </SvgIcon>
  );
}

export function Menu(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </SvgIcon>
  );
}

export function Phone(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M6.5 3.5h3l1.5 4-2 1.2a12 12 0 0 0 6.3 6.3l1.2-2 4 1.5v3a2.5 2.5 0 0 1-2.7 2.5A15.8 15.8 0 0 1 4 6.2 2.5 2.5 0 0 1 6.5 3.5Z" />
    </SvgIcon>
  );
}

export function MessageCircle(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.8 7.3L3 20l1.3-4.7A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8 10h8" />
      <path d="M8 14h5" />
    </SvgIcon>
  );
}

export function CarFront(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="m6 12 1.5-5h9L18 12" />
      <path d="M5 12h14l1 3v4h-3v-2H7v2H4v-4l1-3Z" />
      <path d="M7 15h2" />
      <path d="M15 15h2" />
    </SvgIcon>
  );
}

export function ShieldCheck(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M12 3 19 6v5c0 4.5-2.8 8-7 10-4.2-2-7-5.5-7-10V6l7-3Z" />
      <path d="m9 12 2 2 4-5" />
    </SvgIcon>
  );
}

export function Star(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7L12 3Z" />
    </SvgIcon>
  );
}
