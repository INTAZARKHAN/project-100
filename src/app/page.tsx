import Image from "next/image"

export default function HomePage() {
  return (
    <section className="text-center py-12">
      <h1 className="text-4xl font-bold mb-4">🌍 Global Terrorism</h1>
      <p className="text-lg max-w-2xl mx-auto mb-6">
        Terrorism remains one of the greatest threats to peace and stability in
        the world today. Understanding its roots and working on solutions is
        essential for global security.
      </p>
      <div className="flex justify-center">
        <Image
          src="/khan.jpg"
          alt="Global Terrorism Awareness"
          width={300}
          height={150}
          className="rounded-lg shadow-lg"
        />
      </div>
    </section>
  )
}
