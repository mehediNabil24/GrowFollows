import { ArrowRight } from "lucide-react"

export default function WhyChoose() {
  return (
    <section className="relative min-h-screen bg-black py-24 px-4 overflow-hidden">
      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #4c1d95 1px, transparent 1px), linear-gradient(to bottom, #4c1d95 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Why Choose <br />
              Growfollows for <span className="text-gray-500">Social Media Growth</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-gray-400 text-lg">
              Selecting us will help to grow your social media business with our best SMM panel that shows great
              results:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 01 */}
          <div className="group relative p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 hover:border-white/10 transition-all duration-300">
            <span className="text-xl font-bold text-[#d946ef] mb-6 block">01</span>
            <h3 className="text-2xl font-bold text-white mb-6">Quality Service Guarantee</h3>
            <p className="text-gray-400 leading-relaxed">
              We focus on giving high-quality services with the cheapest SMM panel that works. And, you get guaranteed
              results using our outline.
            </p>
          </div>

          {/* Card 02 - Highlighted */}
          <div className="relative p-8 rounded-3xl bg-gradient-to-br from-[#d946ef] to-[#7c3aed] shadow-[0_0_50px_-12px_rgba(217,70,239,0.5)] transform lg:-translate-y-4">
            <span className="text-xl font-bold text-white/80 mb-6 block">02</span>
            <h3 className="text-2xl font-bold text-white mb-6">100% Organic SMM Services</h3>
            <p className="text-white/90 leading-relaxed mb-8">
              Growfollows helps you get real followers and engagement with no fake accounts or bots. This also helps you
              get organic reach that&apos;s safe and natural for social media growth.
            </p>
            <button className="flex items-center gap-2 text-white font-semibold hover:gap-3 transition-all duration-300 group">
              Lets Get Started <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 03 */}
          <div className="group relative p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 hover:border-white/10 transition-all duration-300">
            <span className="text-xl font-bold text-[#d946ef] mb-6 block">03</span>
            <h3 className="text-2xl font-bold text-white mb-6">Easy-to-Use Dashboard</h3>
            <p className="text-gray-400 leading-relaxed">
              You get a simple and fast-to-get-along dashboard with our best SMM panel. And, it&apos;s easy to manage
              all the aspects even if you are a first-timer.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
