export default function AnimatedDots() {
  return (
    <div className="flex justify-center items-center gap-2 h-12">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-3 h-3 rounded-full bg-pastel-rose animate-pulse"
          style={{
            animationDelay: `${i * 0.2}s`,
            animation: `pulse 1.4s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}
