import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('hindi');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'hindi' ? 'english' : 'hindi');
  };

  const translations = {
    hindi: {
      // Navigation
      home: 'होम',
      about: 'हमारे बारे में',
      services: 'सेवाएं',
      contact: 'संपर्क',
      
      // Home Page
      companyName: 'SmartVyapari',
      tagline: 'अब छोटी दुकानदार बनेंगे SmartVyapari!',
      diwaliOffer: 'दिवाली ऑफर',
      offerEndsIn: 'ऑफर समाप्त होने में',
      hours: 'घंटे',
      minutes: 'मिनट',
      seconds: 'सेकंड',
      
      // Plans
      oneTimePlan: 'वन टाइम प्लान',
      oneTimePlanDesc: 'एक बार भुगतान करें और सभी सेवाएं प्राप्त करें',
      originalPrice: 'मूल कीमत',
      diwaliPrice: 'दिवाली कीमत',
      discount: '50% छूट',
      choosePlan: 'प्लान चुनें',
      
      subscriptionPlan: 'सब्स्क्रिप्शन प्लान',
      basicPlan: 'बेसिक प्लान',
      premiumPlan: 'प्रीमियम प्लान',
      ultraPremiumPlan: 'अल्ट्रा प्रीमियम प्लान',
      yearly: '/वार्षिक',
      
      basicFeatures: [
        'वेबसाइट डेवलपमेंट',
        'व्हाट्सऐप कैटलॉग',
        'बेसिक SEO',
        'मासिक सपोर्ट'
      ],
      premiumFeatures: [
        'सभी बेसिक फीचर्स',
        'सोशल मीडिया मैनेजमेंट',
        'एडवांस SEO',
        'साप्ताहिक सपोर्ट',
        'ONDC ऑनबोर्डिंग'
      ],
      ultraFeatures: [
        'सभी प्रीमियम फीचर्स',
        'ई-कॉमर्स सेटअप',
        '24/7 सपोर्ट',
        'कस्टम डेवलपमेंट',
        'डिजिटल मार्केटिंग'
      ],
      
      // About Page
      aboutTitle: 'हमारे बारे में',
      aboutSubtitle: 'छोटे और मध्यम व्यापारियों के लिए डिजिटल सेतु',
      aboutDescription: 'हम एक डिजिटल एजेंसी हैं जो छोटे/मध्यम व्यापारियों के लिए सेतु बनने का लक्ष्य रखती है। हम अपने सभी कर्मचारियों को सभी आवश्यक डिजिटल सेवाएं प्रदान करने की कोशिश कर रहे हैं।',
      
      ourMotto: 'हमारा मकसद',
      mottoText: 'इन अवसरों के बावजूद, कई स्थानीय व्यापारी अभी भी ऑनलाइन उपस्थिति से वंचित हैं। डिजिटल कॉमर्स की तीव्र वृद्धि ने उपभोक्ता प्राथमिकताओं को बदल दिया है - सुविधा, व्यापक चयन, और 24×7 उपलब्धता - ऐप्स और वेबसाइटों की ओर।',
      
      conclusion: 'निष्कर्ष',
      conclusionText: 'डिजिटलीकरण अब भारत के स्थानीय बाजार विक्रेताओं के लिए एक विलासिता नहीं बल्कि एक आवश्यकता है। उपभोक्ता व्यवहार निर्णायक रूप से ऑनलाइन सुविधा की ओर बढ़ने के साथ, किराना, कपड़े की दुकानें, भोजनालय और अन्य पड़ोसी व्यापारों को अमेज़न, फ्लिपकार्ट, स्विगी, जोमैटो और अन्य से हिस्सेदारी खोने से बचने के लिए अनुकूलन करना होगा।',
      
      finalMessage: 'अब, हम आपकी और हमारी नवाचार विचारों के साथ आपकी ऑनलाइन उपस्थिति बनाने के लिए यहां हैं। क्योंकि हम मानते हैं कि स्थानीय बाजार ग्राहक खरीदारी अनुभव को बढ़ाने का सबसे अच्छा तरीका है।',
      
      quote: '"क्योंकि हमको पता, हमारे पड़ोसी को क्या चाहिए और क्या नहीं"',
      
      // Services Page
      servicesTitle: 'हमारी सेवाएं',
      servicesSubtitle: 'आपके व्यापार को डिजिटल बनाने के लिए संपूर्ण समाधान',
      
      // Contact Page
      contactTitle: 'संपर्क करें',
      contactSubtitle: 'आज ही अपने डिजिटल सफर की शुरुआत करें',
      
      name: 'नाम',
      phone: 'फोन नंबर',
      businessType: 'व्यापार का प्रकार',
      city: 'शहर',
      message: 'संदेश',
      submit: 'भेजें',
      
      welcomeMessage: 'SmartVyapari में आपका स्वागत है',
      
      // Services List
      websiteDevelopment: 'वेबसाइट डेवलपमेंट',
      whatsappCatalog: 'व्हाट्सऐप कैटलॉग',
      socialMediaManagement: 'सोशल मीडिया मैनेजमेंट',
      seoServices: 'SEO सेवाएं',
      ondcOnboarding: 'ONDC ऑनबोर्डिंग',
      ecommerceSetup: 'ई-कॉमर्स सेटअप',
      digitalMarketing: 'डिजिटल मार्केटिंग',
      techSupport: 'तकनीकी सहायता'
    },
    english: {
      // Navigation
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      contact: 'Contact',
      
      // Home Page
      companyName: 'SmartVyapari',
      tagline: 'Now small shopkeepers will become SmartVyapari!',
      diwaliOffer: 'Diwali Offer',
      offerEndsIn: 'Offer ends in',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      
      // Plans
      oneTimePlan: 'One Time Plan',
      oneTimePlanDesc: 'Pay once and get all services delivered',
      originalPrice: 'Original Price',
      diwaliPrice: 'Diwali Price',
      discount: '50% Off',
      choosePlan: 'Choose Plan',
      
      subscriptionPlan: 'Subscription Plan',
      basicPlan: 'Basic Plan',
      premiumPlan: 'Premium Plan',
      ultraPremiumPlan: 'Ultra Premium Plan',
      yearly: '/yearly',
      
      basicFeatures: [
        'Website Development',
        'WhatsApp Catalog',
        'Basic SEO',
        'Monthly Support'
      ],
      premiumFeatures: [
        'All Basic Features',
        'Social Media Management',
        'Advanced SEO',
        'Weekly Support',
        'ONDC Onboarding'
      ],
      ultraFeatures: [
        'All Premium Features',
        'E-commerce Setup',
        '24/7 Support',
        'Custom Development',
        'Digital Marketing'
      ],
      
      // About Page
      aboutTitle: 'About Us',
      aboutSubtitle: 'Digital Bridge for Small to Medium Businesses',
      aboutDescription: 'We are a digital agency that aims to become a bridge for small/medium businesses. We are trying to provide all the needful digital services to all our employees.',
      
      ourMotto: 'Our Motto',
      mottoText: 'Despite these opportunities, many local merchants still lack an online presence. The rapid growth of digital commerce has shifted consumer preferences – convenience, wide selection, and 24×7 availability – toward apps and websites.',
      
      conclusion: 'Conclusion',
      conclusionText: 'Digitalization is no longer a luxury but a necessity for India\'s local market sellers. With consumer behavior decisively shifting toward online convenience, kiranas, fabric stores, eateries and other neighborhood businesses must adapt or lose share to Amazon, Flipkart, Swiggy, Zomato and others.',
      
      finalMessage: 'Now, we are here to build your online presence with yours and our innovative ideas. Because we believe local market is best way to enhance customer buying experience.',
      
      quote: '"Because we know what our neighbors need and what they don\'t"',
      
      // Services Page
      servicesTitle: 'Our Services',
      servicesSubtitle: 'Complete solutions to digitize your business',
      
      // Contact Page
      contactTitle: 'Contact Us',
      contactSubtitle: 'Start your digital journey today',
      
      name: 'Name',
      phone: 'Phone Number',
      businessType: 'Business Type',
      city: 'City',
      message: 'Message',
      submit: 'Submit',
      
      welcomeMessage: 'Welcome to SmartVyapari',
      
      // Services List
      websiteDevelopment: 'Website Development',
      whatsappCatalog: 'WhatsApp Catalog',
      socialMediaManagement: 'Social Media Management',
      seoServices: 'SEO Services',
      ondcOnboarding: 'ONDC Onboarding',
      ecommerceSetup: 'E-commerce Setup',
      digitalMarketing: 'Digital Marketing',
      techSupport: 'Tech Support'
    }
  };

  const t = (key) => translations[language][key] || key;

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};