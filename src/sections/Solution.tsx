import { useEffect, useRef } from 'react'

const solutions = [
  {
    title: 'Planejamento, gerenciamento e decisão',
    video: '/imagens/solucao-planejamento.mp4',
    poster: '/imagens/solucao-planejamento-poster.jpg',
  },
  {
    title: 'Tecnologia que supera',
    video: '/imagens/solucao-tecnologia.mp4',
    poster: '/imagens/solucao-tecnologia-poster.jpg',
  },
  {
    title: 'Software e hardware, soluções multicamadas',
    video: '/imagens/solucao-software-hardware.mp4',
    poster: '/imagens/solucao-software-hardware-poster.jpg',
  },
]

type SolutionCardProps = {
  title: string
  video: string
  poster: string
}

function SolutionCard({ title, video, poster }: SolutionCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Toca o vídeo só quando ele está visível na tela e pausa quando sai.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <article className="relative h-[86vh] min-h-[560px] overflow-hidden rounded-[20px] bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      >
        <source src={video} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-6 sm:p-12">
        <h3 className="max-w-[800px] text-[38px] leading-[1.05] font-bold tracking-tight text-white sm:text-[64px]">
          {title}
        </h3>
      </div>
    </article>
  )
}

export default function Solution() {
  return (
    <section id="solucoes" className="bg-white">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-end justify-between gap-4 px-5 pt-20 pb-6">
        <div>
          <h2 className="text-[34px] font-bold tracking-tight text-[#111111] sm:text-[44px]">
            Soluções sofisticadas
          </h2>
        </div>
      </div>
      <div className="space-y-3 px-3 pb-3">
        {solutions.map((item) => (
          <SolutionCard
            key={item.title}
            title={item.title}
            video={item.video}
            poster={item.poster}
          />
        ))}
      </div>
    </section>
  )
}