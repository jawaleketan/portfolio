'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function Resume() {
  const [activeSection, setActiveSection] = useState('summary');
  const [isScrolled, setIsScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const experiences = [
    {
      title: "Data analyst Intern",
      company: "Internship Studio",
      location: "Mumbai, India",
      period: "June 2025 - August 2025",
      description: [
        "Analyzed sales trends of an e-commerce company and derive meaningful insights",
        "Performed customer segmentation to identify key customer groups",
        "Used statistical and visualization techniques to present findings",
        "Built a sales forecast model based on historical data",
        "Provided business recommendations to improve revenue and customer retention"
      ]
    },
    {
      title: "SEO Executive",
      company: "AGR Technologies",
      location: "Mumbai, India",
      period: "August 2024 - December 2024",
      description: [
        "Designed competitive SEO strategies aligned with client business objectives",
        "Optimized website architecture and content for high-value keyword rankings",
        "Developed link-building strategies improving domain authority by 35%",
        "Generated performance reports using Google Analytics with actionable insights"
      ]
    },
    {
      title: "Senior SEO Executive",
      company: "IOTAP Inc.",
      location: "Mumbai, India",
      period: "May 2018 - June 2024",
      description: [
        "Increased organic traffic by 250% for Work365apps.com through comprehensive SEO",
        "Managed Google AdWords campaigns achieving 45% ROI improvement",
        "Spearheaded video marketing initiatives and ClickDimensions email campaigns",
        "Executed social media strategies increasing engagement by 60% across platforms"
      ]
    },
    {
      title: "Digital Marketing Manager",
      company: "Aimax Provider",
      location: "Mumbai, India",
      period: "April 2017 - April 2018",
      description: [
        "Boosted Linkcue.com's organic traffic by 200% through SEO optimization",
        "Improved Google AdWords ROI by 30% via targeted campaign management",
        "Enhanced social media engagement metrics by 45% through platform optimization"
      ]
    },
    {
      title: "Digital Marketing Executive",
      company: "Shubh TV",
      location: "Mumbai, India",
      period: "July 2016 - February 2017",
      description: [
        "Increased ROI through Facebook advertising optimization"
      ]
    },
    {
      title: "SEO Executive",
      company: "Wian Tech",
      location: "Mumbai, India",
      period: "January 2015 - July 2016",
      description: [
        "Executed seasonal AdWords campaigns boosting Diwali sales inquiries by 40%"
      ]
    },
    {
      title: "SEO Intern",
      company: "The Brand Saloon",
      location: "Mumbai, India",
      period: "July 2013 - January 2014",
      description: []
    }
  ];

  const skills = [
    { name: "SEO", level: "Expert", category: "marketing" },
    { name: "Link Building", level: "Expert", category: "marketing" },
    { name: "Content marketing", level: "Experienced", category: "marketing" },
    { name: "Social media marketing", level: "Experienced", category: "marketing" },
    { name: "Digital advertising", level: "Experienced", category: "marketing" },
    { name: "PPC", level: "Experienced", category: "marketing" },
    { name: "Email marketing", level: "Experienced", category: "marketing" },
    { name: "Google Analytics", level: "Experienced", category: "marketing" },
    { name: "Lead generation", level: "Experienced", category: "marketing" },
    { name: "Copywriting", level: "Skillful", category: "marketing" },
    { name: "Data analysis", level: "Skillful", category: "technical" },
    { name: "Video editing", level: "Skillful", category: "creative" },
    { name: "Prompt Engineering", level: "Experienced", category: "technical" }
  ];

  const education = [
    {
      degree: "Master of Business Administration",
      institution: "University of Mumbai",
      period: "2011 - 2013",
      location: "Mumbai, India"
    },
    {
      degree: "Bachelor of Engineering",
      institution: "University of Mumbai",
      period: "2005 - 2010",
      location: "Mumbai, India"
    }
  ];

  const languages = [
    { name: "English", level: "Fluent" },
    { name: "Marathi", level: "Native" },
    { name: "Hindi", level: "Fluent" }
  ];

  const getSkillColor = (level: string) => {
    switch (level) {
      case "Expert": return "from-green-400 to-green-600";
      case "Experienced": return "from-blue-400 to-blue-600";
      case "Skillful": return "from-purple-400 to-purple-600";
      default: return "from-gray-400 to-gray-600";
    }
  };

  const getSkillBgColor = (level: string) => {
    switch (level) {
      case "Expert": return "bg-green-500";
      case "Experienced": return "bg-blue-500";
      case "Skillful": return "bg-purple-500";
      default: return "bg-gray-500";
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Ketan_Jawale_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm z-50 transition-all duration-300 ${isScrolled ? 'shadow-lg dark:shadow-gray-800' : ''}`}>
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              KJ
            </motion.div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex space-x-6">
                {['summary', 'experience', 'skills', 'education', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`px-3 py-2 rounded-lg transition-all duration-300 ${
                      activeSection === item 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  onClick={() => setDarkMode(!darkMode)}
                  variant="outline"
                  size="sm"
                  className="p-2"
                >
                  {darkMode ? '☀️' : '🌙'}
                </Button>
                <Button
                  onClick={downloadResume}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                >
                  Download CV
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/5 dark:to-purple-500/5"></div>
        <div className="relative max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 cursor-pointer border-4 border-white dark:border-gray-800"
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src="/profile.jpg" 
                alt="Ketan Jawale" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
            >
              Ketan Jawale
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6"
            >
              Digital Marketing & Data Analysis Professional
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4 text-gray-600 dark:text-gray-400"
            >
              <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-800/50 px-4 py-2 rounded-full backdrop-blur-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 9137405593
              </div>
              <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-800/50 px-4 py-2 rounded-full backdrop-blur-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                jawale.ketan@gmail.com
              </div>
              <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-800/50 px-4 py-2 rounded-full backdrop-blur-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Mumbai, India
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Professional Summary */}
      <section id="summary" className="py-12 px-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              Professional Summary
            </motion.h2>
            <Card className="bg-white/80 dark:bg-gray-800/80 shadow-xl border-0 backdrop-blur-sm">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                  Results-driven marketing professional with 12+ years of experience in digital marketing, 
                  now expanding expertise into data analytics. Proven ability to optimize website traffic, 
                  boost eCommerce sales, and implement data-driven marketing campaigns. Combines advanced 
                  digital marketing skills (SEO, PPC, social media) with newly acquired data analysis 
                  capabilities using Python, SQL, and AI techniques. Proficient in leveraging tools like 
                  SEMrush, Google Analytics, Tableau, and Power BI for cross-functional insights.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['Digital Marketing', 'SEO', 'Data Analysis', 'PPC', 'Social Media', 'AI/ML'].map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              Experience
            </motion.h2>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="group"
                >
                  <Card className="bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {exp.title}
                          </h3>
                          <p className="text-blue-600 dark:text-blue-400 font-medium">{exp.company}</p>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">{exp.location}</p>
                        </div>
                        <div className="mt-2 md:mt-0">
                          <Badge variant="outline" className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800">
                            {exp.period}
                          </Badge>
                        </div>
                      </div>
                      {exp.description.length > 0 && (
                        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                          {exp.description.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start group/item">
                              <span className="text-blue-500 mr-2 mt-1 group-hover/item:scale-125 transition-transform">•</span>
                              <span className="group-hover/item:text-gray-900 dark:group-hover/item:text-white transition-colors">{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-12 px-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              Skills
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  onHoverStart={() => setHoveredSkill(skill.name)}
                  onHoverEnd={() => setHoveredSkill(null)}
                >
                  <Card className={`h-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 border-0 overflow-hidden ${
                    hoveredSkill === skill.name ? 'ring-2 ring-blue-500' : ''
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-semibold text-gray-800 dark:text-gray-200">{skill.name}</span>
                        <Badge 
                          className={`bg-gradient-to-r ${getSkillColor(skill.level)} text-white border-0`}
                        >
                          {skill.level}
                        </Badge>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                        <motion.div 
                          className={`h-full rounded-full bg-gradient-to-r ${getSkillColor(skill.level)}`}
                          initial={{ width: 0 }}
                          animate={{ 
                            width: skill.level === 'Expert' ? '100%' : 
                                   skill.level === 'Experienced' ? '75%' : '50%' 
                          }}
                          transition={{ duration: 1, delay: 0.1 * index }}
                        />
                      </div>
                      <div className="mt-2">
                        <Badge variant="outline" className="text-xs">
                          {skill.category}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              Education
            </motion.h2>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -2 }}
                >
                  <Card className="bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 border-0 overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-1">{edu.degree}</h3>
                          <p className="text-blue-600 dark:text-blue-400 font-medium">{edu.institution}</p>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">{edu.location}</p>
                        </div>
                        <div className="mt-2 md:mt-0">
                          <Badge variant="outline" className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800">
                            {edu.period}
                          </Badge>
                        </div>
                      </div>
                      <Separator className="my-4" />
                      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                        <span>🎓 Academic Excellence</span>
                        <span>📚 Continuous Learning</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Languages & Contact */}
      <section id="contact" className="py-12 px-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              Languages & Contact
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div variants={itemVariants}>
                <Card className="bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 border-0 h-full">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Languages</h3>
                    <div className="space-y-4">
                      {languages.map((lang, index) => (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: 0.1 * index }}
                          className="flex justify-between items-center p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                        >
                          <span className="font-medium text-gray-800 dark:text-gray-200">{lang.name}</span>
                          <Badge 
                            variant="outline" 
                            className={
                              lang.level === 'Native' ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800' :
                              'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                            }
                          >
                            {lang.level}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Card className="bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 border-0 h-full">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Connect With Me</h3>
                    <div className="space-y-4">
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">💼 LinkedIn:</span>
                        <a href="https://linkedin.com/in/ketanjawale" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                          ketanjawale
                        </a>
                      </motion.div>
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">🌐 Portfolio:</span>
                        <a href="https://infy.uk" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                          infy.uk
                        </a>
                      </motion.div>
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">📧 Email:</span>
                        <a href="mailto:jawale.ketan@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                          jawale.ketan@gmail.com
                        </a>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-xl mb-2 font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
            >
              Ketan Jawale
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="text-gray-400 mb-6"
            >
              Digital Marketing & Data Analysis Professional
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="mt-4 flex justify-center space-x-6"
            >
              <motion.a 
                href="https://linkedin.com/in/ketanjawale" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </motion.a>
              <motion.a 
                href="https://github.com/ketanjawale" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-green-400 transition-colors"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </motion.a>
              <motion.a 
                href="mailto:jawale.ketan@gmail.com" 
                className="text-gray-400 hover:text-red-400 transition-colors"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </motion.a>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="mt-6 pt-6 border-t border-gray-800"
            >
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} Ketan Jawale. All rights reserved.
              </p>
              <p className="text-xs text-gray-600 mt-2">
                Built with Next.js, TypeScript, and Tailwind CSS
              </p>
            </motion.div>
          </motion.div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: isScrolled ? 1 : 0, scale: isScrolled ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-8 right-8 z-40"
      >
        <motion.button
          onClick={() => scrollToSection('summary')}
          className="w-14 h-14 rounded-full overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border-2 border-white dark:border-gray-800"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <img 
            src="/profile.jpg" 
            alt="Ketan Jawale" 
            className="w-full h-full object-cover"
          />
        </motion.button>
      </motion.div>
    </div>
  );
}