'use client'
import { useState, useEffect } from 'react';

export default function NonProfitPortfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Community Organization Details
  const community = {
    name: "Green Future Initiative",
    tagline: "Building sustainable communities through environmental action",
    mission: "To empower local communities with the tools and knowledge to create sustainable environments for future generations.",
    vision: "A world where every community thrives in harmony with nature.",
    established: "2015",
    location: "Portland, Oregon",
    website: "www.greenfuture.org",
    email: "hello@greenfuture.org",
    phone: "+1 (503) 555-0123"
  };

  // Impact Statistics
  const impactStats = [
    { number: "50+", label: "Communities Served", icon: "🏘️" },
    { number: "25K+", label: "Trees Planted", icon: "🌳" },
    { number: "500+", label: "Volunteers Mobilized", icon: "👥" },
    { number: "$2M+", label: "Funding Deployed", icon: "💰" }
  ];

  // Programs & Initiatives
  const programs = [
    {
      id: 1,
      title: "Urban Greening Program",
      description: "Transforming urban spaces into green oases through community-led planting initiatives",
      impact: "Created 15 urban gardens, planted 5,000+ trees in city centers",
      partners: ["City Council", "Local Businesses", "School Districts"],
      image: "/api/placeholder/600/400",
      status: "Active"
    },
    {
      id: 2,
      title: "Youth Environmental Education",
      description: "Engaging young people in environmental stewardship through hands-on learning",
      impact: "Educated 2,000+ students, established 25 school eco-clubs",
      partners: ["Portland Public Schools", "Science Museum", "Local Universities"],
      image: "/api/placeholder/600/400",
      status: "Active"
    },
    {
      id: 3,
      title: "Sustainable Agriculture Project",
      description: "Supporting local farmers in adopting eco-friendly farming practices",
      impact: "Trained 150+ farmers, reduced chemical usage by 60%",
      partners: ["Farmers Association", "Agricultural College", "Food Co-ops"],
      image: "/api/placeholder/600/400",
      status: "Completed"
    },
    {
      id: 4,
      title: "Climate Resilience Workshops",
      description: "Preparing communities for climate change impacts through education and planning",
      impact: "Trained 50 community leaders, developed 10 resilience plans",
      partners: ["Emergency Services", "Community Centers", "Local Government"],
      image: "/api/placeholder/600/400",
      status: "Active"
    }
  ];

  // Team Members
  const team = [
    {
      name: "Dr. Maria Rodriguez",
      role: "Executive Director",
      bio: "Environmental scientist with 15+ years in community development",
      image: "/api/placeholder/200/200"
    },
    {
      name: "James Chen",
      role: "Program Manager",
      bio: "Specializes in urban planning and community engagement",
      image: "/api/placeholder/200/200"
    },
    {
      name: "Sarah Johnson",
      role: "Education Coordinator",
      bio: "Former teacher passionate about environmental education",
      image: "/api/placeholder/200/200"
    },
    {
      name: "David Thompson",
      role: "Community Outreach",
      bio: "Connects with local communities to understand their needs",
      image: "/api/placeholder/200/200"
    }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Mayor Lisa Park",
      role: "City of Portland",
      content: "Green Future Initiative has transformed our city's approach to sustainability. Their community-centered model is revolutionary.",
      program: "Urban Greening Program"
    },
    {
      name: "Principal Robert Kim",
      role: "Lincoln High School",
      content: "Our students are more engaged and environmentally conscious thanks to their educational programs.",
      program: "Youth Environmental Education"
    },
    {
      name: "Farmer Maria Gonzalez",
      role: "Local Agriculture",
      content: "They helped our farm transition to sustainable practices while maintaining profitability.",
      program: "Sustainable Agriculture Project"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'programs', 'impact', 'team', 'get-involved'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 text-gray-800">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-200">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-green-600">{community.name}</div>
            
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'programs', 'impact', 'team', 'get-involved'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`transition-all duration-300 ${
                    activeSection === section
                      ? 'text-green-600 font-semibold'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}
                </a>
              ))}
            </div>

            <button 
              className="md:hidden text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 space-y-2 bg-white p-4 rounded-lg border border-gray-200">
              {['home', 'about', 'programs', 'impact', 'team', 'get-involved'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className="block py-2 px-4 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-6 text-center">
          <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full flex items-center justify-center text-white text-4xl">
            🌍
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800">
            {community.name}
          </h1>
          
          <p className="text-xl md:text-2xl text-green-600 mb-8 font-semibold max-w-3xl mx-auto">
            {community.tagline}
          </p>

          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            {community.mission}
          </p>

          {/* Impact Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
            {impactStats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-green-100">
                <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
                <div className="text-green-500 mt-2 text-xl">{stat.icon}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#get-involved" 
              className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Get Involved
            </a>
            <a 
              href="#programs" 
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:border-green-600 hover:text-green-600 transition-colors font-semibold"
            >
              Our Programs
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Our Story</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Founded in {community.established}, {community.name} began as a small group of environmental enthusiasts 
                  concerned about urban sustainability. Today, we've grown into a regional leader in community-based 
                  environmental action.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-xl">
                      🎯
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">Our Mission</h3>
                      <p className="text-gray-600">{community.mission}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-xl">
                      🔭
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">Our Vision</h3>
                      <p className="text-gray-600">{community.vision}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-6">Community Impact</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-green-400">
                    <span>Communities Transformed</span>
                    <span className="font-bold">50+</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-green-400">
                    <span>Educational Programs</span>
                    <span className="font-bold">25+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Partnerships Formed</span>
                    <span className="font-bold">100+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Our Programs</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((program) => (
              <div key={program.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                <div className="h-48 bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                  <div className="text-center text-green-600">
                    <div className="text-4xl mb-2">🌱</div>
                    <div className="text-sm">Program Image</div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{program.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      program.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {program.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {program.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Impact</h4>
                    <p className="text-green-600 text-sm">{program.impact}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Partners</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.partners.map((partner, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {partner}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Our Team</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full flex items-center justify-center text-white text-2xl">
                  👤
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-green-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="impact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Community Voices</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                <div className="text-green-600 text-4xl mb-4">"</div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {testimonial.content}
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <div className="font-semibold text-gray-800">{testimonial.name}</div>
                  <div className="text-gray-500 text-sm">{testimonial.role}</div>
                  <div className="text-green-600 text-sm font-medium mt-1">{testimonial.program}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section id="get-involved" className="py-20 bg-gradient-to-br from-green-500 to-emerald-500 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Community</h2>
            <p className="text-xl mb-12 text-green-100">
              Together, we can create a sustainable future for all
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-bold mb-4">Volunteer</h3>
                <p className="text-green-100 mb-6">Join our community projects and make a direct impact</p>
                <button className="w-full bg-white text-green-600 py-3 rounded-lg hover:bg-green-50 transition-colors font-semibold">
                  Sign Up
                </button>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">💚</div>
                <h3 className="text-xl font-bold mb-4">Donate</h3>
                <p className="text-green-100 mb-6">Support our programs and help us scale our impact</p>
                <button className="w-full bg-white text-green-600 py-3 rounded-lg hover:bg-green-50 transition-colors font-semibold">
                  Donate Now
                </button>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="text-xl font-bold mb-4">Partner</h3>
                <p className="text-green-100 mb-6">Collaborate with us on community initiatives</p>
                <button className="w-full bg-white text-green-600 py-3 rounded-lg hover:bg-green-50 transition-colors font-semibold">
                  Contact Us
                </button>
              </div>
            </div>

            <div className="mt-12 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-left">
              <h3 className="text-2xl font-bold mb-6">Stay Connected</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold mb-4">Contact Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span>📧</span>
                      <span>{community.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>📱</span>
                      <span>{community.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>🌐</span>
                      <span>{community.website}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>📍</span>
                      <span>{community.location}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Newsletter Signup</h4>
                  <div className="flex gap-2">
                    <input 
                      type="email" 
                      placeholder="Your email"
                      className="flex-1 bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-green-200 focus:outline-none focus:border-white"
                    />
                    <button className="bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 transition-colors font-semibold">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-xl font-bold text-green-400 mb-4">{community.name}</div>
              <p className="text-gray-400 text-sm">{community.mission}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <a href="#home" className="block hover:text-white transition-colors">Home</a>
                <a href="#programs" className="block hover:text-white transition-colors">Programs</a>
                <a href="#impact" className="block hover:text-white transition-colors">Impact</a>
                <a href="#get-involved" className="block hover:text-white transition-colors">Get Involved</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div>{community.email}</div>
                <div>{community.phone}</div>
                <div>{community.location}</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                  <a key={social} href="#" className="text-gray-400 hover:text-white transition-colors">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} {community.name}. All rights reserved. A 501(c)(3) non-profit organization.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}