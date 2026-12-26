function Arrow({ path }: { path: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export const ArrowLeft = () => <Arrow path="M10 3 5 8l5 5" />;
export const ArrowRight = () => <Arrow path="m6 3 5 5-5 5" />;
