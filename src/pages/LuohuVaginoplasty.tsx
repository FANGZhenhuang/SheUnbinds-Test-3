import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronRight } from 'lucide-react';

const DEVELOPMENT_STAGES = [
  {
    id: 'luohu-i',
    title: 'Luohu I (developed in 1998): Prototype Technique',
    subtitle: 'Neovaginal creation using sharp peritoneal dissection; an early exploratory technique no longer in routine clinical use.',
    content: (
      <div className="space-y-4 text-xs md:text-sm text-brand-green/80 leading-relaxed">
        <p>Luohu I was the earliest stage of the Luohu Procedure. It used laparoscopic, push-rod assisted sharp peritoneal dissection to separate the space between the bladder and rectum, creating a neovagina of approximately 9 cm.</p>
        <p>It is no longer in clinical use; however, it remains an essential milestone in understanding the iterative evolution toward safer, with standard procedure Luohu II which follows.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Developed:</strong> Late 1990s; first clinical case in November 2001</li>
          <li><strong>Technique:</strong> Sharp dissection of the peritoneum under laparoscopic guidance</li>
          <li><strong>Limitation:</strong> Higher risk of rectal wall injury due to sharp dissection</li>
        </ul>
      </div>
    )
  },
  {
    id: 'luohu-ii',
    title: 'Luohu II (developed between 2003-2006, still in use): Fluid-Assisted Blunt Dissection Technique',
    subtitle: 'Reducing organ injury through controlled hydrodissection',
    content: (
      <div className="space-y-4 text-xs md:text-sm text-brand-green/80 leading-relaxed">
        <p>Luohu II marked a major advancement in the Luohu procedure by introducing fluid-assisted blunt dissection to replace sharp peritoneal separation. By injecting saline to create a protective "fluid cushion," the peritoneum is gently displaced downward in a controlled manner, significantly reducing the risk of bladder and rectal injury and improving postoperative recovery.</p>
        <p>The introduction of a patented 35-degree push-rod instrument further standardized the technique, making it safer and more reproducible. Compared with Luohu I, this approach resulted in shorter operation times, less intraoperative bleeding, and faster epithelial healing, leading to its wider clinical adoption.</p>
        <div className="space-y-2">
          <p className="font-bold text-brand-green">Key improvements include:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Hydrodissection ("water-cushion" technique):</strong> A fluid mixture (saline combined with oxytocin and epinephrine) is injected to create a protective buffer that elevates and thins the peritoneum, enabling safer and more controlled separation from surrounding organs.</li>
            <li><strong>Stepwise dilation with moulds:</strong> Progressive moulds (2.5-3.5 cm) are used to expand the vaginal tunnel, reducing blind manipulation.</li>
            <li><strong>Enhanced visualization:</strong> Tunnel creation is performed entirely under laparoscopic guidance with suction-irrigation assistance, allowing clearer identification of pelvic anatomy.</li>
          </ul>
        </div>
        <p><strong>Clinical impact:</strong> These refinements made Luohu II safer, more controlled, and more reliable, with a substantially lower risk of rectal injury compared to Luohu I. To date, Luohu II remains the most widely used procedure for the majority of MRKH cases, with over 4,000 clinically successful cases reported.</p>
      </div>
    )
  },
  {
    id: 'luohu-iii',
    title: 'Luohu III (developed in 2015): Reconstructive approach for cervical + vaginal atresia',
    subtitle: 'Designed for complex cases with vaginal atresia plus cervical atresia or rudimentary uterus.',
    content: (
      <div className="space-y-4 text-xs md:text-sm text-brand-green/80 leading-relaxed">
        <p>Combines peritoneal vaginoplasty with resection of the obstructed cervix and uterus-neovagina anastomosis in selected patients, allowing menstrual flow and preserving fertility potential.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Introduction:</strong> Reported in early 2010s, first case reports ~2015.</li>
          <li><strong>Technique:</strong> Cervical resection + Luohu II vaginoplasty + uterus-neovagina anastomosis (when functional uterus present).</li>
          <li><strong>Note:</strong> Given the rarity of cases, it has been mostly limited to case series; requires advanced laparoscopic expertise.</li>
        </ul>
      </div>
    )
  },
  {
    id: 'luohu-iv',
    title: 'Luohu IV (developed in 2015): Laparoscopic approach for high vaginal atresia',
    subtitle: 'Developed for type I high or mid-level vaginal atresia, where blind perineal dissection risks injury to urethra or rectum.',
    content: (
      <div className="space-y-4 text-xs md:text-sm text-brand-green/80 leading-relaxed">
        <p>Luohu IV combines laparoscopic identification of the upper vaginal segment with peritoneal vaginoplasty, ensuring accurate opening and safe reconstruction.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Introduction:</strong> Reported in early 2010s from Shenzhen Luohu Hospital, applied mainly to mid/high vaginal atresia.</li>
          <li><strong>Technique:</strong> Laparoscopic guidance to locate the upper vagina via Douglas pouch → incision of the atretic segment → peritoneal vaginoplasty using Luohu II method.</li>
          <li><strong>Note:</strong> Given the rarity of cases, it has been mostly limited to case series; requires advanced laparoscopic expertise.</li>
        </ul>
      </div>
    )
  },
  {
    id: 'luohu-v',
    title: 'Luohu V (developed in 2016): Uterine-preserving fusion in MRKH with functional rudimentary uteri',
    subtitle: 'Designed for rare MRKH patients with bilateral functional rudimentary uteri, where standard treatment would normally remove them.',
    content: (
      <div className="space-y-4 text-xs md:text-sm text-brand-green/80 leading-relaxed">
        <p>Luohu V introduces uterine-preserving fusion surgery, combining peritoneal vaginoplasty with unification of rudimentary uteri to create a functional cavity, maintaining menstrual and reproductive potential.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Introduction:</strong> First reported in the early 2020s; initial case in a 14-year-old patient with MRKH and two 2-3 cm rudimentary uteri.</li>
          <li><strong>Technique:</strong> Preservation of both rudimentary uteri → laparoscopic fusion of uterine remnants → combined with peritoneal vaginoplasty to establish menstrual outflow.</li>
          <li><strong>Note:</strong> Given the rarity of cases, it has been mostly limited to case series; requires advanced laparoscopic expertise.</li>
        </ul>
      </div>
    )
  }
];

