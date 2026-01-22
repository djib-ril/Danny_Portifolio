import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Award, ChefHat, Trophy, Mail, Phone, MapPin, Github, Linkedin, Instagram } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
          <nav className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ChefHat className="w-8 h-8 text-blue-600" />
                <span className="font-bold text-xl">Hagenimana Danny</span>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-8">
                <button onClick={() => scrollToSection('about')} className="hover:text-blue-600 transition-colors">About</button>
                <button onClick={() => scrollToSection('skills')} className="hover:text-blue-600 transition-colors">Skills</button>
                <button onClick={() => scrollToSection('achievements')} className="hover:text-blue-600 transition-colors">Achievements</button>
                <button onClick={() => scrollToSection('certificates')} className="hover:text-blue-600 transition-colors">Certificates</button>
                <button onClick={() => scrollToSection('gallery')} className="hover:text-blue-600 transition-colors">Gallery</button>
                <button onClick={() => scrollToSection('contact')} className="hover:text-blue-600 transition-colors">Contact</button>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Toggle theme"
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden flex items-center gap-2">
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800"
                  aria-label="Toggle theme"
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800"
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden mt-4 py-4 border-t border-gray-200 dark:border-gray-800">
                <div className="flex flex-col gap-4">
                  <button onClick={() => scrollToSection('about')} className="text-left hover:text-blue-600 transition-colors">About</button>
                  <button onClick={() => scrollToSection('skills')} className="text-left hover:text-blue-600 transition-colors">Skills</button>
                  <button onClick={() => scrollToSection('achievements')} className="text-left hover:text-blue-600 transition-colors">Achievements</button>
                  <button onClick={() => scrollToSection('certificates')} className="text-left hover:text-blue-600 transition-colors">Certificates</button>
                  <button onClick={() => scrollToSection('gallery')} className="text-left hover:text-blue-600 transition-colors">Gallery</button>
                  <button onClick={() => scrollToSection('contact')} className="text-left hover:text-blue-600 transition-colors">Contact</button>
                </div>
              </div>
            )}
          </nav>
        </header>

        {/* Hero Section */}
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl md:text-6xl mb-4">
                  Hi, I'm <span className="text-blue-600">Hagenimana Danny</span>
                </h1>
                <h2 className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mb-6">
                  Aspiring Professional Chef
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl">
                  Culinary Arts student passionate about creating exceptional dining experiences. 
                  On a journey to become the best professional chef, mastering the art of cooking 
                  and bringing joy through food.
                </p>
                <div className="flex gap-4 justify-center md:justify-start">
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Get in Touch
                  </button>
                  <button
                    onClick={() => scrollToSection('achievements')}
                    className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    View Work
                  </button>
                </div>
              </div>
              <div className="flex-1 max-w-md">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1747406394855-1b7e6674a017?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY2hlZiUyMGNvb2tpbmd8ZW58MXx8fHwxNzY3MzU2MDYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Hagenimana Danny - Culinary Artist"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl text-center mb-12">
              About <span className="text-blue-600">Me</span>
            </h2>
            <div className="max-w-4xl mx-auto">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 md:p-12">
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                  I'm Hagenimana Danny, a dedicated Culinary Arts student with a deep passion for the 
                  culinary world. My journey in cooking started with a love for bringing people together 
                  through delicious food and has evolved into a commitment to becoming a world-class 
                  professional chef.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                  Currently pursuing my culinary education, I'm constantly exploring new techniques, 
                  flavors, and presentations. I believe in the power of food to tell stories, celebrate 
                  cultures, and create memorable experiences. My focus is on mastering both traditional 
                  and contemporary cooking methods while developing my unique culinary voice.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  My goal is not just to cook great food, but to inspire others through my creations 
                  and contribute to the culinary world by blending innovation with tradition.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl text-center mb-12">
              Culinary <span className="text-blue-600">Skills</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                { skill: 'Food Preparation', level: 90 },
                { skill: 'Menu Planning', level: 85 },
                { skill: 'Baking & Pastry', level: 80 },
                { skill: 'Culinary Techniques', level: 88 },
                { skill: 'Food Safety & Hygiene', level: 95 },
                { skill: 'Plating & Presentation', level: 87 },
                { skill: 'International Cuisine', level: 82 },
                { skill: 'Kitchen Management', level: 78 },
                { skill: 'Recipe Development', level: 83 }
              ].map((item, index) => (
                <div key={index} className="bg-white dark:bg-gray-900 rounded-xl p-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold">{item.skill}</h3>
                    <span className="text-blue-600">{item.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div
                      className="bg-blue-600 h-3 rounded-full transition-all duration-1000"
                      style={{ width: `${item.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl text-center mb-12">
              My <span className="text-blue-600">Achievements</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  icon: <Trophy className="w-12 h-12 text-blue-600" />,
                  title: 'Best Student Chef 2024',
                  description: 'Recognized for outstanding culinary excellence in annual competition'
                },
                {
                  icon: <Award className="w-12 h-12 text-blue-600" />,
                  title: 'Regional Cooking Competition',
                  description: 'First place in regional culinary arts student competition'
                },
                {
                  icon: <ChefHat className="w-12 h-12 text-blue-600" />,
                  title: 'Internship at 5-Star Hotel',
                  description: 'Completed intensive training program at prestigious establishment'
                },
                {
                  icon: <Trophy className="w-12 h-12 text-blue-600" />,
                  title: 'Innovation in African Cuisine',
                  description: 'Award for creative fusion of traditional African flavors'
                },
                {
                  icon: <Award className="w-12 h-12 text-blue-600" />,
                  title: 'Food Safety Certification',
                  description: 'Advanced certification in food safety and sanitation practices'
                },
                {
                  icon: <ChefHat className="w-12 h-12 text-blue-600" />,
                  title: 'Culinary Arts Excellence',
                  description: 'Consistent top performer in culinary arts program'
                }
              ].map((achievement, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700"
                >
                  <div className="mb-4">{achievement.icon}</div>
                  <h3 className="text-xl mb-3">{achievement.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certificates Section */}
        <section id="certificates" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl text-center mb-12">
              Certificates & <span className="text-blue-600">Qualifications</span>
            </h2>
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: 'Culinary Arts Diploma',
                    institution: 'Professional Culinary Institute',
                    year: '2024',
                    description: 'Comprehensive program covering all aspects of professional cooking'
                  },
                  {
                    title: 'Advanced Pastry Techniques',
                    institution: 'International Baking Academy',
                    year: '2023',
                    description: 'Specialized training in pastry, desserts, and baking'
                  },
                  {
                    title: 'Food Safety Manager Certification',
                    institution: 'National Food Safety Board',
                    year: '2023',
                    description: 'Professional certification in food safety and hygiene standards'
                  },
                  {
                    title: 'International Cuisine Masterclass',
                    institution: 'Global Chef Institute',
                    year: '2024',
                    description: 'Training in diverse international cooking techniques and cuisines'
                  },
                  {
                    title: 'Kitchen Management Certificate',
                    institution: 'Hospitality Management School',
                    year: '2023',
                    description: 'Leadership and management skills for professional kitchens'
                  },
                  {
                    title: 'Nutrition & Menu Planning',
                    institution: 'Culinary Nutrition Institute',
                    year: '2024',
                    description: 'Understanding nutrition and creating balanced, healthy menus'
                  }
                ].map((cert, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-gray-900 rounded-xl p-6 border-l-4 border-blue-600 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-semibold flex-1">{cert.title}</h3>
                      <span className="text-blue-600 font-semibold text-sm">{cert.year}</span>
                    </div>
                    <p className="text-blue-600 mb-3">{cert.institution}</p>
                    <p className="text-gray-600 dark:text-gray-400">{cert.description}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 text-center">
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 inline-block">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1642864071681-e25dfd8e565f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY2VydGlmaWNhdGUlMjBkaXBsb21hfGVufDF8fHx8MTc2NzM1NjA2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Professional Certificates"
                    className="max-w-full md:max-w-2xl rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl text-center mb-12">
              Culinary <span className="text-blue-600">Portfolio</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                {
                  src: 'https://images.unsplash.com/photo-1665332561290-cc6757172890?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY3Vpc2luZSUyMGZvb2R8ZW58MXx8fHwxNzY3MzU2MDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                  title: 'African Cuisine Specialty'
                },
                {
                  src: 'https://images.unsplash.com/photo-1512149519538-136d1b8c574a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBraXRjaGVuJTIwY29va2luZ3xlbnwxfHx8fDE3NjczNTYwNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                  title: 'Professional Kitchen Work'
                },
                {
                  src: 'https://images.unsplash.com/photo-1762994576926-b8268190a2c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWxpbmFyeSUyMGFydHMlMjBzdHVkZW50fGVufDF8fHx8MTc2NzM1NjA2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                  title: 'Culinary Arts Training'
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
                >
                  <ImageWithFallback
                    src={item.src}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                    <p className="text-white p-4">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl text-center mb-12">
              Get in <span className="text-blue-600">Touch</span>
            </h2>
            <div className="max-w-4xl mx-auto">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 md:p-12 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <Mail className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-gray-600 dark:text-gray-400">danny.hagenimana@email.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <Phone className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-gray-600 dark:text-gray-400">+250 XXX XXX XXX</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <MapPin className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Location</h3>
                      <p className="text-gray-600 dark:text-gray-400">Kigali, Rwanda</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <ChefHat className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Availability</h3>
                      <p className="text-gray-600 dark:text-gray-400">Open to opportunities</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
                  <h3 className="text-xl mb-4 text-center">Connect with me</h3>
                  <div className="flex justify-center gap-6">
                    <a
                      href="#"
                      className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-6 h-6" />
                    </a>
                    <a
                      href="#"
                      className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-6 h-6" />
                    </a>
                    <a
                      href="#"
                      className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                      aria-label="GitHub"
                    >
                      <Github className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 bg-gray-900 text-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <ChefHat className="w-6 h-6 text-blue-600" />
                <span>Hagenimana Danny - Culinary Artist</span>
              </div>
              <p className="text-gray-400">© 2026 All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
