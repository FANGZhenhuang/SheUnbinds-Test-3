import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';

const STUDIES_DATA = [
  {
    id: 'study-1',
    title: "A Rare Case of Mayer-Rokitansky-Kuster-Hauser Syndrome Presenting with Acute Psychosis",
    category: "Psychiatry / Gynecology",
    date: "Apr 1, 2016",
    location: "India",
    institution: "Department of Psychiatry, Silchar Medical College & Hospital, Silchar, India",
    summary: "Psychosis may be an initial presentation of MRKH; suggests incorporating mental health evaluations into diagnosis.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/1.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/1.pdf"
  },
  {
    id: 'study-2',
    title: "Systematic Review of Psychological Outcomes in MRKH Syndrome",
    category: "Clinic Psychology / Gynecology",
    date: "Jan 21, 2020",
    location: "Italy",
    institution: "Catholic University of the Sacred Heart",
    summary: "MRKH negatively impacts self-esteem, body image, and intimate relationships. Emphasizes the need for long-term psychological support.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/2.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/2.pdf"
  },
  {
    id: 'study-3',
    title: "A Study on Depressive Symptoms in Chinese MRKH Patients",
    category: "Psychiatry / Obstetrics & Gynecology",
    date: "May/24/2020",
    location: "China",
    institution: "Beijing Union Medical College Hospital",
    summary: "Chinese MRKH patients are prone to depression; negative femininity identity, high neuroticism, and sexual dysfunction are key risk factors. Early screening and psychological support are recommended.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/3.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/3.pdf"
  },
  {
    id: 'study-4',
    title: "Relationship Between Illness Beliefs, Self-Identity, and Psychological Adjustment in MRKH",
    category: "Health Psychology",
    date: "Dec 2020",
    location: "UK",
    institution: "University of Birmingham",
    summary: "Illness coherence and positive identity integration can ease psychological burden; engulfment is a key predictor of depression and low self-esteem.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/4.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/4.pdf"
  },
  {
    id: 'study-5',
    title: "Psychosocial Outcomes After Vaginoplasty in MRKH Patients",
    category: "Obstetrics & Gynecology / Social Medicine",
    date: "Mar 2021",
    location: "Saudi Arabia",
    institution: "Umm Al-Qura University",
    summary: "Vaginoplasty improved sexual function, self-esteem, and marital satisfaction; WhatsApp peer support was positively influential.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/5.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/5.pdf"
  },
  {
    id: 'study-6',
    title: "Qualitative Study on First Medical Encounter of African Women with MRKH",
    category: "Sociology / Medical Anthropology",
    date: "Dec 15, 2021",
    location: "France / Multiple African Nations",
    institution: "Collaboration: Côte d'Ivoire, Senegal, Cameroon",
    summary: "Cultural and religious factors shape African women's MRKH diagnosis experience; calls for improved medical communication and psychosocial support.",
    imageUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/6.png",
    pdfUrl: "https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/Study/6.pdf"
  }
];

