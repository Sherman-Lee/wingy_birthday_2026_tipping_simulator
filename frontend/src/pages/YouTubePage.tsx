export default function YouTubePage() {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl md:text-5xl font-bold text-foreground">Congratulations!</h1>
        <p className="text-lg md:text-xl text-muted-foreground">You found the mystery tip!</p>
      </div>

      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
        <iframe
          className="absolute top-0 left-0 w-full h-full rounded-lg shadow-2xl"
          src="https://www.youtube.com/embed/SthQjgdqG1s?si=ewZ6R7Ob7dejbm9y"
          title="Mystery Video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
