import { IconRocket } from '@tabler/icons-react'

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-16">
      <IconRocket size={48} className="text-primary" />
      <h1 className="text-4xl font-bold">Frontend Starter</h1>
      <p className="text-base-content/70 max-w-md text-center">
        Next.js · Tailwind CSS · DaisyUI · HeroUI · TanStack Query · Zustand · React Hook Form ·
        Zod · GSAP · Tabler Icons
      </p>
      <div className="flex gap-3">
        <button className="btn btn-primary">DaisyUI Button</button>
        <button className="btn btn-outline">Outline</button>
      </div>
    </main>
  )
}

