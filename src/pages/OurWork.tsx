import * as React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function OurWork() {
  return (
    <div className="relative z-10">
      {/* Hero Section */}
      <section className="relative pt-50 pb-20 px-5 overflow-hidden min-h-[60vh] flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img 
            src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/0-Background/background-ribbon.png" 
            alt="Background Pattern" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full max-w-6xl mx-auto px-4 text-left"
        >
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] leading-[1.1] tracking-tight text-brand-green font-bold mb-2">
            Our Work
          </h1>
          <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] text-brand-green font-medium mb-8">
            Our Response to a Global Urgency
          </h2>
          
          <div className="max-w-4xl space-y-6 text-brand-green/90 text-sm md:text-base leading-relaxed font-medium">
            <p>
              The under-treatment of <span className="font-bold">CAFRT</span> (Congenital Anomalies of the Female Reproductive Tract), including <span className="font-bold">MRKH syndrome</span>, is a complex global issue deeply rooted in medical, cultural, religious, and societal norms.
            </p>
            <p>
              <span className="italic font-bold">She Unbinds</span> confronts this complexity by <span className="font-bold text-[#EA5514]">building a dual structure: advancing surgical innovation and driving sociocultural transformation.</span>
            </p>
            <p>
              We integrate innovative medical care, psychological support, and sociocultural education to forge cross-border alliances and shape a more informed, inclusive understanding of these conditions.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Intro Images Section */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/5-OurWork/1.png" 
                alt="Luohu Hospital" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-[10px] md:text-xs text-brand-green/60 text-center font-medium">
              Luohu Hospital, Shenzhen, China
            </p>
          </div>
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/5-OurWork/2.png" 
                alt="SYSU Department" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-[10px] md:text-xs text-brand-green/60 text-center font-medium">
              The Department of Sociology and Social Work,<br />Sun Yat-sen University (SYSU), Guangzhou, China
            </p>
          </div>
        </div>
      </section>

      {/* Fellowship Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <div className="bg-[#DAE000]/50 rounded-full px-8 py-3 inline-flex flex-col md:flex-row md:items-center gap-x-4 gap-y-1">
          <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">Advancing Across Borders</h2>
          <span className="text-[#EA5514] font-medium text-sm md:text-base">The Luohu Procedure Vaginoplasty Fellowship Program</span>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-r from-[#F2C984] to-[#D9ECB0] rounded-xl p-6 text-center max-w-3xl mx-auto">
            <p className="text-base md:text-lg font-medium text-[#1E4F33]">
              Creating a Global Medical Network to Restore Dignity and Pleasure for Women with Congenital Vaginal Agenesis
            </p>
          </div>

          <div className="max-w-5xl mx-auto text-brand-green/90 text-sm md:text-base leading-relaxed">
            <p>
              After carefully reviewing both non-surgical and surgical treatments for Vaginal Agenesis and MRKH syndrome —— including the commonly recommended non-surgical vaginal dilation (VD) method —— <span className="italic font-bold">She Unbinds</span> promotes the <span className="font-bold">Luohu Procedure</span> as a safer, more holistic solution for eligible cases.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start pt-8">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/5-OurWork/3.png" 
                alt="Fellowship Program" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-6 text-brand-green">
              <h3 className="text-2xl font-bold text-[#006934]">The <span className="italic">Luohu Procedure</span> Vaginoplasty</h3>
              <div className="space-y-4 text-xs md:text-sm leading-relaxed">
                <p>
                  The <span className="italic font-bold">Luohu Procedure</span> Vaginoplasty was developed in the early 2000s by <span className="font-bold italic">Dr. LUO Guangnan</span> and his team at <span className="italic">Luohu Hospital</span> in Shenzhen, China.
                </p>
                <p>
                  It is a minimally invasive laparoscopic surgical procedure that uses the patient's own peritoneum —— a natural lubricated layer accessed via the douglas pouch —— to construct a neovagina within 30 - 60 minutes, and with only 20 - 30ml blood loss.
                </p>
                <p>
                  Following Dr. Luo's passing in 2023, the procedure continues under the leadership of his successor, <span className="font-bold italic">Dr. QIN Chenglu</span> and her team.
                </p>
                <p>
                  Since the first clinical case in November 2001, the Luohu team has successfully created neovaginas for <span className="font-bold text-[#EA5514]">over 4,000 patients</span> with congenital vaginal agenesis.
                </p>
              </div>
              <div className="pt-6 space-y-3">
                <Link to="/luohu-vaginoplasty" className="block text-[#EA5514] font-bold hover:underline">
                  Learn more <span className="text-brand-green font-normal">about this unique vaginoplasty procedure</span>
                </Link>
                <button className="block text-[#EA5514] font-bold hover:underline text-left">
                  Learn more <span className="text-brand-green font-normal">about the Fellowship Program</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Anthropology Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <div className="bg-[#DAE000]/50 rounded-full px-8 py-3 inline-flex flex-col md:flex-row md:items-center gap-x-4 gap-y-1">
          <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">Beyond the Operating Room</h2>
          <span className="text-[#EA5514] font-medium text-sm md:text-base">Integrating Anthropological Insight and Social Work in Vaginal and Uterine Agenesis (MRKH syndrome)</span>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-r from-[#F2C984] to-[#D9ECB0] rounded-xl p-6 text-center max-w-3xl mx-auto">
            <p className="text-base md:text-lg font-medium text-[#1E4F33]">
              Bridging Surgery, Sociology, and Anthropology to Uncover Hidden Pain
            </p>
          </div>

          <div className="space-y-6 text-brand-green/90 text-xs md:text-sm leading-relaxed max-w-5xl mx-auto">
            <p>
              She Unbinds, in collaboration with the Department of Sociology and Anthropology at Sun Yat-sen University in Guangzhou, is launching China's first interdisciplinary field study on women with vaginal agenesis —— including those with Mayer-Rokitansky-Küster-Hauser (MRKH) syndrome.
            </p>
            <p>
              Previous research on this condition has remained largely within the boundaries of surgical field. This pioneering project breaks through disciplinary silos, bringing together medical knowledge and social science perspectives to explore the lived experiences, cultural contexts, and social challenges of affected women.
            </p>
            <p>
              Through in-depth interviews, participant observation, and life-story documentation, the research team aims to reveal how medical realities intersect with identity, stigma, and social participation.
            </p>
            <p>
              The findings will help shape more holistic care models in response to a global urgency —— the silencing of women born with CAFRT (Congenital Anomalies of the Female Reproductive Tract), including MRKH syndrome —— by integrating clinical treatment with emotional, psychological, and community-based support.
            </p>
            <p className="pt-4">
              If you are a scholar or professional in anthropology, sociology, behavioural science, or psychology and are interested in joining or supporting this work.
            </p>
          </div>

          <div className="max-w-3xl mx-auto aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl mt-12">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/5-OurWork/4.png" 
              alt="Interdisciplinary Study" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
