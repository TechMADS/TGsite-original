// src/pages/Home.tsx
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [services, setServices] = useState<any[]>([])

  useEffect(() => {
    const fetchServices = async () => {
      const { data } = await supabase.from('services').select('*').limit(3)
      if (data) setServices(data)
    }
    fetchServices()
  }, [])

  // Placeholder services when no data in Supabase
  const placeholderServices = [
    {
      id: 1,
      title: "Strategic Consulting",
      description: "Expert guidance for business growth, digital transformation & market expansion strategies.",
      icon: "📈"
    },
    {
      id: 2,
      title: "Data Analytics & AI",
      description: "Turn raw data into powerful insights with advanced analytics and AI-driven solutions.",
      icon: "📊"
    },
    {
      id: 3,
      title: "Executive Training",
      description: "High-impact leadership & skill development programs for professionals and teams.",
      icon: "🎯"
    }
  ]

  const displayServices = services.length > 0 ? services : placeholderServices

  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-[#0F172A] via-[#1E2937] to-[#0F172A] text-white py-28 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-7xl font-bold tracking-tighter leading-tight mb-6">
            Unlocking Insights for<br />a Smarter Future
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-10">
            Expert services, research papers, premium e-books,<br />insightful blogs &amp; more
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#14B8A6] hover:bg-[#0F766E] text-lg px-10 py-7 rounded-xl" asChild>
              <a href="/services">Explore Services</a>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-10 py-7 border-white text-[#14B8A6] hover:bg-white hover:text-black rounded-xl" asChild>
              <a href="/ebooks">Browse E-Books</a>
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 mt-12 text-sm">
            <div className="flex items-center gap-2">
              <span>✅</span> Trusted by 10,000+ Professionals
            </div>
            <div className="flex items-center gap-2">
              <span>⭐</span> Rated 4.9/5 on Trustpilot
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES - BIG ATTRACTIVE CARDS */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Featured Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tailored solutions powered by deep research &amp; expertise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {displayServices.map((service: any) => (
              <Card 
                key={service.id} 
                className="group hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-0 shadow-xl overflow-hidden"
              >
                <CardContent className="p-10 text-center h-full flex flex-col">
                  
                  {/* Icon */}
                  <div className="h-24 w-24 mx-auto mb-8 bg-gradient-to-br from-[#14B8A6]/10 to-[#0F766E]/10 rounded-3xl flex items-center justify-center text-6xl transition-transform group-hover:scale-110">
                    {service.icon || "📈"}
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl font-semibold mb-5 text-gray-900">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-10 flex-1">
                    {service.description}
                  </p>

                  {/* CTA Button */}
                  <Button 
                    className="w-full py-7 text-lg font-medium rounded-2xl bg-[#0F172A] hover:bg-black transition-all group-hover:scale-105"
                    asChild
                  >
                    <a href="/book-service">Get Started →</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="text-lg px-10" asChild>
              <a href="/services">View All Services</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Rest of your sections (Research, Blogs, Newsletter) remain the same */}
      {/* ... (you can keep the previous research & newsletter sections) */}
    </div>
  )
}