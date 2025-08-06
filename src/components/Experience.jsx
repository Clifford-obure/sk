import React from "react";
import { motion } from "framer-motion";
import { FaBuilding, FaUsers, FaAward, FaGraduationCap } from "react-icons/fa";
import officeImage1 from "../assets/sk15inoffice.jpg";
import officeImage2 from "../assets/sk16inoffice.jpg";

const Experience = () => {
  const workHistory = [
    {
      position: "Managing Partner",
      company: "Kamuti Waweru & Company Advocates",
      period: "Present",
      description:
        "Leading the firm with strategic vision and managing all aspects of legal practice.",
      icon: FaBuilding,
    },
    {
      position: "Partner",
      company: "Muraguri Muigai Waweru and Company Advocates",
      period: "2018 - 2022",
      description:
        "Collaborated on complex legal cases and provided expert counsel to clients.",
      icon: FaBuilding,
    },
    {
      position: "Associate",
      company: "Kange the and Company Advocates",
      period: "2015 - 2018",
      description:
        "Handled various legal matters and gained extensive courtroom experience.",
      icon: FaBuilding,
    },
  ];

  const leadershipPositions = [
    {
      title: "Co-Founder",
      organization: "Kenya Synergies",
      description: "Leading strategic initiatives and business development.",
      icon: FaUsers,
    },
    {
      title: "Co-ordinator",
      organization: "K.S Groups",
      description: "Coordinating group activities and managing team dynamics.",
      icon: FaUsers,
    },
    {
      title: "President",
      organization: "BNI - ApnP Chapter",
      period: "Mar 2020 - Sep 2020",
      description:
        "2 TIME PRESIDENT - Led the chapter to unprecedented growth.",
      icon: FaAward,
    },
  ];

  const professionalMemberships = [
    "Law Society of Kenya",
    "East African Law Society of Kenya",
  ];

  const boardMemberships = [
    "Kamuti Waweru and Company Advocates",
    "Cuda Security and Logistics Services Ltd",
    "Made in Kenya Alpha Omega Services Ltd",
    "Mali Two Five Four",
  ];

  return (
    <section id="experience" className="py-20 relative">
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
            Professional Experience
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A distinguished career marked by leadership, expertise, and
            unwavering commitment to legal excellence as an individual
            practitioner.
          </p>
        </motion.div>

        {/* Work History */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold mb-8 gradient-text text-center">
            Work History
          </h3>
          <div className="space-y-8">
            {workHistory.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-6 p-6 bg-dark-800/50 rounded-2xl border border-gray-700 hover:border-primary-500/50 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <job.icon className="text-white text-xl" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white mb-2">
                    {job.position}
                  </h4>
                  <p className="text-primary-400 font-semibold mb-2">
                    {job.company}
                  </p>
                  <p className="text-gray-400 text-sm mb-2">{job.period}</p>
                  <p className="text-gray-300 text-sm">{job.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Leadership Positions */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold mb-8 gradient-text text-center">
            Leadership Positions
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {leadershipPositions.map((position, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-dark-800/30 rounded-xl border border-gray-700 hover:border-primary-500/50 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mb-4">
                  <position.icon className="text-white text-xl" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">
                  {position.title}
                </h4>
                <p className="text-primary-400 font-semibold mb-2">
                  {position.organization}
                </p>
                {position.period && (
                  <p className="text-gray-400 text-sm mb-2">
                    {position.period}
                  </p>
                )}
                <p className="text-gray-300 text-sm">{position.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Office Images Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold mb-8 gradient-text text-center">
            Professional Environment
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="w-full h-80 rounded-2xl border border-primary-500/30 relative overflow-hidden">
                <img
                  src={officeImage1}
                  alt="S.K Waweru in Office"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="w-full h-80 rounded-2xl border border-primary-500/30 relative overflow-hidden">
                <img
                  src={officeImage2}
                  alt="S.K Waweru Professional Setting"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Professional Memberships and Board Memberships */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Professional Memberships */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 gradient-text">
              Professional Memberships
            </h3>
            <div className="space-y-4">
              {professionalMemberships.map((membership, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 p-4 bg-dark-800/30 rounded-lg border border-gray-700 hover:border-primary-500/50 transition-all duration-300"
                >
                  <FaGraduationCap className="text-primary-400 flex-shrink-0" />
                  <span className="text-white font-medium">{membership}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Board Memberships */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 gradient-text">
              Board Memberships
            </h3>
            <div className="space-y-4">
              {boardMemberships.map((board, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 p-4 bg-dark-800/30 rounded-lg border border-gray-700 hover:border-primary-500/50 transition-all duration-300"
                >
                  <FaBuilding className="text-primary-400 flex-shrink-0" />
                  <span className="text-white font-medium">{board}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="p-8 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-2xl border border-primary-500/30">
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              Key Achievements
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">10+</div>
                <div className="text-gray-300">Years of Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">
                  Numerous
                </div>
                <div className="text-gray-300">Cases Handled</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">
                  Exceptional
                </div>
                <div className="text-gray-300">Success Rate</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
