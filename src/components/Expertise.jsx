import React from "react";
import { motion } from "framer-motion";
import {
  FaBalanceScale,
  FaGavel,
  FaHandshake,
  FaFileContract,
} from "react-icons/fa";
import expertiseVisual from "../assets/sk17inoffice.jpg";

const Expertise = () => {
  const expertiseAreas = [
    {
      icon: FaBalanceScale,
      title: "Commercial Litigation",
      description:
        "Specialized in complex commercial disputes, contract litigation, and corporate governance matters with a proven track record of successful outcomes.",
    },
    {
      icon: FaGavel,
      title: "Trial Advocacy",
      description:
        "Expert trial advocate with extensive experience in high-stakes litigation, criminal defense, and civil proceedings across various jurisdictions.",
    },
    {
      icon: FaHandshake,
      title: "Dispute Resolution",
      description:
        "Certified mediator and arbitrator specializing in alternative dispute resolution methods including mediation, arbitration, and negotiation.",
    },
    {
      icon: FaFileContract,
      title: "Corporate Law",
      description:
        "Comprehensive corporate legal services including mergers & acquisitions, corporate restructuring, and regulatory compliance.",
    },
  ];

  return (
    <section id="expertise" className="py-20 relative">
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
            Areas of Expertise
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Specialized legal services across multiple practice areas,
            delivering exceptional results through strategic thinking and
            innovative solutions.
          </p>
        </motion.div>

        {/* Expertise Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-6 bg-dark-800/50 rounded-2xl border border-gray-700 hover:border-primary-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-white to-transparent rounded-full"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 bg-gradient-to-br from-white to-transparent rounded-full"></div>

              <div className="relative z-10">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mb-4">
                  <area.icon className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-bold mb-3 gradient-text">
                  {area.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {area.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h3 className="text-2xl font-bold mb-6 gradient-text">
              Why Choose S.K Waweru?
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="text-white font-semibold mb-2">
                    Comprehensive Legal Solutions
                  </h4>
                  <p className="text-gray-300 text-sm">
                    S.K provides end-to-end legal services covering all aspects
                    of your legal needs with personalized attention.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="text-white font-semibold mb-2">
                    Extensive Experience
                  </h4>
                  <p className="text-gray-300 text-sm">
                    With over a decade of combined legal experience and
                    expertise, S.K brings deep knowledge to every case.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="text-white font-semibold mb-2">
                    Client-Focused Approach
                  </h4>
                  <p className="text-gray-300 text-sm">
                    S.K prioritizes your needs and works tirelessly to achieve
                    the best possible outcomes for every client.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Expertise visualization */}
            <div className="w-full h-80 rounded-2xl border border-primary-500/30 relative overflow-hidden">
              <img
                src={expertiseVisual}
                alt="Legal Expertise Visualization"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 w-16 h-16 bg-primary-500/20 rounded-full blur-xl"
            ></motion.div>
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 w-12 h-12 bg-secondary-500/20 rounded-full blur-xl"
            ></motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Expertise;
