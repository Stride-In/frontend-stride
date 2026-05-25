export function MentorPortrait({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-[14px] bg-[#f58a2a] ${className}`}>
      <img
        src="/mentor-portrait.png"
        alt="Mentor portrait"
        className={`h-full w-full object-cover object-center ${compact ? "scale-105" : ""}`}
      />
    </div>
  );
}
