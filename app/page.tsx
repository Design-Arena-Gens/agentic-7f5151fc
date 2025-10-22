import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="container-responsive py-14 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Understand any menu in seconds.
              </h1>
              <p className="mt-4 text-slate-600">
                Snap or upload a menu photo. Get instant translations, dish explanations, origin, and allergy insights — powered by AI.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Link href="/demo" className="btn-primary">Try a Demo</Link>
                <a href="#features" className="inline-flex items-center rounded-lg px-4 py-3 font-medium text-blue-700 hover:text-blue-800">Learn more</a>
              </div>
              <div className="mt-6 flex items-center gap-3 text-xs text-slate-500">
                <span className="badge badge-green">No sign-up</span>
                <span className="badge">Free demo</span>
                <span className="badge">Mobile-first</span>
              </div>
            </div>
            <div className="relative">
              <div className="card overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1526312426976-593c2b999c1a?q=80&w=1200&auto=format&fit=crop"
                  alt="Menu and dishes"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden rounded-xl bg-white p-4 shadow-lg md:block">
                <div className="flex items-center gap-2 text-sm"><span className="badge badge-green">AI</span> Real-time translation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="container-responsive py-12 md:py-16">
        <h2 className="text-2xl font-semibold">Why MenuLens?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="card p-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-blue-600/10 text-blue-700">{f.icon}</div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-responsive pb-6">
        <div className="card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold">Ready to order confidently anywhere?</h3>
            <p className="text-sm text-slate-600">Try the live demo — no account required.</p>
          </div>
          <Link href="/demo" className="btn-primary">Try a Demo</Link>
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    title: 'Visual translation',
    desc: 'OCR + AI translates menu text with context, not just words.',
    icon: '🈺',
  },
  {
    title: 'Dish explanations',
    desc: 'Ingredients, preparation style, taste profile, and regional origin.',
    icon: '🍜',
  },
  {
    title: 'Allergy insights',
    desc: 'Highlights common allergens and dietary flags at a glance.',
    icon: '⚠️',
  },
  {
    title: 'Mobile-first design',
    desc: 'Camera-ready upload with clear progress and guidance.',
    icon: '📱',
  },
  {
    title: 'Beautiful imagery',
    desc: 'High-quality dish images enrich the translated menu.',
    icon: '🖼️',
  },
  {
    title: 'Private by default',
    desc: 'Images process transiently in the demo — no persistent storage.',
    icon: '🔒',
  },
];