const TIMELINE_DATA = [
  {
    year: '1998 - 2001',
    title: 'First Luohu I Procedure (Shenzhen Luohu Hospital)',
    content: 'Innovation: First application of laparoscopic peritoneal vaginoplasty for MRKH case'
  },
  {
    year: '2003 - 2006',
    title: 'Introduction of Luohu II Procedure',
    content: 'Improvements: Water-cushion separation + Stepwise mold expansion to reduce risk of rectal injury'
  },
  {
    year: '2010s',
    title: 'Luohu III, IV, and V Procedures Developed for Selected Complex Cases',
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Luohu III Procedure:</strong> For MRKH + Unilateral Functional Rudimentary Uterus → Cervical Resection + Luohu II Procedure + Uterus-Neovaginal Anastomosis, Establishing Menstrual Function While Preserving Fertility Potential</li>
        <li><strong>Luohu IV Procedure:</strong> For Type I mid/high vaginal atresia → Laparoscopic localization of atretic segment + incision + Luohu II reconstruction, avoiding rectal/urethral injury, reducing reclosure risk, restoring menstrual flow</li>
        <li><strong>Luohu V Procedure:</strong> For MRKH syndrome + dual functional rudimentary uterus → Innovative preservation and fusion of dual rudimentary uteri + Luohu II procedure, achieving breakthrough fertility preservation</li>
      </ul>
    )
  },
  {
    year: '2016',
    title: 'European Journal of Medical Research: Comparative Study of Luohu I and II',
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Reduced operative time: Type II offers simplified procedures and more intuitive steps</li>
        <li>Decreased blood loss: Water-cushion dissection provides clearer tissue layers, preventing blind dissection and small vessel injury</li>
        <li>Enhanced safety: Primarily reflected in significantly reduced rectal injury</li>
        <li>Type I blindly pushes the peritoneum with a retractor, potentially pushing the rectal wall downward and causing rectal perforation</li>
        <li>Type II creates a water cushion by injecting saline + Pituitrin (oxytocin) + Epinephrine (adrenaline) into the bladder-rectum space, forming a buffer layer that elevates the peritoneum and separates it from the rectal wall. This allows surgeons to clearly distinguish between the rectum and peritoneum, significantly reducing the incidence of rectal injury.</li>
      </ul>
    )
  },
  {
    year: '2017',
    title: 'International Recognition and Awards',
    content: (
      <div className="space-y-8">
        <div className="space-y-4 text-[10px] md:text-xs text-brand-green/80 leading-relaxed">
          <p className="font-bold">Dr. LUO Guangnan Receives the COGI International Congress Award (Vienna) and the SLS Award for Medical Education (San Francisco)</p>
          <p>At the 25th World Congress on Controversies in Obstetrics, Gynecology & Infertility, Dr. Luo was honored for his outstanding clinical achievement in completing over 1,000 MRKH vaginoplasty procedures.</p>
          <p>At the Society of Laparoendoscopic Surgeons Annual Meeting (MIS Week 2017) held in San Francisco, he was further recognized for his exceptional contributions to education and the advancement of minimally invasive gynecologic surgery.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 items-start">
          <div className="w-full md:w-48 aspect-[4/3] rounded-xl overflow-hidden flex-shrink-0 shadow-md">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/3.png" 
              alt="COGI Award" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-[10px] md:text-xs text-brand-green/80 leading-relaxed">
            In 2017, Vienna, at the 25th World Congress on Controversies in Obstetrics, Gynecology & Infertility (COGI), the Congress Award was presented to Prof. Guangnan Luo and his team.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 items-start">
          <div className="w-full md:w-48 aspect-[4/3] rounded-xl overflow-hidden flex-shrink-0 shadow-md">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/4.png" 
              alt="SLS Award" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-[10px] md:text-xs text-brand-green/80 leading-relaxed">
            2017, San Francisco — Prof. Guangnan Luo received the Med Society of Laparoendoscopic Surgical cal Education Development Award from Prof. Paul Alan Wetter, President of the Society of Laparoendoscopic Surgeons (SLS).
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 items-start">
          <div className="w-full md:w-48 aspect-[4/3] rounded-xl overflow-hidden flex-shrink-0 shadow-md">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/5.png" 
              alt="Vienna General Hospital" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-[10px] md:text-xs text-brand-green/80 leading-relaxed">
            In 2017, Vienna, Professor Dr. Guangnan Luo and the Head of the Department of Obstetrics and Gynecology at Vienna General Hospital took a commemorative photo in front of the portrait of Professor Rokitansky (the “R” in MRKH).
          </p>
        </div>
      </div>
    )
  },
  {
    year: '2018',
    title: 'China and International Journals Published Multiple Research Papers',
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Chinese Journal of Practical Obstetrics and Gynecology: Luo Hu Type II Surgical Technique</li>
        <li>Chinese Journal of Microecology: Early Postoperative Microecological Analysis of Artificial Vagina</li>
        <li>Journal of Microecology in Gynecology and Obstetrics: Anatomical and Functional Outcomes Confirming the Efficacy of Type II Surgery</li>
      </ul>
    )
  },
  {
    year: '2019',
    title: 'Scientific Reports: Artificial Vaginal Microecology Research (PubMed indexed)',
    content: (
      <div className="space-y-2">
        <p>Title: Analysis of the artificial vaginal microecology in patients after laparoscopic peritoneal vaginoplasty.</p>
        <p>Enrolled 54 patients to analyze postoperative vaginal microbial intensity, diversity, pH, etc.</p>
        <p>Findings revealed widespread dysbiosis in the postoperative vaginal microecology, but the artificial vagina's microecological conditions gradually normalized over time.</p>
      </div>
    )
  },
  {
    year: '2024',
    title: 'New Wave of International Research',
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>China retrospective analysis of 221 cases confirms safety and efficacy of Type II</li>
        <li>Nature Communications (September): Landmark study</li>
        <li>"Insights into the assembly of the neovaginal microbiota in MRKH syndrome patients"</li>
        <li>Using longitudinal samples and deep metagenomic sequencing, reveals how the neovaginal microbiome evolves from a "blank ecological niche" into a structure resembling that of a normal vagina</li>
      </ul>
    )
  },
  {
    year: '2025',
    title: 'Technology Dissemination and International Exchange',
    content: (
      <div className="space-y-4">
        <ul className="list-disc pl-5 space-y-2">
          <li>Domestic China: Dr. Qin Chenglu's team has completed 23 free Luohu procedure training sessions, promoting the technique among gynecological clinicians</li>
          <li>International Stage: Dr. Qin participated in the 2nd Asia-Oceania Society of Pediatric and Adolescent Gynecology (AOSPAG) Congress (Kuala Lumpur, Malaysia)</li>
          <li>Participated in consultations for complex congenital genital tract anomalies at:</li>
          <li>Malaysia Women and Children's Hospital</li>
          <li>Presented the Luohu Vaginoplasty technique at the conference</li>
          <li>Fostered exchange and collaboration between Chinese and Malaysian medical teams expanding new perspectives and innovations in gynecology</li>
        </ul>
        <div className="w-full md:w-64 aspect-[4/3] rounded-xl overflow-hidden shadow-md">
          <img 
            src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/6.png" 
            alt="International Exchange" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    )
  },
  {
    year: '2026',
    title: 'To Be',
    content: ''
  }
];

