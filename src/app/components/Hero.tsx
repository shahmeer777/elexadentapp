import React from 'react';
import { Button } from './Button';
import { ArrowRight, Play, Stethoscope, Shield, Award, Users } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  const floatAnimation = {
    y: [0, -15, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const stats = [
    { icon: Award, value: '15+', label: 'Years Experience' },
    { icon: Users, value: '500+', label: 'Happy Clients' },
    { icon: Shield, value: '98%', label: 'Satisfaction' }
  ];

  return (
    <section id="home" className="relative min-h-[700px] lg:min-h-[800px] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Base Gradient */}
        <div 
          className="absolute inset-0"
          style={{ 
            background: 'linear-gradient(135deg, #024a7a 0%, #0369A9 40%, #0369A9 60%, #0369A9 100%)'
          }}
        />
        
        {/* Animated Wave Pattern */}
        <motion.div 
          className="absolute inset-0 opacity-20"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'linear'
          }}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FC73C3' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Glowing Orbs */}
        <motion.div 
          className="absolute top-20 right-20 w-96 h-96 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FC73C3 0%, transparent 70%)' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-20 left-20 w-80 h-80 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #ffffff 0%, transparent 70%)' }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full"
            >
              <Stethoscope className="w-4 h-4 text-[#FC73C3]" />
              <span className="text-sm font-medium tracking-wide">
                Trusted by 500+ Dental Practices
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.div variants={itemVariants}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Innovating Care for a{' '}
                <span className="relative inline-block">
                  <span className="text-[#FC73C3]">Better Tomorrow</span>
                  <motion.svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 300 12"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                  >
                    <motion.path
                      d="M2 8C50 2 100 2 150 6C200 10 250 10 298 4"
                      stroke="#FC73C3"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </motion.svg>
                </span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-white/80 leading-relaxed max-w-xl">
                Elevating dental practices with cutting-edge equipment and technology. 
                From precision instruments to complete clinic solutions.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="group bg-[#FC73C3] hover:bg-[#d4277f] border-0 text-white px-8"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white/40 text-white hover:bg-white/10 backdrop-blur-sm px-8"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Our Services
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats Row */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-8 pt-4"
            >
              {stats.map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-[#FC73C3]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-white/60">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Featured Image/Visual */}
          <motion.div 
            className="relative hidden lg:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Main Image Container */}
            <motion.div 
              className="relative"
              animate={floatAnimation}
            >
              {/* Glow Effect Behind Image */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FC73C3]/30 to-[#0369A9]/30 rounded-3xl blur-2xl transform scale-110" />
              
              {/* Image Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <img
                  src="https://elexadent.com/wp-content/uploads/Untitled-design-21-1140x445.jpg"
                  alt="Modern Dental Equipment"
                  className="w-full h-[450px] object-cover"
                />
                {/* Gradient Overlay on Image */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0369A9]/80 via-transparent to-transparent" />
                
                {/* Floating Badge on Image */}
                <motion.div 
                  className="absolute bottom-6 left-6 right-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                >
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FC73C3] to-[#d4277f] flex items-center justify-center">
                        <Award className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Premium Quality</div>
                        <div className="text-xs text-gray-500">CE Certified Equipment</div>
                      </div>
                      <div className="ml-auto text-right">
                        <div className="text-2xl font-bold text-[#FC73C3]">4.9</div>
                        <div className="text-xs text-gray-400">★★★★★</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Floating Decorative Elements */}
              <motion.div 
                className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex items-center justify-center"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Shield className="w-10 h-10 text-white/80" />
              </motion.div>

              <motion.div 
                className="absolute -bottom-4 -left-4 px-4 py-2 bg-[#FC73C3] rounded-full text-white text-sm font-medium shadow-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                Free Shipping
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <motion.path
            d="M0 60C240 100 480 20 720 60C960 100 1200 20 1440 60V120H0V60Z"
            fill="white"
            fillOpacity="0.05"
            animate={{
              d: [
                "M0 60C240 100 480 20 720 60C960 100 1200 20 1440 60V120H0V60Z",
                "M0 60C240 20 480 100 720 60C960 20 1200 100 1440 60V120H0V60Z",
                "M0 60C240 100 480 20 720 60C960 100 1200 20 1440 60V120H0V60Z"
              ]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </div>
    </section>
  );
}

