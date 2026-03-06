import * as React from 'react';
import { motion } from 'motion/react';

export default function ConnectWithUs() {
  return (
    <div className="relative z-10">
      {/* Hero Section */}
      <section className="relative pt-50 pb-10 px-5 overflow-hidden min-h-[70vh] flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img 
            src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/0-Background/background-ribbon.png" 
            alt="Background Pattern" 
            className="w-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full mx-auto px-4 text-left"
        >
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] leading-[1.1] tracking-tight text-brand-green font-bold mb-12">
            Connect with us
          </h1>
          
          <div className="max-w-4xl space-y-8 text-brand-green font-medium">
            <div className="space-y-4">
              <h2 className="text-xl md:text-2xl font-bold">Whether you are:</h2>
              <ul className="space-y-3 text-sm md:text-base leading-relaxed">
                <li>
                  <span className="text-[#EA5514] font-bold">A practicing gynaecologist</span> interested in advancing surgical expertise through our Luohu Vaginoplasty Fellowship Program,
                </li>
                <li>
                  <span className="text-[#EA5514] font-bold">A scholar or professional</span> in anthropology, sociology, behavioural science, or psychology seeking to contribute to our study on Vaginal & Uterine Agenesis (MRKH syndrome).
                </li>
                <li>
                  <span className="text-[#EA5514] font-bold">An organization</span> working in children's sexual health education or advocating for women's rights, ready to integrate CAFRT and MRKH awareness into your curriculum, or...
                </li>
                <li>
                  <span className="text-[#EA5514] font-bold">Anyone</span> with the expertise, resources, or networks to help us drive this mission forward in innovative ways.
                </li>
              </ul>
            </div>

            <p className="text-[#EA5514] font-bold text-lg md:text-xl uppercase tracking-wider text-center pt-4 pb-0">
              WE WELCOME YOUR COLLABORATION!
            </p>
          </div>
        </motion.div>
      </section>

      {/* Collaborate & Follow Sections */}
      <section className="py-6 px-6 max-w-6xl mx-auto space-y-8">
        {/* Collaborate */}
        <div className="bg-[#DAE000]/30 p-8 md:p-12 rounded-2xl space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514] uppercase">COLLABORATE</h2>
          <div className="space-y-4 text-brand-green text-sm md:text-base leading-relaxed">
            <p>
              We invite you to join hands with She Unbinds in reclaiming the Right to Bodily Autonomy, Sexual Dignity, and Pleasure for women and girls born with <span className="font-bold italic">CAFRT</span> (Congenital Anomalies of the Female Reproductive Tract), including <span className="font-bold italic">MRKH syndrome</span>.
            </p>
            <p className="pt-4">
              Begin the conversation:<br />
              <a href="mailto:voice@she-unbinds.org" className="underline font-bold hover:text-[#EA5514] transition-colors">
                voice@she-unbinds.org
              </a>
            </p>
          </div>
        </div>

        {/* Follow Us */}
        <div className="bg-[#DAE000]/50 p-8 md:p-12 rounded-2xl space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514] uppercase">
            FOLLOW US <a href="https://www.linkedin.com/company/sheunbinds/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80 transition-opacity">She Unbinds | LinkedIn</a>
          </h2>
          <p className="text-brand-green font-medium">Stay connected. Witness the movement.</p>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-12 px-6 max-w-4xl mx-auto text-center">
        <p className="text-brand-green font-bold text-base md:text-lg leading-relaxed">
          Together, we can expand access to safe, holistic care, dismantle<br className="hidden md:block" />
          harmful stigma, and create a future where every girl and woman can<br className="hidden md:block" />
          live with confidence, dignity, and joy.
        </p>
      </section>

      {/* Program Cards */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Fellowship Program */}
          <div className="space-y-6">
            <div className="aspect-[4/5] overflow-hidden rounded-xl shadow-sm">
              <img 
                src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/7-ConnectwithUs/1.png" 
                alt="Fellowship Program" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-brand-green">Luohu Procedure Vaginoplasty Fellowship Program</h3>
              <p className="text-xs md:text-sm text-brand-green/80 leading-relaxed">
                We invite gynecologists and reconstructive surgeons to join the Luohu Procedure Vaginoplasty Fellowship Program —— a hands-on surgical training program focusing on the Luohu Procedure, supervised by Dr. Qin Chenglu's team in Luohu Hospital in Shenzhen, China.
              </p>
              <button className="text-[#EA5514] font-bold hover:underline text-sm">
                Click here to know more about the fellowship program
              </button>
            </div>
          </div>

          {/* Social Work Program */}
          <div className="space-y-6">
            <div className="aspect-[4/5] overflow-hidden rounded-xl shadow-sm">
              <img 
                src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/7-ConnectwithUs/2.png" 
                alt="Social Work Program" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-brand-green">Social Work Program for Vaginal & Uterine Agenesis</h3>
              <p className="text-xs md:text-sm text-brand-green/80 leading-relaxed">
                However, healing doesn't end with a physically functioning neovagina —— we must cultivate a society that embraces bodily diversity, destigmatizes congenital conditions, and supports holistic recovery including psychological, and social alike.
              </p>
              <button className="text-[#EA5514] font-bold hover:underline text-sm">
                Click here to know more about the Social Work Program
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Donate Section */}
      <section className="mt-20 relative py-24 px-6 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F2C984] via-[#D9ECB0] to-[#F2C984] opacity-90" />
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-green">Custom amount</h2>
            <p className="text-brand-green font-medium">Every contribution matters</p>
          </div>
          
          <button className="mt-8 bg-[#006934] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#004d26] transition-colors">
            DONATE HERE (Comming Soon)
          </button>
        </div>
      </section>
    </div>
  );
}