const PUBLICATIONS_DATA = [
  {
    id: 'pub-1',
    title: "The clinical application of laparoscope-assisted peritoneal vaginoplasty for the treatment of congenital absence of vagina",
    journal: "International Journal of Gynecology Obstetrics",
    date: "Mar 2 2016",
    summary: "Reviewing Luohu I and II cases from 2001 to 2014, Type II procedures demonstrated shorter operative times, less blood loss, and lower rates of rectal injury. Laparoscope-assisted peritoneal vaginoplasty demonstrated good safety and effectiveness in the treatment of patients with congenital vaginal atresia.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/1.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/1.pdf"
  },
  {
    id: 'pub-2',
    title: "Analysis of the artificial vaginal microecology in patients after laparoscopic peritoneal vaginoplasty",
    journal: "Nature - Scientific Reports",
    date: "June 11 2019",
    summary: "A large-scale international study has conducted the first systematic analysis of the microbiome composition of artificial vaginas and its clinical significance.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/2.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/2.pdf"
  },
  {
    id: 'pub-3',
    title: "Laparoscopic-assisted vaginoplasty in complex congenital urogenital anomaly: A case report",
    journal: "Journal of Clinical Images and Medical Case Reports",
    date: "Jun 4, 2024",
    summary: "We present a case report of a 15-year-old girl diagnosed with congenital vaginal atresia with ureteral bud and urethral anomaly. This case describes surgical selection and its long-term management.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/3.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/3.pdf"
  },
  {
    id: 'pub-4',
    title: "The Post Operative Care in Treatment of Congenital Cervicovaginal Agenesis and its Surgical Description - A Case Series",
    journal: "American Journal of Surgery Case Reports",
    date: "Jul 2024",
    summary: "Our center has been practicing laparoscopic-assisted angioplasty, tracheotomy and international anatomists over the years to treat patients with cervicovaginal agenesis or cervical agenesis in order to preserve their reproductive capability.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/4.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/4.pdf"
  },
  {
    id: 'pub-5',
    title: "Insights into the assembly of the neovaginal microbiota in Mayer-Rokitansky-Küster-Hauser (MRKH) syndrome patients",
    journal: "nature communications",
    date: "Sept 6, 2024",
    summary: "We conducted a longitudinal study on MRKH patients following laparoscopic peritoneal vaginoplasty. Our findings reveal that the early microbial assemblage exhibited stochastic characteristics, accompanied with a notable bloom of Enterococcus faecalis and genital Mycoplasmas.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/5.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/5.pdf"
  },
  {
    id: 'pub-6',
    title: "Comparison between 3D-Enhanced Conventional Pelvic Ultrasound and Magnetic Resonance Imaging in the Evaluation of Obstructive Müllerian Anomalies and Its Concordance with Surgical Diagnosis",
    journal: "J Pediatr Adolesc Gynecol.",
    date: "April, 2025",
    summary: "This study aimed to assess the practical application of conventional 2D pelvic ultrasound in conjunction with 3D ultrasound for evaluating obstructive Müllerian abnormalities.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/6.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/6.pdf"
  },
  {
    id: 'pub-7',
    title: "Laparoscopic Peritoneal Vaginoplasty in Patients with Congenital Vaginal Agenesis Complicated by Pelvic Abnormalities",
    journal: "Chinese Journal of Clinicians",
    date: "Jun 13, 2011",
    summary: "This study shows that laparoscopic peritoneal vaginoplasty can be safely combined with treatment of pelvic abnormalities in patients with congenital vaginal agenesis, with good surgical outcomes and no added complications.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/7.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/7.pdf"
  },
  {
    id: 'pub-8',
    title: "Laparoscopic Peritoneal Vaginoplasty for Secondary Vaginal Reconstruction: A Case Report",
    journal: "Chinese Journal of Clinicians",
    date: "Aug 1, 2012",
    summary: "This case report shows that laparoscopic peritoneal vaginoplasty can be successfully used for secondary vaginal reconstruction after failed skin-flap vaginoplasty, with good anatomical and functional outcomes.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/8.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/8.pdf"
  },
  {
    id: 'pub-9',
    title: "Clinical Management of Rectal Injuries Caused by Laparoscopic Peritoneal Vaginoplasty: An Analysis of 16 Cases",
    journal: "China Journal of Endoscopy",
    date: "Aug 28, 2012",
    summary: "This retrospective study shows that most rectal injuries during laparoscopic peritoneal vaginoplasty can be successfully managed with primary repair, avoiding colostomy and preserving good surgical outcomes.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/9.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/9.pdf"
  },
  {
    id: 'pub-10',
    title: "Analysis of Vaginal Microecology After Laparoscopic Peritoneal Vaginoplasty",
    journal: "Chinese Journal of Microecology",
    date: "Mar 20, 2015",
    summary: "This study shows that although artificial vaginas created by laparoscopic peritoneal vaginoplasty have normal structure and function, vaginal microecology is often imbalanced early after surgery and gradually improves over time.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/10.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/10.pdf"
  },
  {
    id: 'pub-11',
    title: "Analysis of Neovaginal Microecology in the Early Postoperative Period After Peritoneal Vaginoplasty (Luohu Type II)",
    journal: "Chinese Journal of Microecology",
    date: "May 28, 2015",
    summary: "This study found that although microbial colonization begins soon after Luohu type II peritoneal vaginoplasty, all patients showed significant vaginal microecological imbalance in the early postoperative period.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/11.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/11.pdf"
  },
  {
    id: 'pub-12',
    title: "Luohu Type III Operation for Congenital Vaginal Atresia Combined with Cervical Atresia: A Case Report",
    journal: "Chinese Journal of Minimally Invasive Surgery",
    date: "Oct 18, 2015",
    summary: "This case report describes successful treatment of congenital vaginal and cervical atresia using the Luohu type III operation, resulting in restored menstruation and short-term symptom relief while preserving reproductive anatomy.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/12.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/12.pdf"
  },
  {
    id: 'pub-13',
    title: "Advantages and Disadvantages of Different Vaginolplasty Procedures",
    journal: "Chinese Journal of Practical Gynecology and Obstetrics",
    date: "Dec 10, 2017",
    summary: "This review compares surgical and non-surgical vaginoplasty techniques, highlighting that each method has distinct benefits and limitations, and emphasizes individualized, minimally invasive approaches particularly laparoscopic peritoneal vaginoplasty for optimal outcomes.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/13.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/13.pdf"
  },
  {
    id: 'pub-14',
    title: "Surgical Techniques of Laparoscopic Peritoneal Vaginoplasty (Luohu II)",
    journal: "Chinese Journal of Practical Gynecology and Obstetrics",
    date: "Dec 20, 2017",
    summary: "This paper summarizes indications, key surgical steps, and complication management for the Luohu II laparoscopic peritoneal vaginoplasty, showing it to be a safe, minimally invasive, and effective technique for treating congenital vaginal agenesis, especially MRKH syndrome.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/14.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/14.pdf"
  },
  {
    id: 'pub-15',
    title: "Surgical Techniques of Laparoscopic Peritoneal Vaginoplasty (Luohu II Procedure)",
    journal: "Chinese journal of Minimally Invasive Surgery",
    date: "Apr 20, 2018",
    summary: "This case report describes the first use of the Luohu III procedure to preserve a unilateral functional rudimentary uterus in an MRKH patient, successfully restoring menstrual drainage and preserving potential fertility.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/15.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/15.pdf"
  },
  {
    id: 'pub-16',
    title: "Treatment of MRKH Syndrome and Its Outcomes",
    journal: "Journal of Practical Obstetrics and Gynecology",
    date: "Jun 19, 2018",
    summary: "This review summarizes nearly 20 years of clinical experience treating MRKH syndrome, emphasizing standardized diagnosis, psychological support, and individualized management, with laparoscopic peritoneal vaginoplasty highlighted as an effective treatment option.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/16.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/16.pdf"
  },
  {
    id: 'pub-17',
    title: "Female Adolescent Reproductive Tract Malformations",
    journal: "Chinese Journal of Family Planning & Gynecotokology",
    date: "May 10, 2019",
    summary: "This review outlines the causes, classification, diagnosis, and management of reproductive tract malformations in adolescent females, emphasizing early recognition, individualized surgical treatment, and the importance of psychological support.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/17.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/17.pdf"
  },
  {
    id: 'pub-18',
    title: "Treatment Strategies for Congenital Vaginal Atresia",
    journal: "Chinese Journal of Family Planning & Gynecotokology",
    date: "Oct 21, 2020",
    summary: "This review discusses classification, diagnosis, and surgical strategies for congenital vaginal atresia, emphasizing accurate preoperative typing and the use of Luohu procedures to preserve uterine function and improve long-term outcomes.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/18.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/18.pdf"
  },
  {
    id: 'pub-19',
    title: "Clinical Efficacy of Laparoscopic Peritoneal Vaginoplasty in the Treatment of MRKH Syndrome",
    journal: "Biomedical Transformation",
    date: "Jul 24, 2024",
    summary: "This retrospective study of 221 MRKH patients shows that laparoscopic peritoneal vaginoplasty (Luohu II) is safe and effective, producing good vaginal length, fast recovery, and low complication rates.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/19.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/19.pdf"
  },
  {
    id: 'pub-20',
    title: "Surgical Management of Congenital Cervical Atresia",
    journal: "Journal of Practical Obstetrics and Gynecology",
    date: "Oct 27, 2014",
    summary: "This review outlines classification and laparoscopic surgical strategies for congenital cervical atresia, emphasizing individualized procedures to restore menstrual outflow and preserve fertility where possible.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/20.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/Study/20.pdf"
  }
];

