import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Users, TrendingUp, Briefcase, Search, BarChart, Linkedin, Mail, Phone, UserCheck, Zap, HeartHandshake as Handshake } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';

const About = () => {
  const { language, t } = useLanguage();
  const { toast } = useToast();

  const handleContactClick = () => {
    toast({
      title: t('featureNotImplemented'),
    });
  };

  const team = [
    { name: 'Rishabh Mishra', role: t('bhead'), exp: t('bhead_exp'), socials: { linkedin: '#', mail: '#', phone: '#' } },
    { name: 'Ravi Shankar', role: t('thead'), exp: t('thead_exp'), socials: { linkedin: '#', mail: '#', phone: '#' } },
    { name: 'Aakarshit Raj', role: t('seo_expert'), exp: t('seo_exp'), socials: { linkedin: '#', mail: '#', phone: '#' } },
    { name: 'Roop Toshawar', role: t('crm'), exp: t('crm_exp'), socials: { linkedin: '#', mail: '#', phone: '#' } }
  ];

  const stats = [
    { icon: Briefcase, value: '13M+', label: t('localStores') },
    { icon: TrendingUp, value: '$800B', label: t('annualRevenue') },
    { icon: Users, value: '280M+', label: t('onlineShoppers') },
    { icon: Target, value: '$60B', label: t('onlineMarket') }
  ];

  return (
    <>
      <Helmet>
        <title>{t('about_title_meta')}</title>
        <meta name="description" content={t('about_desc_meta')} />
      </Helmet>

      <div className="min-h-screen pt-20">
        <section className="py-16 px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <h1 className={`text-5xl md:text-6xl font-black mb-4 font-heading ${language === 'hindi' ? 'hindi-font' : ''}`}>
                    <span className="gradient-text">{t('aboutTitle')}</span>
                </h1>
                <p className={`text-xl md:text-2xl text-white/80 max-w-3xl mx-auto ${language === 'hindi' ? 'hindi-font' : ''}`}>
                    {t('aboutSubtitle')}
                </p>
            </motion.div>
        </section>

        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-effect rounded-2xl p-6 text-center hover:-translate-y-2 transition-transform duration-300"
                >
                  <stat.icon className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
                  <h3 className="text-3xl font-bold text-white mb-2">{stat.value}</h3>
                  <p className={`text-white/80 ${language === 'hindi' ? 'hindi-font' : ''}`}>{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                    <img className="rounded-2xl shadow-2xl w-full h-auto object-cover" alt="Digital collaboration between business owners and tech experts" src="https://images.unsplash.com/photo-1450504244133-da90f34e053f" />
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
                    <div className="space-y-6 glass-effect p-8 rounded-2xl">
                        <h2 className={`text-4xl font-bold text-white font-heading ${language === 'hindi' ? 'hindi-font' : ''}`}>{t('ourVision')}</h2>
                        <p className={`text-lg text-white/90 leading-relaxed ${language === 'hindi' ? 'hindi-font' : ''}`}>{t('visionText1')}</p>
                        <p className={`text-lg text-white/90 leading-relaxed ${language === 'hindi' ? 'hindi-font' : ''}`}>{t('visionText2')}</p>
                        <blockquote className={`text-xl font-semibold text-yellow-300 italic border-l-4 border-yellow-300 pl-4 ${language === 'hindi' ? 'hindi-font' : ''}`}>
                            {t('newTagline')}
                        </blockquote>
                    </div>
                </motion.div>
            </div>
        </section>

        <section className="py-20 px-4 bg-black/10">
          <div className="max-w-7xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12">
              <h2 className={`text-4xl font-black text-white mb-4 font-heading ${language === 'hindi' ? 'hindi-font' : ''}`}>{t('meetTheTeam')}</h2>
              <p className={`text-lg text-white/80 max-w-2xl mx-auto ${language === 'hindi' ? 'hindi-font' : ''}`}>{t('teamSubtitle')}</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="glass-effect p-6 rounded-2xl text-center flex flex-col items-center hover:shadow-xl hover:shadow-yellow-300/10 transition-shadow duration-300"
                >
                  <img className="w-28 h-28 rounded-full mb-4 border-4 border-white/20" alt={`Profile of ${member.name}`} src="https://images.unsplash.com/photo-1575383596664-30f4489f9786" />
                  <h3 className={`text-xl font-bold text-white font-heading ${language === 'hindi' ? 'hindi-font' : ''}`}>{member.name}</h3>
                  <p className={`text-yellow-300 mb-2 ${language === 'hindi' ? 'hindi-font' : ''}`}>{member.role}</p>
                  <p className={`text-sm text-white/60 mb-4 ${language === 'hindi' ? 'hindi-font' : ''}`}>{member.exp}</p>
                  <div className="flex space-x-4 mt-auto pt-4">
                    <Button onClick={handleContactClick} variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 rounded-full"><Linkedin className="h-5 w-5" /></Button>
                    <Button onClick={handleContactClick} variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 rounded-full"><Mail className="h-5 w-5" /></Button>
                    <Button onClick={handleContactClick} variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 rounded-full"><Phone className="h-5 w-5" /></Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="glass-effect rounded-3xl p-8 md:p-12 space-y-8"
            >
              <div className="space-y-6">
                <h2 className={`text-3xl font-bold text-white font-heading ${language === 'hindi' ? 'hindi-font' : ''}`}>{t('ourMotto')}</h2>
                <p className={`text-lg text-white/90 leading-relaxed ${language === 'hindi' ? 'hindi-font' : ''}`}>{t('mottoText')}</p>
              </div>

              <div className="space-y-6">
                <h2 className={`text-3xl font-bold text-white font-heading ${language === 'hindi' ? 'hindi-font' : ''}`}>{t('conclusion')}</h2>
                <p className={`text-lg text-white/90 leading-relaxed ${language === 'hindi' ? 'hindi-font' : ''}`}>{t('conclusionText')}</p>
              </div>

              <div className="space-y-6">
                <p className={`text-lg text-white/90 leading-relaxed ${language === 'hindi' ? 'hindi-font' : ''}`}>{t('finalMessage')}</p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;