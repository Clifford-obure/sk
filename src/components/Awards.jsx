import React from "react";
import { motion } from "framer-motion";
import { FaTrophy, FaCertificate, FaAward, FaMedal } from "react-icons/fa";

const Awards = () => {
  const awards = [
    {
      year: "2011",
      title: "BEST MALE ORALIST",
      organization: "Kenya School of Law",
      icon: FaTrophy,
      category: "Academic Excellence",
    },
    {
      year: "2012",
      title: "CERTIFICATE OF PARTICIPATION",
      organization:
        "Philip C. Jessup International Moot Court Competition, Washington D.C",
      icon: FaCertificate,
      category: "International Recognition",
    },
    {
      year: "2012",
      title: "POST GRADUATE DIPLOMA IN LAW",
      organization: "Kenya School of Law",
      icon: FaCertificate,
      category: "Academic Achievement",
    },
    {
      year: "2012",
      title: "Certificate of Participation",
      organization: "Philip C. Jessup International Moot Court, Nairobi Kenya",
      icon: FaCertificate,
      category: "National Recognition",
    },
    {
      year: "2016",
      title: "CERTIFICATE OF ACHIEVEMENT",
      organization: "INsight, School of Leaders, Level 123",
      icon: FaAward,
      category: "Leadership Development",
    },
    {
      year: "2018",
      title:
        "CERTIFICATION IN EXECUTIVE EDUCATION ADVANCED ENTREPRENEURSHIP PROGRAM",
      organization: "Strathmore Business School",
      icon: FaCertificate,
      category: "Professional Development",
    },
    {
      year: "2021",
      title: "HIGHEST NUMBER OF VISITORS",
      organization: "BNI",
      icon: FaMedal,
      category: "Networking Excellence",
    },
    {
      year: "2021",
      title: "Certificate for Most 1-2-1s",
      organization: "BNI",
      icon: FaMedal,
      category: "Networking Excellence",
    },
  ];

  const physicalAwards = [
    {
      title: "BEST MALE ORALIST",
      organization: "Kenya School of Law",
      type: "Golden Cup Trophy",
    },
    {
      title: "TOP NETWORKER AWARD",
      organization: "BNI Sunrise Chapter",
      type: "Abstract Golden Trophy",
    },
    {
      title: "BNI East Africa Convention Award",
      organization: "BNI Nairobi",
      type: "Red Rectangular Plaque",
      description: "Highest number of 1 to 1s",
    },
    {
      title: "BNI East Africa Convention Award",
      organization: "BNI Nairobi",
      type: "Red Rectangular Plaque",
      description: "Highest number of Visitors",
    },
  ];

  return (
    <section id="awards" className="section-padding relative">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Awards & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Recognition of excellence and outstanding contributions to the legal
            profession and community.
          </p>
        </motion.div>

        {/* Awards Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold mb-8 gradient-text text-center">
            Timeline of Achievements
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="p-6 bg-dark-800/50 rounded-2xl border border-gray-700 hover:border-primary-500/50 transition-all duration-300 relative overflow-hidden"
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-primary-500 to-transparent rounded-full"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 bg-gradient-to-br from-secondary-500 to-transparent rounded-full"></div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                      <award.icon className="text-white text-xl" />
                    </div>
                    <span className="text-primary-400 font-bold text-lg">
                      {award.year}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">
                    {award.title}
                  </h4>
                  <p className="text-primary-400 font-semibold mb-2">
                    {award.organization}
                  </p>
                  <span className="inline-block px-3 py-1 bg-primary-500/20 text-primary-400 text-xs rounded-full">
                    {award.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Physical Awards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold mb-8 gradient-text text-center">
            Physical Awards & Trophies
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {physicalAwards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 rounded-2xl border border-primary-500/30 relative overflow-hidden"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaTrophy className="text-white text-2xl" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-white mb-2">
                      {award.title}
                    </h4>
                    <p className="text-primary-400 font-semibold mb-2">
                      {award.organization}
                    </p>
                    <p className="text-gray-300 mb-2">{award.type}</p>
                    {award.description && (
                      <p className="text-gray-400 text-sm">
                        {award.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievement Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="p-8 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-2xl border border-primary-500/30">
            <h3 className="text-2xl font-bold mb-6 gradient-text">
              Achievement Summary
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">8+</div>
                <div className="text-gray-300">Major Awards</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">4</div>
                <div className="text-gray-300">Physical Trophies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">10+</div>
                <div className="text-gray-300">Years of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">
                  100%
                </div>
                <div className="text-gray-300">Commitment</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Awards;