export default function LuohuVaginoplasty() {
  const [expandedStage, setExpandedStage] = React.useState<string | null>(null);
  const [expandedTimeline, setExpandedTimeline] = React.useState<number | null>(null);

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
            Luohu Procedure
          </h1>
          <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] text-brand-green font-medium mb-8">
            A Laparoscopic Peritoneal Vaginoplasty
          </h2>
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1.5fr_1fr] gap-12 items-center">
          <div className="space-y-6 text-brand-green/90 text-xs md:text-sm leading-relaxed">
            <p>The <span className="font-bold">Luohu Procedure Vaginoplasty</span> was developed in the early 2000s by Dr. Luo Guangnan and his team at Luohu Hospital, Shenzhen, China. Building upon the original Davydov procedure pioneered in Russia, the Luohu Procedure represents an upgraded and clinically refined approach, evolved through thousands of surgical cases.</p>
            <p>It is a minimally invasive laparoscopic procedure that uses the patient's own peritoneum—a naturally lubricated tissue accessed via the Douglas pouch—to construct a functional neovagina within 30-60 minutes, with minimal blood loss (20-30 ml).</p>
            <p>Through extensive clinical refinement, the procedure emphasizes patient safety, anatomical integrity, and postoperative quality of life, achieving reliable functional outcomes with a low risk of complications. Following Dr. Luo's passing in 2023, the procedure continues under the leadership of his successor, Dr. Qin Chenglu, and her team.</p>
            <p>Since the first clinical case in November 2001, the Luohu team has successfully performed the procedure in over 4,000 patients with congenital vaginal agenesis, making the <span className="font-bold">Luohu Procedure</span> one of the most clinically established vaginoplasty procedure for MRKH worldwide.</p>
          </div>
          <div className="space-y-4">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/4-LuohuVaginoplasty/1.png" 
                alt="Dr. Luo and Dr. Qin in surgery" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-[10px] md:text-xs text-brand-green/60 font-medium italic text-center">
              During surgery: Dr. LUO Guangnan (upper center, in memoriam) and Dr. QIN Chenglu (lower center).
            </p>
          </div>
        </div>
      </section>

      {/* Development Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <div className="bg-[#DAE000]/50 rounded-full px-8 py-3 inline-flex items-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E4F33]">Development</h2>
        </div>
        <div className="space-y-4">
          {DEVELOPMENT_STAGES.map((stage) => {
            const getStyles = () => {
              switch(stage.id) {
                case 'luohu-i': return { bg: 'bg-[#D8E3C3]', text: 'text-[#1E4F33]/60' };
                case 'luohu-ii': return { bg: 'bg-[#E77B43]', text: 'text-white' };
                case 'luohu-iii': return { bg: 'bg-[#E8E5B2]', text: 'text-brand-green' };
                case 'luohu-iv': return { bg: 'bg-[#E8E5B2]', text: 'text-brand-green' };
                case 'luohu-v': return { bg: 'bg-[#DAE000]/40', text: 'text-brand-green' };
                default: return { bg: 'bg-white', text: 'text-brand-green' };
              }
            };
            const styles = getStyles();
            
            return (
              <div key={stage.id} className={`${styles.bg} rounded-2xl overflow-hidden transition-all duration-300`}>
                <button 
                  onClick={() => setExpandedStage(expandedStage === stage.id ? null : stage.id)}
                  className="w-full text-left p-6 group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className={`text-sm md:text-base font-bold ${styles.text}`}>
                        {stage.title}
                      </h3>
                      <p className={`text-[10px] md:text-xs italic opacity-70 ${styles.text}`}>
                        {stage.subtitle}
                      </p>
                    </div>
                    <div className={`transition-transform duration-300 ${expandedStage === stage.id ? 'rotate-180' : ''}`}>
                      <ChevronDown size={20} className={styles.text} />
                    </div>
                  </div>
                </button>
                <AnimatePresence>
                  {expandedStage === stage.id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className={`px-6 pb-6 pt-0 ${styles.text}`}>
                        {stage.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Unique Advantages Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <div className="bg-[#DAE000]/50 rounded-full px-8 py-3 inline-flex flex-wrap items-center gap-x-4 gap-y-1">
          <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">The Unique Advantages</h2>
          <span className="text-[#EA5514] font-medium text-sm md:text-base">compared to traditional vaginoplasty methods</span>
        </div>
        
        <div className="space-y-6">
          {[
            {
              title: "Clinically Proven",
              text: "The Luohu Procedure has been performed in over 4,000 successful cases, making it one of the most widely applied vaginoplasty techniques in Asia, supported by extensive clinical documentation, published literature, and long-term follow-up demonstrating stable outcomes."
            },
            {
              title: "Autologous Peritoneum, Natural Regeneration",
              text: "The neovagina is lined with autologous peritoneum harvested from the rectovesical peritoneal recess (Douglas-pouch equivalent)—a surgically accessible peritoneal space between the bladder and rectum. This peritoneal tissue offers high biocompatibility and a low risk of rejection, while significantly reducing infection and graft-related complications. During the healing process, the peritoneum gradually undergoes epithelial transformation, forming tissue that closely resembles physiological vaginal mucosa, with good elasticity and self-lubricating properties. This reduces dryness and friction and contributes to improved long-term function and sexual life quality."
            },
            {
              title: "Minimally Invasive Laparoscopic Approach, Safe and Efficient",
              text: "The procedure is performed entirely laparoscopically, with an operative time of approximately 30–60 minutes and minimal blood loss (~20–30 ml). This approach reduces the risks of infection, rectal injury, and long-term complications, lowers anesthesia burden, and results in less postoperative pain and faster recovery."
            },
            {
              title: "Patented Device, Dual Guidance",
              text: "The procedure combines laparoscopic and transvaginal dual guidance with a hydrodissection protection technique and a patented instrument, the Peritoneal Pusher, enabling gentle, controlled, and reproducible advancement during neovaginal formation. This approach protects surrounding structures, preserves healthy tissue, and enhances surgical safety and standardization."
            },
            {
              title: "Improved Postoperative Compliance",
              text: "Compared with some traditional techniques, the Luohu Procedure requires less reliance on prolonged, high-intensity postoperative dilation, improving patient acceptance and long-term adherence."
            },
            {
              title: "Lower Complication Rates",
              text: "The technique reduces complications commonly associated with traditional vaginoplasty, including stenosis, fistula formation, tissue necrosis, and graft failure."
            },
            {
              title: "Adaptable to Selected Complex Cases",
              text: "In selected patients, the procedure may be combined with preservation or fusion of uterine remnants, allowing a small subset of individuals to retain potential physiological and functional capacity."
            }
          ].map((adv, idx) => (
            <div key={idx}>
              <p className="text-xs md:text-sm text-brand-green leading-relaxed">
                <span className="font-bold">{adv.title}</span><br />
                {adv.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <div className="bg-[#DAE000]/50 rounded-full px-8 py-3 inline-flex flex-wrap items-center gap-x-4 gap-y-1">
          <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">Development of Luohu Procedure</h2>
        </div>
        <div className="relative pl-8 border-l-2 border-[#9ACB5C] space-y-12">
          {TIMELINE_DATA.map((item, idx) => (
            <div key={idx} className="relative">
              <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-[#9ACB5C] border-4 border-white shadow-sm" />
              <div className="space-y-2">
                <button 
                  onClick={() => setExpandedTimeline(expandedTimeline === idx ? null : idx)}
                  className="flex items-center gap-2 group text-left"
                >
                  <span className="text-xs md:text-sm font-black text-[#EA5514] whitespace-nowrap">{item.year}</span>
                  <h3 className="text-sm md:text-base font-bold text-brand-green group-hover:text-[#EA5514] transition-colors">
                    {item.title}
                  </h3>
                  <div className={`transition-transform duration-300 ${expandedTimeline === idx ? 'rotate-90' : ''}`}>
                    <ChevronRight size={16} className="text-brand-green" />
                  </div>
                </button>
                <AnimatePresence>
                  {expandedTimeline === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="text-[10px] md:text-xs text-brand-green/80 leading-relaxed pt-2">
                        {item.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Publications Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <div className="bg-[#DAE000]/50 rounded-full px-8 py-3 inline-flex items-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">The Luohu Procedure Publication</h2>
        </div>
        <p className="text-xs md:text-sm text-brand-green font-bold italic">The Publications in English & Chinese</p>

        <div className="space-y-24 pt-12">
          {PUBLICATIONS_DATA.map((pub, idx) => (
            <div 
              key={pub.id} 
              className={`grid gap-12 items-center ${idx % 2 === 0 ? 'md:grid-cols-[1fr_1.5fr]' : 'md:grid-cols-[1.5fr_1fr]'}`}
            >
              <div className={`aspect-[3/4] bg-white rounded-3xl overflow-hidden shadow-xl ${idx % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                <img 
                  src={pub.imageUrl} 
                  alt={pub.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className={`space-y-6 ${idx % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                <h3 className="text-xl md:text-2xl font-bold text-[#EA5514] leading-tight">
                  {pub.title}
                </h3>
                <div className="space-y-1 text-[10px] md:text-xs text-brand-green/70 font-bold">
                  <p>{pub.journal}</p>
                  <p>{pub.date}</p>
                </div>
                <p className="text-xs md:text-sm text-brand-green leading-relaxed font-medium">
                  {pub.summary}
                </p>
                <a 
                  href={pub.pdfUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block text-[10px] md:text-xs text-brand-green underline underline-offset-4 hover:text-[#EA5514] transition-colors"
                >
                  Read the full study
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
