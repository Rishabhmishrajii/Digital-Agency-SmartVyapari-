import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Contact = () => {
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    businessType: '',
    city: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    const newSubmission = {
      ...formData,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };
    submissions.push(newSubmission);
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));

    toast({
      title: t('welcomeMessage'),
      description: t('formSuccessMessage'),
    });

    setFormData({
      name: '',
      phone: '',
      businessType: '',
      city: '',
      message: ''
    });
  };

  const businessTypes = language === 'hindi' 
    ? ['रिटेल स्टोर', 'रेस्टोरेंट', 'सर्विस बिजनेस', 'मैन्युफैक्चरिंग', 'ई-कॉमर्स', 'अन्य']
    : ['Retail Store', 'Restaurant', 'Service Business', 'Manufacturing', 'E-commerce', 'Other'];

  return (
    <>
      <Helmet>
        <title>{t('contact_title_meta')}</title>
        <meta name="description" content={t('contact_desc_meta')} />
      </Helmet>

      <div className="min-h-screen pt-20">
        <section className="py-16 px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <h1 className={`text-5xl md:text-6xl font-black mb-4 font-heading ${language === 'hindi' ? 'hindi-font' : ''}`}>
                    <span className="gradient-text">{t('contactTitle')}</span>
                </h1>
                <p className={`text-xl md:text-2xl text-white/80 max-w-3xl mx-auto ${language === 'hindi' ? 'hindi-font' : ''}`}>
                    {t('contactSubtitle')}
                </p>
            </motion.div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="glass-effect rounded-3xl p-8"
              >
                <h2 className={`text-3xl font-bold text-white mb-8 font-heading ${language === 'hindi' ? 'hindi-font' : ''}`}>
                  {t('getInTouch')}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className={`block text-white/80 mb-2 ${language === 'hindi' ? 'hindi-font' : ''}`}>
                      {t('name')} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all ${language === 'hindi' ? 'hindi-font' : ''}`}
                      placeholder={language === 'hindi' ? 'आपका नाम' : 'Your Name'}
                    />
                  </div>

                  <div>
                    <label className={`block text-white/80 mb-2 ${language === 'hindi' ? 'hindi-font' : ''}`}>
                      {t('phone')} *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
                      placeholder="+91 9876543210"
                    />
                  </div>

                  <div>
                    <label className={`block text-white/80 mb-2 ${language === 'hindi' ? 'hindi-font' : ''}`}>
                      {t('businessType')} *
                    </label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all ${language === 'hindi' ? 'hindi-font' : ''}`}
                    >
                      <option value="" className="bg-gray-800">
                        {language === 'hindi' ? 'व्यापार का प्रकार चुनें' : 'Select Business Type'}
                      </option>
                      {businessTypes.map((type, index) => (
                        <option key={index} value={type} className="bg-gray-800">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={`block text-white/80 mb-2 ${language === 'hindi' ? 'hindi-font' : ''}`}>
                      {t('city')} *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all ${language === 'hindi' ? 'hindi-font' : ''}`}
                      placeholder={language === 'hindi' ? 'आपका शहर' : 'Your City'}
                    />
                  </div>

                  <div>
                    <label className={`block text-white/80 mb-2 ${language === 'hindi' ? 'hindi-font' : ''}`}>
                      {t('message')}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className={`w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all resize-none ${language === 'hindi' ? 'hindi-font' : ''}`}
                      placeholder={language === 'hindi' ? 'आपका संदेश...' : 'Your message...'}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className={`w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold text-lg ${language === 'hindi' ? 'hindi-font' : ''}`}
                  >
                    <Send className="mr-2 h-5 w-5" />
                    {t('submit')}
                  </Button>
                </form>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="glass-effect rounded-2xl p-8">
                  <h3 className={`text-2xl font-bold text-white mb-6 font-heading ${language === 'hindi' ? 'hindi-font' : ''}`}>
                    {t('contactInformation')}
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                        <Phone className="h-6 w-6 text-yellow-300" />
                      </div>
                      <div>
                        <p className="text-white/80 text-sm">{t('phone')}</p>
                        <p className="text-white font-semibold">+91 9876543210</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                        <Mail className="h-6 w-6 text-yellow-300" />
                      </div>
                      <div>
                        <p className="text-white/80 text-sm">{t('email')}</p>
                        <p className="text-white font-semibold">info@smartvyapari.com</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-yellow-300" />
                      </div>
                      <div>
                        <p className="text-white/80 text-sm">{t('address')}</p>
                        <p className="text-white font-semibold">{t('address_value')}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass-effect rounded-2xl p-8">
                  <h3 className={`text-2xl font-bold text-white mb-4 font-heading ${language === 'hindi' ? 'hindi-font' : ''}`}>
                    {t('workingHours')}
                  </h3>
                  <div className="space-y-2 text-white/90">
                    <div className="flex justify-between">
                      <span className={`${language === 'hindi' ? 'hindi-font' : ''}`}>{t('mon_fri')}</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={`${language === 'hindi' ? 'hindi-font' : ''}`}>{t('saturday')}</span>
                      <span>10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={`${language === 'hindi' ? 'hindi-font' : ''}`}>{t('sunday')}</span>
                      <span>{t('closed')}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;