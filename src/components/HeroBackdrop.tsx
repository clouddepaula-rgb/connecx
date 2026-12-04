export default function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 animate-bg-move opacity-30 motion-reduce:animate-none" style={{
        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 70%)',
        WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 70%)',
      }} />
      <div className="absolute top-[-10%] left-[-5%] size-[500px] animate-float rounded-full bg-accent/10 blur-[100px] motion-reduce:animate-none" />
      <div className="absolute bottom-0 right-[-5%] size-[400px] animate-float rounded-full bg-accent-3/10 blur-[100px] [animation-direction:reverse] motion-reduce:animate-none" />
      <div className="absolute top-[40%] left-[50%] size-[300px] animate-float rounded-full bg-accent-2/5 blur-[100px] [animation-delay:3s] motion-reduce:animate-none" />
    </div>
  )
}
