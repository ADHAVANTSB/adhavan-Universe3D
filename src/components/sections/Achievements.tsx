import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { SectionWrapper } from "../../hoc";
import { fadeIn, textVariant } from "../../utils/motion";
import { styles } from "../../constants/styles";

const stats = [
  { value: "2+", label: "Years Experience", icon: "💼", link: "https://www.linkedin.com/in/adhavan-tsb" },
  { value: "7", label: "Projects Delivered", icon: "🚀", link: "https://github.com/ADHAVANTSB" },
  { value: "2", label: "Companies", icon: "🏢", link: "https://www.linkedin.com/in/adhavan-tsb" },
  { value: "15+", label: "Technologies", icon: "⚙️", link: "https://github.com/ADHAVANTSB" },
];

const achievements = [
  {
    title: "Enterprise Healthcare Platform",
    description: "Building Carrington, a patient appointment booking system at TechStar Group using Angular, .NET 8, SQL Server and Azure.",
    icon: "🏥",
    link: "https://www.linkedin.com/in/adhavan-tsb",
  },
  {
    title: "AI Document Processing",
    description:
      "Built a Document Extraction API with Python, FastAPI and Azure Form Recognizer to extract structured data from business documents.",
    icon: "📄",
    link: "https://github.com/ADHAVANTSB",
  },
  {
    title: "Bilingual Voice Assistant",
    description: "Developed Aval, a Tamil and English voice assistant that listens, understands and responds naturally.",
    icon: "🎙️",
    link: "https://github.com/ADHAVANTSB/aval-speak-listen-do",
  },
  {
    title: "Cloud-Native Delivery",
    description:
      "Hands-on with Azure Functions, Blob Storage, Azure SQL and App Services for scalable, cloud-hosted applications.",
    icon: "☁️",
    link: "https://github.com/ADHAVANTSB",
  },
  {
    title: "Business Intelligence & Power Platform",
    description:
      "Built Power BI reporting and Power Apps/Power Automate solutions for internal enterprise workflows.",
    icon: "📊",
    link: "https://www.linkedin.com/in/adhavan-tsb",
  },
  {
    title: "Full Stack .NET Engineering",
    description:
      "2+ years across C#, ASP.NET Core, .NET 8, EF Core, REST APIs, Angular, TypeScript and SQL Server.",
    icon: "💻",
    link: "https://github.com/ADHAVANTSB",
  },
];

const Achievements = () => {
  return (
    <div className="relative">
      <div className="css-particles css-particles-violet" />
      <div className="relative z-10">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I have accomplished</p>
        <h2 className={styles.sectionHeadText}>Achievements.</h2>
      </motion.div>

      {/* Stats Grid */}
      <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
        {stats.map((stat, index) => (
          <a
            key={stat.label}
            href={stat.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Tilt
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              glareEnable
              glareColor="#915EFF"
              glareMaxOpacity={0.1}
              perspective={800}
            >
            <motion.div
              variants={fadeIn("up", "spring", index * 0.15, 0.75)}
              className="stat-card cursor-pointer rounded-2xl p-6 text-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              <p className="text-[36px]" style={{ transform: "translateZ(30px)" }}>{stat.icon}</p>
              <h3 className="mt-2 text-[32px] font-black text-white" style={{ transform: "translateZ(20px)" }}>
                {stat.value}
              </h3>
              <p className="text-secondary mt-1 text-[14px]" style={{ transform: "translateZ(10px)" }}>{stat.label}</p>
            </motion.div>
            </Tilt>
          </a>
        ))}
      </div>

      {/* Achievement Cards */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {achievements.map((achievement, index) => (
          <a
            key={achievement.title}
            href={achievement.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Tilt
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              glareEnable
              glareColor="#915EFF"
              glareMaxOpacity={0.08}
              perspective={1000}
            >
            <motion.div
              variants={fadeIn("up", "spring", index * 0.2, 0.75)}
              className="achievement-badge flex items-start gap-4 rounded-2xl p-6 cursor-pointer"
              style={{ transformStyle: "preserve-3d" }}
            >
              <span className="text-[32px]" style={{ transform: "translateZ(25px)" }}>{achievement.icon}</span>
              <div className="flex-1" style={{ transform: "translateZ(15px)" }}>
                <div className="flex items-center justify-between">
                  <h4 className="text-[18px] font-bold text-white">
                    {achievement.title}
                  </h4>
                  <span className="text-[#915EFF] text-[12px] ml-2 shrink-0">↗</span>
                </div>
                <p className="text-secondary mt-1 text-[14px] leading-[22px]">
                  {achievement.description}
                </p>
              </div>
            </motion.div>
            </Tilt>
          </a>
        ))}
      </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Achievements, "achievements");
