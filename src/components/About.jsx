import React from "react";
import { motion } from "framer-motion";
import {
  FaBalanceScale,
  FaGraduationCap,
  FaAward,
  FaUsers,
  FaBriefcase,
} from "react-icons/fa";
import aboutProfile from "../assets/skbest2.jpg";

const About = () => {
  const stats = [
    { number: "10+", label: "Years Experience", icon: FaBriefcase },
    { number: "Numerous", label: "Cases Won", icon: FaAward },
    { number: "Countless", label: "Happy Clients", icon: FaUsers },
    { number: "Multiple", label: "Awards", icon: FaGraduationCap },
  ];

  const qualifications = [
    "Bachelor of Laws (LLB) - University of Nairobi",
    "Postgraduate Diploma in Law - Kenya School of Law",
    "Master of Laws (LLM) - University of London",
    "Certified Mediator - Chartered Institute of Arbitrators",
  ];

  const coreValues = ["Integrity", "Excellence", "Client Focus", "Innovation"];

  return (
    <section id="about" className="py-20 relative">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            About S.K Waweru
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A distinguished legal professional with over a decade of experience
            in trial advocacy and dispute resolution, specializing in complex
            commercial litigation and arbitration.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 gradient-text">
              Executive Profile
            </h3>
            <div className="space-y-4 text-gray-300">
              <p>
                S.K Waweru is the Managing Partner at Kamuti Waweru & Company
                Advocates, a leading law firm specializing in commercial law,
                dispute resolution, and corporate governance.
              </p>
              <p>
                With a proven track record of success in high-stakes litigation
                and complex commercial transactions, S.K has established himself
                as a trusted advisor to major corporations, financial
                institutions, and government entities.
              </p>
              <p>
                His expertise spans across multiple practice areas including
                commercial litigation, arbitration, corporate law, and
                regulatory compliance, making him a versatile legal professional
                capable of handling diverse legal challenges.
              </p>
            </div>

            {/* Qualifications */}
            <div className="mt-8">
              <h4 className="text-xl font-semibold mb-4 gradient-text">
                Qualifications
              </h4>
              <ul className="space-y-2">
                {qualifications.map((qualification, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3 text-gray-300"
                  >
                    <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0"></div>
                    <span>{qualification}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Content - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-full"
          >
            <div className="relative h-full">
              {/* Professional image */}
              <div className="w-full h-full min-h-[400px] rounded-2xl border border-primary-500/30 relative overflow-hidden bg-dark-800/50">
                <img
                  src={aboutProfile}
                  alt="S.K Waweru - About"
                  className="w-full h-full object-cover rounded-2xl"
                  style={{
                    objectPosition: "center",
                    width: "100%",
                    height: "100%",
                  }}
                />
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-primary-500/20 rounded-full blur-xl"
              ></motion.div>
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-secondary-500/20 rounded-full blur-xl"
              ></motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-dark-800/50 rounded-xl border border-gray-700 hover:border-primary-500/50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-white text-xl" />
              </div>
              <div className="text-3xl font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-8 gradient-text">Core Values</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-4 bg-dark-800/30 rounded-lg border border-gray-700 hover:border-primary-500/50 transition-all duration-300"
              >
                <span className="text-white font-semibold">{value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
