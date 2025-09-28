export default function HomePage() {
  return (
    <section className="max-w-4xl mx-auto text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg mb-6">
        This is a simple website built with Next.js 15 and Tailwind CSS. It
        demonstrates a clean layout with multiple pages and responsive design.
      </p>
      <img
        src="nature.jpeg"
        alt="Beautiful nature"
        className="rounded-xl shadow-md mx-auto"
      />
    </section>
  );
}
