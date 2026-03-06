import * as React from 'react';
import { motion } from 'motion/react';

export default function AboutUs() {
  const contentTeam = [
    { name: "Angela Yan", img: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/AngelaYan.png" },
    { name: "Ivy Xie", img: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/IvyXie.png" },
    { name: "Echo Ni", img: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/EchoNi.png" },
    { name: "Johor Zhuang", img: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/JohorZhuang.png" },
    { name: "Nydia Zhao", img: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/NydiaZhao.png" }
  ];

  const visualTeam = [
    { name: "Lili Fang", img: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/LiliFang.png" },
    { name: "Manhang Huang", img: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/ManhangHuang.png" },
    { name: "Cate Xie", img: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/CateXie.png" },
    { name: "Zhenhuang Fang", img: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/ZhenhuangFang.png" },
    { name: "Jingwen Mao", img: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/JingwenMao.png" }
  ];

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
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] leading-[1.1] tracking-tight text-brand-green font-bold mb-12">
            About Us
          </h1>
          
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-8 space-y-6 text-brand-green/90 text-sm md:text-base leading-relaxed font-medium">
              <p>
                <span className="italic font-bold">She Unbinds</span> is registered in Hong Kong —— a strategic gateway between Shenzhen, the heart of our medical & psycho-social network, and the wider world beyond.
              </p>
              <p>
                Although rooted in Hong Kong and Shenzhen, our work carries a global perspective.
              </p>
              <p>
                From this vantage point, we connect China's medical innovation —— shaped by three decades of advancement in vaginoplasty —— to global dialogue on holistic care for women born with <span className="font-bold">CAFRT</span> (Congenital Anomalies of the Female Reproductive Tract), focusing on <span className="font-bold">MRKH syndrome</span> (vaginal and uterine agenesis).
              </p>
              <p>
                We collaborate with gynecologists, researchers, and advocates worldwide to expand access to medical care, raise awareness, and champion a world where every woman can live with autonomy, dignity, and the freedom to enjoy sexual well-being without shame or limitation.
              </p>
            </div>
            <div className="md:col-span-4 aspect-square overflow-hidden">
              <img 
                src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/1.png" 
                alt="About Us Intro" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Board of Advisors Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-16">
        <div className="flex justify-center">
          <div className="bg-[#DAE000]/50 rounded-full px-16 py-3 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">Board of Advisors</h2>
          </div>
        </div>

        {/* Dr. QIN Chenglu */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-brand-green">
            <h3 className="text-2xl font-bold text-[#006934]">Dr. Prof. QIN Chenglu</h3>
            <div className="space-y-4 text-xs md:text-sm leading-relaxed">
              <p>
                Dr. Qin Chenglu is Vice President of <span className="italic">Shenzhen Maternity & Child Healthcare Hospital</span> and Director of the <span className="italic">Third Department of Obstetrics and Gynecology at Luohu People's Hospital</span>.
              </p>
              <p>
                She is the recognized successor and leading authority of the <span className="italic">Luohu Procedure Vaginoplasty</span>, carrying forward the surgical legacy established by the late Dr. LUO Guangnan. Following Professor Luo's passing, Dr. Qin assumed leadership of the Luohu surgical team and continues to advance and refine this pioneering technique.
              </p>
              <p>
                A preeminent expert in obstetrics and gynecology, Dr. Qin earned her doctorate from Sun Yat-sen University in China and completed advanced clinical and research training at <span className="italic">Klinikum Kempten in Germany, Tufts Medical Center in Boston, and the University of Missouri School of Medicine</span>. Her clinical expertise encompasses minimally invasive gynecologic surgery, reproductive health, maternal care, infertility, congenital reproductive tract anomalies, and pelvic floor disorders.
              </p>
              <p>
                Dr. Qin is widely published in leading Chinese and international academic journals and is a co-author of influential surgical atlases in gynecology. Her research focuses particularly on postoperative outcomes, tissue vitality, and microecological reconstruction following vaginoplasty. Most notably, in September 2024, she co-authored a landmark study in <span className="italic">Nature Communications</span> examining the assembly and stability of neovaginal microbiota in MRKH patients after laparoscopic peritoneal vaginoplasty —— representing a significant advancement in understanding long-term surgical and physiological outcomes.
              </p>
              <p>
                Further details of her peer-reviewed publications and ongoing research may be accessed [here].
              </p>
            </div>
          </div>
          <div className="w-full max-w-[300px] aspect-[3/4] overflow-hidden md:ml-auto">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/DrProfQIN.png" 
              alt="Dr. Prof. QIN Chenglu" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Dr. Prof. PEI Yuxin */}
        <div className="grid md:grid-cols-2 gap-12 items-start pt-12">
          <div className="w-full max-w-[300px] aspect-[3/4] overflow-hidden order-2 md:order-1">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/DrProfPEI.png" 
              alt="Dr. Prof. PEI Yuxin" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-6 text-brand-green order-1 md:order-2">
            <h3 className="text-2xl font-bold text-[#006934]">Dr. Prof. PEI Yuxin</h3>
            <div className="space-y-4 text-xs md:text-sm leading-relaxed">
              <p>
                Prof. Pei Yuxin is Professor of Sociology at <span className="italic">Sun Yat-sen University</span>, Guangzhou, China, and an internationally recognized scholar in gender, sexuality, and reproductive health. She has held visiting scholar and guest lecturer positions across Japan, Europe, and the United States, including serving as a Fulbright Scholar at the <span className="italic">University of Southern California</span>.
              </p>
              <p>
                She is widely regarded as a leading voice in advancing gender equality and reproductive rights, with a strong commitment to public scholarship, advocacy, and education that bridges rigorous research with real-world impact on women's health and social well-being.
              </p>
              <p>
                Her publications include <span className="italic">Sexually Intimate Relationships of Women in Guangzhou, China: Unheard Voices (2023)</span>, along with numerous influential articles and book chapters in leading international journals addressing women's sexuality and social transformation in contemporary China. With support from <span className="italic font-bold">She Unbinds</span>, Prof. Pei leads an interdisciplinary sociological and anthropological research team that works in close collaboration with <span className="italic">Dr. Qin Chenglu</span> and her clinical team, integrating medical practice with social research. Together, their work aims to document lived experiences, postoperative quality of life, and the broader social implications of <span className="font-bold">MRKH</span> and related conditions —— building a holistic, evidence-based framework that connects surgical innovation, patient narratives, and social care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Team Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-16">
        <div className="flex justify-center">
          <div className="bg-[#DAE000]/50 rounded-full px-16 py-3 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">Executive Team</h2>
          </div>
        </div>

        <div className="space-y-20">
          {/* Verona and Content Team */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-3 space-y-4">
              <div className="aspect-[3/4] overflow-hidden rounded-xl shadow-sm">
                <img 
                  src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/VeronaZeng.png" 
                  alt="Verona Zeng" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-center">
                <h4 className="text-brand-green font-bold text-lg">Verona Zeng</h4>
                <p className="text-[#EA5514] text-xs font-medium">Founding Director</p>
              </div>
            </div>
            <div className="lg:col-span-9 space-y-6">
              <h5 className="text-[#EA5514] font-bold text-xl md:text-2xl text-center lg:text-left">Content Team</h5>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {contentTeam.map((member) => (
                  <div key={member.name} className="space-y-3">
                    <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
                      <img 
                        src={member.img} 
                        alt={member.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="text-brand-green text-[10px] md:text-xs font-medium text-center">{member.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tanya and Visual Team */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-3 space-y-4">
              <div className="aspect-[3/4] overflow-hidden rounded-xl shadow-sm">
                <img 
                  src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/6-AboutUs/TanyaTang.png" 
                  alt="Tanya Tang" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-center">
                <h4 className="text-brand-green font-bold text-lg">Tanya Tang</h4>
                <p className="text-[#EA5514] text-xs font-medium leading-tight">
                  Co-founder<br />Director China
                </p>
              </div>
            </div>
            <div className="lg:col-span-9 space-y-6">
              <h5 className="text-[#EA5514] font-bold text-xl md:text-2xl text-center lg:text-left">Visual Team</h5>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {visualTeam.map((member) => (
                  <div key={member.name} className="space-y-3">
                    <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
                      <img 
                        src={member.img} 
                        alt={member.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="text-brand-green text-[10px] md:text-xs font-medium text-center">{member.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