export default function OurCause() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let intervalId: NodeJS.Timeout;

    const startAutoScroll = () => {
      intervalId = setInterval(() => {
        if (container) {
          const cardWidth = container.querySelector('button')?.clientWidth || 256;
          const gap = 16;
          const scrollAmount = cardWidth + gap;
          const maxScroll = container.scrollWidth - container.clientWidth;
          
          if (container.scrollLeft >= maxScroll - 10) {
            container.scrollTo({ left: 0, behavior: 'smooth' });
            setActiveIndex(0);
          } else {
            container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            const nextIndex = Math.min(
              Math.floor((container.scrollLeft + scrollAmount) / scrollAmount),
              STUDIES_DATA.length - 1
            );
            setActiveIndex(nextIndex);
          }
        }
      }, 3000);
    };

    const stopAutoScroll = () => clearInterval(intervalId);

    startAutoScroll();

    container.addEventListener('mouseenter', stopAutoScroll);
    container.addEventListener('mouseleave', startAutoScroll);

    return () => {
      stopAutoScroll();
      container.removeEventListener('mouseenter', stopAutoScroll);
      container.removeEventListener('mouseleave', startAutoScroll);
    };
  }, []);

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
            Our Course
          </h1>
          <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] text-brand-green font-medium mb-8">
            Unseen Realities
          </h2>
          
          <p className="max-w-3xl text-brand-green/90 text-sm md:text-base leading-relaxed font-medium">
            <span className="italic font-bold">She Unbinds</span> champions girls and women born with <span className="font-bold">CAFTR</span> (Congenital Anomalies of the Female Reproductive Tract) — including <span className="font-bold">MRKH syndrome</span> (vaginal and uterine agenesis) — on their journey to reclaim bodily autonomy, sexual dignity, and pleasure.
          </p>
        </motion.div>
      </section>

      {/* What is CAFRT Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <div className="bg-[#DAE000]/50 rounded-full px-8 py-3 inline-flex flex-wrap items-center gap-x-4 gap-y-1">
          <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">What is CAFRT?</h2>
          <span className="text-[#EA5514] font-medium text-sm md:text-base">Congenital Anomalies of the Female Reproductive Tract</span>
        </div>

        <div className="bg-gradient-to-r from-[#F2C984] to-[#D9ECB0] rounded-xl p-6 text-center max-w-2xl mx-auto">
          <p className="text-base md:text-lg font-medium text-[#1E4F33] mb-1">“Silence is not the absence of voice, but the presence of constraint.”</p>
          <p className="text-xs md:text-sm text-[#1E4F33]/80">Arundhati Roy | Writer and Public Intellectual, India, 1961–</p>
        </div>

        <div className="space-y-8">
          <p className="text-brand-green text-sm md:text-base">In mammalian embryos, three key structures are involved in shaping the female reproductive tract.</p>
          
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-3">
              <div className="aspect-square rounded-sm">
                <img 
                  src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/WhatisCAFRT/1.png" 
                  alt="Anatomy Illustration" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[9px] text-brand-green/60 italic leading-tight">
                Image from Henry Gray, Anatomy, Descriptive and Applied, 1913, p. 1416 (public domain).
              </p>
            </div>

            <div className="space-y-6 text-brand-green">
              <p className="font-bold text-sm md:text-base">For human female:</p>
              <ul className="space-y-6 text-xs md:text-sm leading-relaxed">
                <li className="flex gap-2">
                  <span>•</span>
                  <span><span className="italic font-bold underline decoration-[#EA5514] underline-offset-5">Müllerian ducts</span> (about weeks 6–12 of pregnancy) → grow into the fallopian tubes, uterus, cervix, and the upper part of vagina.</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span><span className="italic font-bold underline decoration-[#9ACB5C] underline-offset-5">Wolffian ducts</span> (present from about week 4, then fade by the end of the first trimester) → help guide early development of the Müllerian ducts but then disappear in females because there is no testosterone to maintain them.</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span><span className="italic font-bold underline decoration-[#DAE000] underline-offset-5">Urogenital sinus</span> (begins dividing around weeks 4–7) → forms the lower part of the vagina, the urethra, the bladder, and the external opening area (vestibule).</span>
                </li>
              </ul>
              <p className="text-xs md:text-sm pt-2">
                The critical window for female reproductive tract development is roughly weeks 4–12 of pregnancy.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="aspect-[21/9] rounded-sm">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/WhatisCAFRT/2.png" 
              alt="Embryological Development Illustration" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-[9px] text-brand-green/60 italic max-w-4xl leading-tight">
            European Society of Radiology. (n.d.). Embryological development of the female reproductive tract [Infographic]. Based on Robbins, J. B., et al. (2015). <a href="https://doi.org/10.1002/jmri.24771" target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-green transition-colors">Müllerian duct anomalies: Embryological development, classification, and MRI assessment. Journal of Magnetic Resonance Imaging, 41(1), 1–12.</a>
          </p>
        </div>

        <div className="space-y-6 text-brand-green leading-relaxed text-sm md:text-base">
          <p>If these steps are disrupted, it can lead to CAFRT (Congenital Anomalies of the Female Reproductive Tract).</p>
          <p className="text-xs md:text-sm text-brand-green/90">
            The exact reasons for such interruptions are not fully known: research suggests they arise from a mix of genetic, epigenetic, and environmental factors, but in most cases the cause cannot be clearly identified. One of the most common indicators of such structural differences is the absence of menstruation during puberty, or menstruation accompanied by severe pain.
          </p>
        </div>
      </section>

      {/* How We Understand Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <div className="bg-[#DAE000]/50 rounded-full px-8 py-3 inline-flex flex-wrap items-center gap-x-4 gap-y-1">
          <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">How We Understand This Unseen Reality</h2>
        </div>

        <div className="bg-gradient-to-r from-[#F2C984] to-[#D9ECB0] rounded-xl p-6 text-center max-w-2xl mx-auto">
          <p className="text-base md:text-lg font-medium text-[#1E4F33] mb-1">“The body is not a thing; it is a situation.”</p>
          <p className="text-xs md:text-sm text-[#1E4F33]/80">— Simone de Beauvoir, Philosopher, France, 1908–1986</p>
        </div>

        <div className="space-y-6 text-brand-green/90 text-xs md:text-sm leading-relaxed max-w-5xl mx-auto font-normal">
          <p>Based on aggregated prevalence data for each subtype, CAFRT conditions are estimated to affect at least 21–28 million women worldwide. The true number is likely higher due to underdiagnosis, especially in low-resource settings.</p>
          <p>She Unbinds classifies CAFRT into seven levels based on their impact on sexual function and fertility — from mild to severe — to promote understanding, reduce silence, and connect women to appropriate care.</p>
          <p>We also focus on surgical solutions on conditions that may require creating vaginal canal— such as MRKH (vaginal/uterine agenesis) and transverse vaginal septum (level 4 – 6 stated below)</p>
          <p>Beyond supporting individuals, She Unbinds is committed to addressing the systematic neglect that leaves this community invisible in healthcare, education, and social discourse.</p>
        </div>

        <div className="grid md:grid-cols-[2fr_3fr] gap-8 items-start">
          {/* Left Column: Levels 1-3 */}
          <div className="space-y-6">
            <LevelCard 
              level="1"
              title={
                <TooltipLink 
                  tooltipText={`WHO, UN Women & OHCHR, Eliminating virginity testing: An interagency statement (2018):\n“There is no known examination that can prove whether a woman or girl has had sex. The hymen\n(also called the vaginal corona) varies in appearance and may be stretched for many reasons other\nthan sexual intercourse.”`}
                  className="no-underline"
                >
                  Imperforate Hymen
                </TooltipLink>
              }
              color="#E4E67D"
              textColor="#1E4F33"
            >
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm">
                <li>
                  <TooltipLink 
                    href="https://www.rfsu.se/eng/about-the-vaginal-corona/"
                    tooltipText={`The term vaginal corona is used in accordance with the terminology recommended by the Swedish Association for Sexuality Education (RFSU), which replaced hymen to emphasize anatomical diversity and remove cultural misconceptions about “virginity.” RFSU (Riksförbundet för Sexuell Upplysning). (2009). The Vaginal Corona: Myths Surrounding Virginity. Stockholm: RFSU. Retrieved from https://www.rfsu.se/eng/about-the-vaginal-corona/`}
                  >
                    The Vaginal Corona
                  </TooltipLink> (hymenal membrane) completely blocks menstrual flow.
                </li>
                <li>Symptoms: Cyclical abdominal pain, no visible menstruation.</li>
                <li>Sexual impact: Intercourse may be difficult or painful before treatment.</li>
                <li>Fertility: Fully preserved after minor surgical correction.</li>
                <li>Global incidence: <TooltipLink 
                    href="https://doi.org/10.1097/grf.0000000000000542"
                    tooltipText={`Debiec, Katherine E., and Anne-Marie E. Amies Oelschlager. “Uterovaginal Anomalies: A Guide for the Generalist ObstetricianGynecologist.” Clinical Obstetrics & Gynecology, vol. 63, no. 3, 22 May 2020, pp. 512–527, https://doi.org/10.1097/grf.0000000000000542.`}
                  >~1/1,000 to 1/2,000 (0.05–0.1%)</TooltipLink>.</li>
                <li>Estimated affected women worldwide: <TooltipLink 
                    href="https://my.clevelandclinic.org/health/diseases/16270-cloacal-malformations"
                    tooltipText={`“Cloacal Malformations: Treatment, Tests & Recovery.” Cleveland Clinic, my.clevelandclinic.org/health/diseases/16270-cloacal-malformations`}
                  >~2.1–4.3 million</TooltipLink>.</li>
                <li><TooltipLink 
                    href="https://doi.org/10.3390/jcm8010056"
                    tooltipText={`Lee, Keum Hwa, et al. “Imperforate Hymen: A Comprehensive Systematic Review.” Journal of Clinical Medicine, vol. 8, no. 1, 7 Jan. 2019, www.ncbi.nlm.nih.gov/pmc/articles/PMC6352236/, https://doi.org/10.3390/jcm8010056`}
                  >"one of the most common"</TooltipLink> obstructive reproductive tract anomalies.</li>
              </ul>
            </LevelCard>

            <LevelCard 
              level="2"
              title="Low Transverse Vaginal Atresia (Type I)"
              color="#E4E67D"
              textColor="#1E4F33"
            >
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm">
                <li>Partial atresia of the lower vaginal canal, with incomplete canalization.</li>
                <li>Symptoms: Obstructed or reduced menstrual flow, discomfort during intercourse.</li>
                <li>Sexual impact: Painful or difficult penetrative intercourse until surgically corrected.</li>
                <li>Fertility: Usually unaffected.</li>
                <li>Global incidence: <TooltipLink 
                    href="https://obgynkey.com/abnormal-development-of-the-female-genital-tract/"
                    tooltipText={`UFO Themes. “Abnormal Development of the Female Genital Tract.” Obgyn Key, 9 Apr. 2017, obgynkey.com/abnormal-development-of-the-female-genital-tract/.`}
                  >~1/30,000 to 1/80,000</TooltipLink>.</li>
                <li>Estimated affected women worldwide: ~5,000–40,000.</li>
              </ul>
            </LevelCard>

            <LevelCard 
              level="3"
              title="Uterine Cavity Anomalies"
              subtitle="(e.g., Septate Uterus, Robert's Uterus, Functional Abnormalities)"
              color="#E4E67D"
              textColor="#1E4F33"
            >
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm">
                <li>Structural or functional irregularities inside the uterus.</li>
                <li>Symptoms: Often asymptomatic; may cause pain or menstrual irregularities.</li>
                <li>Sexual impact: Typically normal sex life; some cases may have discomfort.</li>
                <li>Fertility: Increased risk of miscarriage, preterm birth, or ectopic pregnancy.</li>
                <li>Global incidence: ~<TooltipLink 
                    href="https://doi.org/10.3390/jcm8010056"
                    tooltipText={`Lee, Keum Hwa, et al. “Imperforate Hymen: A Comprehensive Systematic Review.” Journal of Clinical Medicine, vol. 8, no. 1, 7 Jan. 2019, www.ncbi.nlm.nih.gov/pmc/articles/PMC6352236/, https://doi.org/10.3390/jcm8010056`}
                  >1/200</TooltipLink> (rare subtypes ~1/76,000–100,000).</li>
                <li>Estimated affected women worldwide: ~<TooltipLink 
                    href="https://obgynkey.com/abnormal-development-of-the-female-genital-tract/?utm_medium=email&utm_source=transaction&client=bot&client=bot&client=bot#:~:text=The%20prevalence%20of%20uterine%20anomalies"
                    tooltipText={`https://obgynkey.com/abnormal-development-of-the-female-genital-tract/?utm_medium=email&utm_source=transaction&client=bot&client=bot&client=bot#:~:text=The%20prevalence%20of%20uterine%20anomalies`}
                  >21.5 million</TooltipLink> (for septate uterus; rare subtypes much fewer).</li>
              </ul>
            </LevelCard>
          </div>

          {/* Right Column: Levels 4-7 */}
          <div className="space-y-6">
            <LevelCard 
              level="4"
              title="Mid/Upper Transverse Vaginal Atresia (Type II)"
              color="#F28C5E"
              textColor="white"
            >
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm text-brand-green">
                <li>Complete atresia of the mid or upper vaginal canal. A solid congenital tissue segment completely blocks the vaginal canal in the mid or upper portion.</li>
                <li>Symptoms: Menstrual blood retention (hematocolpos), cyclic pelvic pain, primary amenorrhea in some cases.</li>
                <li>Sexual impact: Penetrative intercourse impossible without surgical reconstruction.</li>
                <li>Fertility: Possible if uterus is normal and menstrual flow restored.</li>
                <li>Global incidence: ~1/10,000.</li>
                <li>Estimated affected women worldwide: ~0.43 million.</li>
              </ul>
              <p className="text-[10px] md:text-xs italic mt-4 text-brand-green/70">She Unbinds supports access to safe surgical solutions for these cases.</p>
            </LevelCard>

            <LevelCard 
              level="5"
              title="Complete Vaginal Agenesis + Cervical Agenesis"
              color="#F28C5E"
              textColor="white"
            >
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm text-brand-green">
                <li>Complete absence of the vaginal canal, often accompanied by absence or non-functionality of the cervix.</li>
                <li>Symptoms: Primary amenorrhea, inability to have penetrative intercourse.</li>
                <li>Sexual impact: Requires surgical creation of a neovagina.</li>
                <li>Fertility: Severely compromised; most cases have abnormal or absent uterus.</li>
                <li>Global incidence: ~1/50,000.</li>
                <li>Estimated affected women worldwide: ~86,000. (Only a few hundred cases have been reported in medical literature over decades)</li>
              </ul>
              <p className="text-[10px] md:text-xs italic mt-4 text-brand-green/70">She Unbinds supports access to safe surgical solutions for these cases.</p>
            </LevelCard>

            <LevelCard 
              level="6"
              title="MRKH Syndrome (Mayer–Rokitansky–Küster–Hauser Syndrome)"
              subtitle="– more details (hyperlink What is MRKH)"
              color="#F28C5E"
              textColor="white"
            >
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm text-brand-green">
                <li>Complete absence of the vaginal canal, often accompanied by absence or non-functionality of the cervix.</li>
                <li>Symptoms: Primary amenorrhea, inability to have penetrative intercourse.</li>
                <li>Sexual impact: Requires surgical creation of a neovagina.</li>
                <li>Fertility: Severely compromised; most cases have abnormal or absent uterus.</li>
                <li>Global incidence: <TooltipLink 
                    href="https://doi.org/10.18203/2320-1770.ijrcog20163462"
                    tooltipText={`Selvaraj Lakshmy, and Nity Rose. “Congenital Absence of Uterine Cervix.” International Journal of Reproduction Contraception Obstetrics and Gynecology, 1 Jan. 2016, pp. 3634–3636, https://doi.org/10.18203/2320-1770.ijrcog20163462`}
                  >~1/50,000</TooltipLink>.</li>
                <li>Estimated affected women worldwide: ~86,000. (<TooltipLink 
                    href="https://doi.org/10.1016/j.fertnstert.2020.02.006"
                    tooltipText={`Mikos, Themistoklis, et al. “Current Knowledge about the Management of Congenital Cervical Malformations: A Literature Review.” Fertility and Sterility, vol. 113, no. 4, Apr. 2020, pp. 723–732, https://doi.org/10.1016/j.fertnstert.2020.02.006`}
                  >Only a few hundred cases</TooltipLink> have been reported in medical literature over decades)</li>
              </ul>
              <p className="text-[10px] md:text-xs italic mt-4 text-brand-green/70">She Unbinds supports access to safe surgical solutions for these cases.</p>
            </LevelCard>

            <div className="bg-[#F28C5E] rounded-full px-6 py-2 text-center">
              <p className="text-[10px] md:text-xs font-bold text-white">She Unbinds supports access to safe surgical solutions for level 4, 5 and 6 cases.</p>
            </div>

            <LevelCard 
              level="7"
              title="Cloacal Malformation (Persistent Cloaca; UrogenitalSinus Spectrum)"
              color="#C94C33"
              textColor="white"
            >
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm text-brand-green">
                <li>Symptoms: A single perineal opening with a shared channel for urinary, genital and intestinal tracts; may present prenatally or at birth with pelvic/abdominal mass from hydrocolpos/hydrometrocolpos, urinary tract dilation (hydronephrosis), and anorectal malformation. In adolescence/adulthood, possible dyspareunia or menstrual outflow issues if reconstruction is incomplete.</li>
                <li>Sexual impact: Variable. Many patients require vaginal reconstruction; with expert care, good sexual function is achievable, supported by pelvicfloor therapy and psychosexual counseling.</li>
                <li>Fertility: Individualized. Pregnancy is possible after reconstruction but often highrisk and should be managed in tertiary centers (urogynecology + maternalfetal medicine). Assisted reproduction may be considered depending on anatomy.</li>
                <li>Global incidence: ~1/20,000–1/50,000 female births.</li>
                <li>Estimated affected women worldwide: ~80,000–200,000 (orderofmagnitude estimate; varies with diagnostic definitions and survival).</li>
              </ul>
            </LevelCard>
          </div>
        </div>
      </section>

      {/* Global Stigmatization Section */}
      <section className="py-20 px-6 bg-brand-beige/10">
        <div className="max-w-6xl mx-auto">
          {/* Title Section */}
          <div className="bg-[#DAE000]/50 rounded-full px-8 py-3 inline-flex flex-wrap items-center gap-x-4 gap-y-1 mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">Global Stigmatization on CAFRT Including MRKH Syndrome</h2>
            <span className="text-[#EA5514] font-medium text-sm md:text-base">(CRAFT: Congenital Anomalies of the Female Reproductive Tract)</span>
          </div>

          {/* Quote Section */}
          <div className="bg-gradient-to-r from-[#F2C984] to-[#D9ECB0] rounded-xl p-6 text-center max-w-4xl mx-auto mb-12">
            <p className="text-base md:text-lg font-medium text-[#1E4F33] mb-1">"When an experience can only be named by others, that in itself is a form of violence."</p>
            <p className="text-xs md:text-sm text-[#1E4F33]/80">— Gayatri Chakravorty Spivak, Postcolonial Theorist and Literary Critic, India / United States, 1942–</p>
          </div>

          {/* Body Text */}
          <div className="space-y-6 text-brand-green/90 text-xs md:text-sm leading-relaxed max-w-5xl mx-auto font-normal mb-16">
            <p>In many cultures, the vagina and uterus are constructed as more than an organ.</p>
            <p>It carries layers of social meanings — as a symbol of chastity, a measure of a woman's worth, and even a bearer of family honor.</p>
            <p>Because of this, any atypical symptom related to the reproductive system is often cloaked in silence, stigma, and shame.</p>
            <p>Above stated congenital differences are not merely medical conditions — they are deeply tied to issues of bodily autonomy and gendered stigma.</p>
            <p>Across cultures and history, women born with atypical reproductive anatomy — such as absent or underdeveloped vagina or uterus— are often subjected to deep stigma. These conditions are not simply seen as medical, but as moral or spiritual failings.</p>
            <p>These profound medical, cultural, and psychological barriers that prevent them from fully embracing healthy femininity and living authentically as themselves.</p>
          </div>

          {/* Interactive Image Map */}
          <div className="relative w-full aspect-[4/3] md:aspect-[3/2] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/GlobalStigmatizationonCAFRT/map.png" 
              alt="Global Stigma Map" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* What is MRKH? Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <div className="bg-[#DAE000]/50 rounded-full px-8 py-3 inline-flex flex-wrap items-center gap-x-4 gap-y-1">
          <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">What is MRKH?</h2>
        </div>

        <div className="space-y-6 text-brand-green/90 text-xs md:text-sm leading-relaxed max-w-5xl">
          <p><TooltipLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1832178/" tooltipText="https://pmc.ncbi.nlm.nih.gov/articles/PMC1832178/">A congenital disorder</TooltipLink> affecting the development of the female reproductive system. These women often face isolation and self-denial due to delayed diagnosis, being misunderstood by society as "incomplete women." They urgently require professional medical interventions and long-term psychological support.</p>
          <p>The global incidence rate is <TooltipLink href="https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2018/01/mullerian-agenesis-diagnosis-management-and-treatment" tooltipText="https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2018/01/mullerian-agenesis-diagnosis-management-and-treatment">approximately 1 in every 4,500 to 5,000</TooltipLink> female newborns. Particularly in the Global South, many patients remain undiagnosed due to shame, misdiagnosis, or lack of medical resources. In remote areas, they may never receive proper gynecological examinations throughout their lives. The lack of societal awareness about amenorrhea (absence of menstruation) contributes to low healthcare-seeking rates.</p>
          <p><TooltipLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7439721/" tooltipText="https://pmc.ncbi.nlm.nih.gov/articles/PMC7439721/">Type 1 MRKH (Typical)</TooltipLink>: stated as above — 70%</p>
          <p><TooltipLink href="https://doi.org/10.1186/s13023-020-01491-9" tooltipText="Herlin, Morten Krogh, et al. “Mayer-Rokitansky-Küster-Hauser (MRKH) Syndrome: A Comprehensive Update.” Orphanet Journal of Rare Diseases, vol. 15, no. 1, 20 Aug. 2020, https://doi.org/10.1186/s13023-020-01491-9.">Type 2 MRKH (Atypical)</TooltipLink>: Similar vaginal absence or shortening, with additional developmental anomalies in other organs (commonly kidneys or spine) — 30%</p>
        </div>

        <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden">
          <img 
            src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/WhatisMRKH/1.png" 
            alt="MRKH Anatomy Comparison" 
            className="w-full h-auto rounded-3xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Why is MRKH Syndrome Not Detected During Prenatal Screening? Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <div className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514] leading-tight max-w-3xl">
            Why is MRKH Syndrome Not Detected During Prenatal Screening?
          </h2>
          <p className="text-brand-green/90 text-xs md:text-sm leading-relaxed max-w-4xl">
            MRKH Syndrome is a congenital condition characterized by developmental abnormalities of the female internal reproductive organs (uterus and vagina), but these abnormalities are often difficult to detect during the fetal period for the following reasons:
          </p>
        </div>

        <div className="grid md:grid-cols-[1fr_2fr] gap-8 items-center">
          <div className="aspect-square rounded-2xl overflow-hidden shadow-lg bg-white/5">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/WhatisMRKH/2.png" 
              alt="Prenatal Screening" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="bg-[#DAE000]/26 rounded-3xl p-8 space-y-6">
            <ul className="space-y-6 text-xs md:text-sm text-brand-green leading-relaxed">
              <li className="flex gap-3">
                <span className="text-[#EA5514] font-bold">•</span>
                <p>The uterus in a female fetus is naturally very small, and even if developmental abnormalities exist, ultrasound imaging struggles to definitively identify the absence or underdevelopment of the uterus.</p>
              </li>
              <li className="flex gap-3">
                <span className="text-[#EA5514] font-bold">•</span>
                <p>MRKH patients have a normal female karyotype (46,XX) with no genetic abnormalities, so routine tests like Down syndrome screening or amniocentesis cannot detect the condition.</p>
              </li>
              <li className="flex gap-3">
                <span className="text-[#EA5514] font-bold">•</span>
                <p>Unless there are obvious associated urinary or skeletal abnormalities (e.g., absent kidney or spina bifida), it is challenging to suspect MRKH prenatally.</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* MRKH Syndrome Diagnosis and Confirmation Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-8">
        <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">MRKH Syndrome Diagnosis and Confirmation</h2>
        <div className="space-y-4 text-brand-green/90 text-xs md:text-sm leading-relaxed max-w-4xl">
          <p>Diagnosis is typically made during adolescence due to the absence of menstruation, confirmed through gynecological examination, ultrasound, or magnetic resonance imaging (MRI).</p>
          <p>In some cases, chromosomal testing may be required to rule out other conditions.</p>
        </div>
      </section>

      {/* The Undertreatment of MRKH Globally Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">The Undertreatment of MRKH Globally</h2>
        
        <div className="grid md:grid-cols-[3fr_1fr] gap-12 items-start">
          <div className="space-y-6 text-brand-green/90 text-xs md:text-sm leading-relaxed">
            <p>MRKH syndrome is a congenital condition, characterized by the absence or underdevelopment of the uterus and vaginal canal, and has been present throughout human history. It poses significant challenges medically and socially. Globally, many women with MRKH experience undertreatment due to various factors:</p>
            <div className="bg-[#DAE000]/26 rounded-3xl p-8 space-y-6">
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-[#EA5514] font-bold">•</span>
                  <p>Lack of Awareness and Diagnosis: Many women remain undiagnosed or misdiagnosed due to limited access to specialized healthcare, especially in low-resource settings.</p>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#EA5514] font-bold">•</span>
                  <p>Cultural Stigma: In numerous cultures, including China and India, the social stigma attached to infertility and atypical reproductive anatomy deters women from seeking care.</p>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#EA5514] font-bold">•</span>
                  <p>Limited Access to Effective Treatment: Surgical and non-surgical treatments, such as vaginoplasty or vaginal dilators, require specialized expertise often unavailable or inaccessible.</p>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#EA5514] font-bold">•</span>
                  <p>Cost and Healthcare Inequities: Treatment can be expensive, and healthcare infrastructure disparities further limit the availability of appropriate interventions.</p>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#EA5514] font-bold">•</span>
                  <p>Psychosocial Barriers: The stigma can contribute to social isolation and mental health issues, reducing treatment adherence and follow-up care.</p>
                </li>
              </ul>
            </div>
          </div>
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl mt-0">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/WhatisMRKH/3.png" 
              alt="Global Undertreatment Map" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* MRKH Prevalence and Diagnosis in China and India Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <h2 className="text-2xl md:text-3xl font-bold text-[#EA5514]">MRKH Prevalence and Diagnosis in China and India</h2>
        
        <div className="bg-[#DAE000]/26 rounded-3xl p-8 md:p-12">
          <ul className="space-y-6 text-xs md:text-sm text-brand-green leading-relaxed">
            <li className="flex gap-4">
              <span className="text-[#EA5514] font-bold">•</span>
              <p>In both countries, it is estimated that over 150,000 women are living with MRKH or related congenital conditions involving vaginal agenesis or atresia, sharing similar embodied experiences.</p>
            </li>
            <li className="flex gap-4">
              <span className="text-[#EA5514] font-bold">•</span>
              <p>In China, about 10-20% of these women (roughly 14,000 to 30,000) are diagnosed.</p>
            </li>
            <li className="flex gap-4">
              <span className="text-[#EA5514] font-bold">•</span>
              <p>Of those diagnosed, 50% to more than 50% (7,000 - 15,000) have undergone treatment.</p>
            </li>
            <li className="flex gap-4">
              <span className="text-[#EA5514] font-bold">•</span>
              <p>In India, only about 3-5% (4,200 - 7,500) receive diagnosis.</p>
            </li>
            <li className="flex gap-4">
              <span className="text-[#EA5514] font-bold">•</span>
              <p>Of the diagnosed women in India, around 30% (1,400 - 3,000) have undergone treatment.</p>
            </li>
          </ul>
        </div>

        <div className="space-y-12">
          <p className="text-brand-green/90 text-xs md:text-sm leading-relaxed max-w-4xl">
            The numbers are plausible estimates based on population size and reported percentages in academic literature, though regional variation exists.
          </p>
          
          <div className="aspect-[16/10] w-full max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/3-OurCourse/WhatisMRKH/4.png" 
              alt="Community Impact" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Connect With Us Invitation */}
      <section className="py-16 px-6 max-w-6xl mx-auto flex justify-center">
        <div className="bg-[#DAE000]/50 rounded-full px-12 py-4 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-[#EA5514] mb-1 uppercase tracking-wide">
            WE WARMLY INVITE YOU TO CONNECT WITH US !
          </h2>
          <a 
            href="mailto:voice@she-unbinds.org" 
            className="text-[#EA5514] font-medium text-sm md:text-lg hover:underline flex items-center justify-center gap-2"
          >
            hyperlink <span className="text-brand-green">→</span> voice@she-unbinds.org
          </a>
        </div>
      </section>

      {/* Studies Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <div className="flex items-center gap-3 text-brand-green font-bold text-sm md:text-base">
          <div className="w-6 h-6 rounded-full bg-[#9ACB5C] flex items-center justify-center text-white">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </div>
          <h3>Existing psychological and sociological studies on MRKH syndrome in various countries</h3>
        </div>

        {/* Carousel */}
        <div className="relative group">
          <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory cursor-grab active:cursor-grabbing"
          >
            {STUDIES_DATA.map((study) => (
              <button 
                key={study.id}
                onClick={() => {
                  const el = document.getElementById(study.id);
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="flex-none w-48 md:w-64 aspect-[3/4] bg-white rounded-xl shadow-md overflow-hidden snap-start transition-transform hover:scale-[1.02]"
              >
                <img 
                  src={study.imageUrl} 
                  alt={study.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Intro Paragraph */}
        <div className="space-y-6 text-brand-green/90 text-xs md:text-sm leading-relaxed max-w-5xl font-medium">
          <p>
            <span className="font-bold">MRKH (Mayer-Rokitansky-Küster-Hauser) syndrome</span>, a congenital condition characterized by vaginal and uterine agenesis in individuals with typical female karyotypes, often results in significant psychological and social challenges.
          </p>
          <p>
            Beyond its physical manifestations, <span className="font-bold">MRKH</span> affects female identity formation, mental health, sexual function, and social relationships. Recent studies have begun to address the psychosocial dimensions of this syndrome across different cultural and medical contexts.
          </p>
          <p>
            The following chapter presents a selection of international researches examining psychological symptoms, treatment outcomes, identity processes, and their influence of cultural and social support systems in individuals with <span className="font-bold">MRKH</span>. Together, these studies highlight the need for integrated psychological care, early screening, and culturally sensitive support to improve patient well-being.
          </p>
        </div>

        {/* Detailed List */}
        <div className="space-y-24 pt-12">
          {STUDIES_DATA.map((study, idx) => (
            <div 
              key={study.id} 
              id={study.id} 
              className={`grid gap-12 items-center scroll-mt-32 ${idx % 2 === 0 ? 'md:grid-cols-[1.5fr_1fr]' : 'md:grid-cols-[1fr_1.5fr]'}`}
            >
              <div className={`space-y-6 ${idx % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                <h3 className="text-xl md:text-2xl font-bold text-[#EA5514] leading-tight">
                  {study.title}
                </h3>
                <div className="space-y-1 text-[10px] md:text-xs text-brand-green/70 font-bold">
                  <p>{study.category}</p>
                  <p>{study.date}, {study.location},</p>
                  <p>{study.institution}</p>
                </div>
                <p className="text-xs md:text-sm text-brand-green leading-relaxed font-medium">
                  {study.summary}
                </p>
                <a 
                  href={study.pdfUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block text-[10px] md:text-xs text-brand-green underline underline-offset-4 hover:text-[#EA5514] transition-colors"
                >
                  Read the full study
                </a>
              </div>
              <div className={`aspect-[3/4] bg-white rounded-3xl overflow-hidden shadow-xl ${idx % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                <img 
                  src={study.imageUrl} 
                  alt={study.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function TooltipLink({ 
  href, 
  children, 
  tooltipText,
  className = ""
}: { 
  href?: string; 
  children: React.ReactNode; 
  tooltipText?: string;
  className?: string;
}) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <span className="relative inline-block">
      <span
        onMouseEnter={() => tooltipText && setIsHovered(true)}
        onMouseLeave={() => tooltipText && setIsHovered(false)}
        className={`underline decoration-brand-green/30 underline-offset-4 cursor-pointer hover:text-brand-green transition-colors ${className}`}
        onClick={(e) => {
          if (href) {
            e.stopPropagation();
            window.open(href.startsWith('http') ? href : `https://${href}`, '_blank', 'noopener,noreferrer');
          }
        }}
      >
        {children}
      </span>
      
      <AnimatePresence>
        {isHovered && tooltipText && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50 w-64 md:w-80 p-3 rounded-lg shadow-xl text-[10px] md:text-xs pointer-events-none"
            style={{ backgroundColor: '#C5E790' }}
          >
            <div style={{ color: '#1E4F33' }} className="font-medium leading-tight whitespace-pre-wrap break-words">
              {tooltipText}
            </div>
            {/* Tooltip Arrow */}
            <div 
              className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent"
              style={{ borderTopColor: '#C5E790' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}

function LevelCard({ 
  level, 
  title, 
  subtitle, 
  color, 
  textColor, 
  children 
}: { 
  level: string; 
  title: React.ReactNode; 
  subtitle?: string; 
  color: string; 
  textColor: string; 
  children: React.ReactNode;
}) {
  const [isRevealed, setIsRevealed] = React.useState(false);

  // Level 1-3 use 50% opacity of #E4E67D for content background
  const contentBgColor = color === '#E4E67D' ? '#E4E67D80' : `${color}33`;

  return (
    <div className="flex flex-col">
      <button 
        onClick={() => setIsRevealed(!isRevealed)}
        className="text-left transition-transform active:scale-[0.98]"
      >
        <div 
          style={{ backgroundColor: color }}
          className="rounded-t-2xl p-4 md:p-6"
        >
          <div className="flex flex-col">
            <span 
              style={{ color: textColor }}
              className="text-sm md:text-base font-bold uppercase tracking-wider mb-1"
            >
              Level {level}
            </span>
            <h3 
              style={{ color: textColor }}
              className="text-lg md:text-xl font-bold leading-tight"
            >
              {title}
            </h3>
            {subtitle && (
              <p 
                style={{ color: textColor }}
                className="text-[10px] md:text-xs mt-1 opacity-80"
              >
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </button>
      
      <AnimatePresence>
        {isRevealed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: isRevealed ? 'auto' : 0, opacity: isRevealed ? 1 : 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={isRevealed ? "overflow-visible" : "overflow-hidden"}
          >
            <div 
              style={{ backgroundColor: contentBgColor }}
              className="rounded-b-2xl p-6 md:p-8 text-brand-green"
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
