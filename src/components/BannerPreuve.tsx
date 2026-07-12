import React from 'react';
import { Award, Users, Globe, Smile } from 'lucide-react';
import { motion } from 'motion/react';

export interface BannerPreuveProps {
  customStats?: {
    students?: string;
    countries?: string;
    satisfaction?: string;
    coaches?: string;
  };
}

export default function BannerPreuve({ customStats }: BannerPreuveProps) {
  const stats = [
    {
      id: 'stat-students',
      icon: <Users className="w-5 h-5 text-[#F4A300]" />,
      value: customStats?.students || '3 000+',
      label: 'Apprenants formés',
      desc: 'En Côte d\'Ivoire & diaspora'
    },
    {
      id: 'stat-countries',
      icon: <Globe className="w-5 h-5 text-[#14B8A6]" />,
      value: customStats?.countries || '8+ Pays',
      label: 'Afrique de l\'Ouest',
      desc: 'RDC, Sénégal, Mali, Togo...'
    },
    {
      id: 'stat-satisfaction',
      icon: <Smile className="w-5 h-5 text-[#BE185D]" />,
      value: customStats?.satisfaction || '98.5%',
      label: 'Taux de satisfaction',
      desc: 'Mesuré par audit indépendant'
    },
    {
      id: 'stat-coaches',
      icon: <Award className="w-5 h-5 text-blue-500" />,
      value: customStats?.coaches || '75+ Coachs',
      label: 'Mentors diplômés' ,
      desc: 'Locaux et internationaux'
    }
  ];

  return (
    <section className="bg-white border-y border-gray-100 py-8 shadow-xs" id="proof-banner-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start"
              id={stat.id}
            >
              <div className="p-3 bg-gray-50 rounded-xl flex items-center justify-center shrink-0">
                {stat.icon}
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight font-sans">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-gray-900 font-sans">
                  {stat.label}
                </div>
                <div className="text-[10px] text-gray-400 font-medium">
                  {stat.desc}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Row as per spec requirement */}
        <div className="mt-8 pt-6 border-t border-gray-50 flex flex-wrap gap-4 items-center justify-between">
          <div className="text-xs font-bold uppercase tracking-wider text-gray-400 font-sans">
            Préparation Officielle Accréditée :
          </div>
          <div className="flex flex-wrap gap-3 items-center" id="cert-logos-row">
            <span className="px-3.5 py-1.5 bg-[#FAF5FF] border border-purple-100 text-purple-700 font-bold text-xs rounded-lg tracking-wider shadow-2xs font-mono">
              TOEIC ® Prep
            </span>
            <span className="px-3.5 py-1.5 bg-[#EFF6FF] border border-blue-100 text-blue-700 font-bold text-xs rounded-lg tracking-wider shadow-2xs font-mono">
              TOEFL iBT ®
            </span>
            <span className="px-3.5 py-1.5 bg-[#ECFDF5] border border-emerald-100 text-emerald-700 font-bold text-xs rounded-lg tracking-wider shadow-2xs font-mono">
              IELTS Academic ®
            </span>
            <span className="px-3.5 py-1.5 bg-[#FFFBEB] border border-amber-100 text-amber-700 font-bold text-xs rounded-lg tracking-wider shadow-2xs font-mono">
              SAT & PEARSON
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
