import { createContext, useContext, useState } from 'react';

type Language = 'en' | 'km';

type LanguageProviderProps = {
  children: React.ReactNode;
  defaultLanguage?: Language;
};

type LanguageProviderState = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
};

const initialState: LanguageProviderState = {
  language: 'en',
  setLanguage: () => null,
  t: () => '',
};

const LanguageProviderContext = createContext<LanguageProviderState>(initialState);

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.portfolio': 'Portfolio',
    'nav.services': 'Services',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.available': 'Available for new projects',
    'hero.title': 'Bringing Stories',
    'hero.titleHighlight': 'to Life',
    'hero.description': 'Professional video editor crafting compelling visual narratives that captivate audiences and drive results. From concept to final cut, I transform your vision into reality.',
    'hero.viewWork': 'View My Work',
    'hero.letsTalk': 'Let\'s Talk',
    'hero.projectsCompleted': 'Projects Completed',
    'hero.happyClients': 'Happy Clients',
    'hero.awardsWon': 'Awards Won',
    'hero.recording': 'Recording',
    'hero.timeline': 'Timeline: 00:02:34',
    
    // About Section
    'about.title': 'About',
    'about.titleHighlight': 'Alex',
    'about.subtitle': 'A passionate video editor with 8+ years of experience crafting compelling visual stories',
    'about.mainTitle': 'Creating Visual Stories That Matter',
    'about.description1': 'I\'m Alex, a professional video editor based in Los Angeles with a passion for transforming raw footage into compelling narratives. My journey began with a simple love for storytelling, and over the years, I\'ve had the privilege of working with diverse clients across industries.',
    'about.description2': 'From corporate videos to cinematic documentaries, I bring technical expertise and creative vision to every project. I believe that great editing isn\'t just about cutting clips together—it\'s about understanding the story you want to tell and finding the perfect rhythm to tell it.',
    'about.whatDrives': 'What Drives Me',
    'about.expertise': 'Technical Expertise',
    'about.yearsExperience': 'Years Experience',
    'about.creativeExcellence': 'Creative Excellence',
    'about.creativeExcellenceDesc': 'Pushing creative boundaries to deliver visually stunning content that stands out.',
    'about.precisionFocus': 'Precision Focus',
    'about.precisionFocusDesc': 'Every cut, transition, and effect is carefully crafted to serve the story.',
    'about.passionateCraft': 'Passionate Craft',
    'about.passionateCraftDesc': 'Bringing genuine passion and dedication to every project, no matter the size.',
    
    // Portfolio Section
    'portfolio.title': 'Featured',
    'portfolio.titleHighlight': 'Work',
    'portfolio.subtitle': 'A showcase of creative projects that demonstrate technical excellence and storytelling mastery',
    'portfolio.allProjects': 'All Projects',
    'portfolio.commercial': 'Commercial',
    'portfolio.musicVideos': 'Music Videos',
    'portfolio.documentary': 'Documentary',
    'portfolio.corporate': 'Corporate',
    'portfolio.featured': 'Featured',
    'portfolio.viewComplete': 'View Complete Portfolio',
    
    // Services Section
    'services.title': 'Professional',
    'services.titleHighlight': 'Services',
    'services.subtitle': 'Comprehensive video editing solutions tailored to bring your creative vision to life',
    'services.videoEditing': 'Video Editing',
    'services.videoEditingDesc': 'Professional video editing with seamless cuts, transitions, and storytelling flow.',
    'services.colorGrading': 'Color Grading',
    'services.colorGradingDesc': 'Transform your footage with professional color correction and cinematic grading.',
    'services.audioPost': 'Audio Post',
    'services.audioPostDesc': 'Complete audio production including mixing, sound design, and music integration.',
    'services.motionGraphics': 'Motion Graphics',
    'services.motionGraphicsDesc': 'Eye-catching motion graphics, titles, and visual effects to enhance your story.',
    'services.documentaryEditing': 'Documentary Editing',
    'services.documentaryEditingDesc': 'Specialized documentary editing focusing on narrative structure and pacing.',
    'services.socialMediaContent': 'Social Media Content',
    'services.socialMediaContentDesc': 'Optimized video content for social platforms with engaging formats.',
    'services.myProcess': 'My Process',
    'services.processSubtitle': 'A streamlined workflow designed to deliver exceptional results efficiently',
    'services.consultation': 'Consultation',
    'services.consultationDesc': 'We discuss your vision, timeline, and project requirements',
    'services.reviewPlan': 'Review & Plan',
    'services.reviewPlanDesc': 'I review your footage and create an editing strategy',
    'services.editRefine': 'Edit & Refine',
    'services.editRefineDesc': 'Professional editing with regular check-ins and revisions',
    'services.finalDelivery': 'Final Delivery',
    'services.finalDeliveryDesc': 'Polished final video delivered in your preferred format',
    
    // Testimonials Section
    'testimonials.title': 'Client',
    'testimonials.titleHighlight': 'Testimonials',
    'testimonials.subtitle': 'Don\'t just take my word for it - hear what clients say about working with me',
    'testimonials.readyToJoin': 'Ready to Join These Happy Clients?',
    'testimonials.readyDesc': 'Let\'s discuss your project and create something amazing together. Every great story deserves exceptional editing.',
    'testimonials.startProject': 'Start Your Project',
    'testimonials.viewProcess': 'View Process',
    
    // Contact Section
    'contact.title': 'Let\'s Create',
    'contact.titleHighlight': 'Together',
    'contact.subtitle': 'Ready to bring your vision to life? Let\'s discuss your project and create something extraordinary.',
    'contact.startProject': 'Start Your Project',
    'contact.formDesc': 'Fill out the form below and I\'ll get back to you within 24 hours.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.company': 'Company',
    'contact.budget': 'Budget Range',
    'contact.projectType': 'Project Type',
    'contact.projectDescription': 'Project Description',
    'contact.timeline': 'Timeline',
    'contact.sendMessage': 'Send Message',
    'contact.getInTouch': 'Get In Touch',
    'contact.followWork': 'Follow My Work',
    'contact.availableProjects': 'Available for New Projects',
    'contact.availableDesc': 'I\'m currently accepting new projects for Q2 2024. Book your slot early to secure your preferred timeline.',
    'contact.responseTime': 'Response time: Within 24 hours',
    'contact.faq': 'Frequently Asked Questions',
    
    // Footer
    'footer.description': 'Professional video editor crafting compelling visual narratives that captivate audiences and drive results. Transforming visions into reality, one frame at a time.',
    'footer.madeWith': 'Made with',
    'footer.inLA': 'in Los Angeles',
    'footer.quickLinks': 'Quick Links',
    'footer.services': 'Services',
    'footer.allRights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    
    // Common
    'common.startingAt': 'Starting at',
  },
  km: {
    // Navigation
    'nav.home': 'ទំព័រដើម',
    'nav.about': 'អំពីខ្ញុំ',
    'nav.portfolio': 'ផលងារ',
    'nav.services': 'សេវាកម្ម',
    'nav.testimonials': 'មតិយោបល់',
    'nav.contact': 'ទំនាក់ទំនង',
    
    // Hero Section
    'hero.available': 'ទំនេរសម្រាប់គម្រោងថ្មី',
    'hero.title': 'នាំយកជីវិតមកកាន់',
    'hero.titleHighlight': 'រឿងរ៉ាវ',
    'hero.description': 'អ្នកកែសម្រួលវីដេអូជំនាញការ ដែលបង្កើតរឿងរ៉ាវដ៏ទាក់ទាញដែលទាក់ទាញទស្សនិកជន និងជំរុញលទ្ធផល។ ពីគំនិតដល់ការកាត់ចុងក្រោយ ខ្ញុំបំលែងចក្ខុវិស័យរបស់អ្នកទៅជាការពិត។',
    'hero.viewWork': 'មើលកម្រងការងាររបស់ខ្ញុំ',
    'hero.letsTalk': 'ចូរនិយាយ',
    'hero.projectsCompleted': 'គម្រោងបានបញ្ចប់',
    'hero.happyClients': 'អតិថិជនសប្បាយចិត្ត',
    'hero.awardsWon': 'រង្វាន់ដែលបានទទួល',
    'hero.recording': 'កំពុងថត',
    'hero.timeline': 'ពេលវេលា៖ ០០:០២:៣៤',
    
    // About Section
    'about.title': 'អំពី',
    'about.titleHighlight': 'អាឡិច',
    'about.subtitle': 'អ្នកកែសម្រួលវីដេអូដែលមានចំណង់ចំណូលចិត្ត ជាមួយនឹងបទពិសោធន៍ ៨+ ឆ្នាំក្នុងការបង្កើតរឿងរ៉ាវដ៏គួរឱ្យទាក់ទាញ',
    'about.mainTitle': 'បង្កើតរឿងរ៉ាវដែលមានន័យ',
    'about.description1': 'ខ្ញុំឈ្មោះអាឡិច អ្នកកែសម្រួលវីដេអូជំនាញការដែលមានមូលដ្ឋាននៅ Los Angeles ជាមួយនឹងចំណង់ចំណូលចិត្តក្នុងការបំលែងវីដេអូឆៅទៅជារឿងរ៉ាវដ៏គួរឱ្យទាក់ទាញ។ ដំណើរការរបស់ខ្ញុំបានចាប់ផ្តើមដោយសេចក្តីស្រលាញ់សាមញ្ញសម្រាប់ការនិទានរឿង ហើយក្នុងរយៈពេលជាច្រើនឆ្នាំមកនេះ ខ្ញុំបានទទួលឱកាសនៃការធ្វើការជាមួយអតិថិជនចម្រុះនៅតាមឧស្សាហកម្មផ្សេងៗ។',
    'about.description2': 'ពីវីដេអូក្រុមហ៊ុនរហូតដល់ភាពយន្តឯកសារ ខ្ញុំនាំយកជំនាញបច្ចេកទេស និងចក្ខុវិស័យច្នៃប្រឌិតមកកាន់គម្រោងគ្រប់។ ខ្ញុំជឿថាការកែសម្រួលដ៏ល្អមិនមែនត្រឹមតែពីការកាត់ការត ហេតុវីដេអូបញ្ចូលគ្នាប៉ុណ្ណោះទេ—វាជាការយល់ដឹងអំពីរឿងរ៉ាវដែលអ្នកចង់និទាន និងការស្វែងរកចង្វាក់ដ៏ល្អឥតខ្ចោះដើម្បីនិទានវា។',
    'about.whatDrives': 'អ្វីដែលជំរុញខ្ញុំ',
    'about.expertise': 'ជំនាញបច្ចេកទេស',
    'about.yearsExperience': 'ឆ្នាំបទពិសោធន៍',
    'about.creativeExcellence': 'ឧត្តមភាពច្នៃប្រឌិត',
    'about.creativeExcellenceDesc': 'រុញច្រានព្រំដែនច្នៃប្រឌិតដើម្បីបញ្ជូនខ្លឹមសារដែលមានភាពស្រស់ស្អាតពីទិដ្ឋភាពដែលលេចធ្លោ។',
    'about.precisionFocus': 'ការផ្តោតដោយសុក្រឹត',
    'about.precisionFocusDesc': 'រាល់ការកាត់ ការផ្លាស់ប្តូរ និងបែបផែនគឺត្រូវបានរៀបចំដោយប្រុងប្រយ័ត្នដើម្បីបម្រើរឿងរ៉ាវ។',
    'about.passionateCraft': 'សិប្បកម្មដ៏ក្លៀវក្លា',
    'about.passionateCraftDesc': 'នាំយកចំណង់ចំណូលចិត្តពិតប្រាកដ ���ិងការលះបង់មកកាន់គម្រោងគ្រប់ មិនគិតពីទំហំ។',
    
    // Portfolio Section
    'portfolio.title': 'ផលងារ',
    'portfolio.titleHighlight': 'លេចធ្លោ',
    'portfolio.subtitle': 'ការបង្ហាញនៃគម្រោងច្នៃប្រឌិតដែលបង្ហាញពីឧត្តមភាពបច្ចេកទេស និងជំនាញនៃការនិទានរឿង',
    'portfolio.allProjects': 'គម្រោងទាំងអស់',
    'portfolio.commercial': 'ពាណិជ្ជកម្ម',
    'portfolio.musicVideos': 'វីដេអូតន្ត្រី',
    'portfolio.documentary': 'ភាពយន្តឯកសារ',
    'portfolio.corporate': 'ក្រុមហ៊ុន',
    'portfolio.featured': 'លេចធ្លោ',
    'portfolio.viewComplete': 'មើលផលការងារពេញលេញ',
    
    // Services Section
    'services.title': 'សេវាកម្ម',
    'services.titleHighlight': 'ជំនាញការ',
    'services.subtitle': 'ដំណោះស្រាយកែសម្រួលវីដេអូចម្រុះដែលត្រូវបានរៀបចំតាមតម្រូវការដើម្បីនាំយកចក្ខុវិស័យច្នៃប្រឌិតរបស់អ្នកមកជាជីវិត',
    'services.videoEditing': 'កែសម្រួលវីដេអូ',
    'services.videoEditingDesc': 'កែសម្រួលវីដេអូជំនាញការជាមួយនឹងការកាត់រលូន ការផ្លាស់ប្តូរ និងលំហូរនៃការនិទានរឿង។',
    'services.colorGrading': 'ការដាក់ពណ៌',
    'services.colorGradingDesc': 'បំលែងវីដេអូរបស់អ្នកជាមួយនឹងការកែតម្រូវពណ៌ជំនាញការ និងការដាក់ពណ៌រោងកុន។',
    'services.audioPost': 'ការផលិតសំឡេង',
    'services.audioPostDesc': 'ការផលិតសំឡេងពេញលេញរួមទាំងការលាយ ការរចនាសំឡេង និងការរួមបញ្ចូលតន្ត្រី។',
    'services.motionGraphics': 'ក្រាហ្វិកចលនា',
    'services.motionGraphicsDesc': 'ក្រាហ្វិកចលនាទាក់ទាញ ចំណងជើង និងបែបផែនពិសេសដើម្បីបង្កើនរឿងរ៉ាវរបស់អ្នក។',
    'services.documentaryEditing': 'កែសម្រួលភាពយន្តឯកសារ',
    'services.documentaryEditingDesc': 'កែសម្រួលភាពយន្តឯកសារជំនាញការដែលផ្តោតលើរចនាសម្ព័ន្ធនិទាន និងចង្វាក់។',
    'services.socialMediaContent': 'ខ្លឹមសារបណ្តាញសង្គម',
    'services.socialMediaContentDesc': 'ខ្លឹមសារវីដេអូដែលបានធ្វើឱ្យប្រសើរសម្រាប់វេទិកាសង្គមជាមួយនឹងទម្រង់ទាក់ទាញ។',
    'services.myProcess': 'ដំណើរការរបស់ខ្ញុំ',
    'services.processSubtitle': 'លំហូរការងារដែលបានសម្រួលដើម្បីបញ្ជូនលទ្ធផលដ៏ល្អឥតខ្ចោះដោយប្រសិទ្ធភាព',
    'services.consultation': 'ការពិគ្រោះយោបល់',
    'services.consultationDesc': 'យើងពិភាក្សាអំពីចក្ខុវិស័យ ពេលវេលា និងតម្រូវការគម្រោងរបស់អ្នក',
    'services.reviewPlan': 'ពិនិត្យ និងគ្រោង',
    'services.reviewPlanDesc': 'ខ្ញុំពិនិត្យវីដេអូរបស់អ្នក និងបង្កើតយុទ្ធសាស្ត្រកែសម្រួល',
    'services.editRefine': 'កែសម្រួល និងកែលម្អ',
    'services.editRefineDesc': 'កែសម្រួលជំនាញការជាមួយនឹងការពិនិត្យតាមពេល និងការកែសម្រួល',
    'services.finalDelivery': 'ការបញ្ជូនចុងក្រោយ',
    'services.finalDeliveryDesc': 'វីដេអូចុងក្រោយដែលបានកែលម្អត្រូវបានបញ្ជូនក្នុងទម្រង់ដែលអ្នកចង់បាន',
    
    // Testimonials Section
    'testimonials.title': 'មតិយោបល់',
    'testimonials.titleHighlight': 'អតិថិជន',
    'testimonials.subtitle': 'កុំទទួលយកពាក្យរបស់ខ្ញុំតែម្នាក់ឯង - ស្តាប់អ្វីដែលអតិថិជននិយាយអំពីការធ្វើការជាមួយខ្ញុំ',
    'testimonials.readyToJoin': 'រួចរាល់ចូលរួមជាមួយអតិថិជនដែលសប្បាយចិត្តទាំងនេះ?',
    'testimonials.readyDesc': 'ចូរពិភាក្សាអំពីគម្រោងរបស់អ្នក ហើយបង្កើតអ្វីមួយដ៏អស្ចារ្យជាមួយគ្នា។ រឿងរ៉ាវដ៏អស្ចារ្យគ្រប់ សមនឹងការកែសម្រួលលេចធ្លោ។',
    'testimonials.startProject': 'ចាប់ផ្តើមគម្រោងរបស់អ្នក',
    'testimonials.viewProcess': 'មើលដំណើរការ',
    
    // Contact Section
    'contact.title': 'ចូរបង្កើត',
    'contact.titleHighlight': 'ជាមួយគ្នា',
    'contact.subtitle': 'រួចរាល់នាំយកចក្ខុវិស័យរបស់អ្នកមកជាជីវិត? ចូរពិភាក្សាអំពីគម្រោងរបស់អ្នក ហើយបង្កើតអ្វីមួយដ៏អស្ចារ្យ។',
    'contact.startProject': 'ចាប់ផ្តើមគម្រោងរបស់អ្នក',
    'contact.formDesc': 'បំពេញទម្រង់ខាងក្រោម ហើយខ្ញុំនឹងត្រលប់មកអ្នកវិញក្នុងរយៈពេល ២៤ ម៉ោង។',
    'contact.name': 'ឈ្មោះ',
    'contact.email': 'អ៊ីមែល',
    'contact.company': 'ក្រុមហ៊ុន',
    'contact.budget': 'ជួរថវិកា',
    'contact.projectType': 'ប្រភេទគម្រោង',
    'contact.projectDescription': 'ការពិពណ៌នាគម្រោង',
    'contact.timeline': 'ពេលវេលា',
    'contact.sendMessage': 'ផ្ញើសារ',
    'contact.getInTouch': 'ទំនាក់ទំនង',
    'contact.followWork': 'តាមដានការងាររបស់ខ្ញុំ',
    'contact.availableProjects': 'ទំនេរសម្រាប់គម្រោងថ្មី',
    'contact.availableDesc': 'បច្ចុប្បន្នខ្ញុំកំពុងទទួលគម្រោងថ្មីសម្រាប់ Q2 ២០២៤។ កក់កន្លែងរបស់អ្នកមុនពេលដើម្បីធានាពេលវេលាដែលអ្នកចង់បាន។',
    'contact.responseTime': 'ពេលវេលាឆ្លើយតប៖ ក្នុងរយៈពេល ២៤ ម៉ោង',
    'contact.faq': 'សំណួរដែលសួរញឹកញាប់',
    
    // Footer
    'footer.description': 'អ្នកកែសម្រួលវីដេអូជំនាញការដែលបង្កើតរឿងរ៉ាវដែលទាក់ទាញទស្សនិកជន និងជំរុញលទ្ធផល។ បំលែងចក្ខុវិស័យទៅជាការពិត មួយបន្ទាត់មួយ។',
    'footer.madeWith': 'បានបង្កើតដោយ',
    'footer.inLA': 'នៅ Los Angeles',
    'footer.quickLinks': 'តំណភ្ជាប់រហ័ស',
    'footer.services': 'សេវាកម្ម',
    'footer.allRights': 'រក្សាសិទ្ធិទាំងអស់។',
    'footer.privacy': 'គោលការណ៍ឯកជនភាព',
    'footer.terms': 'លក្ខខណ្ឌនៃការប្រើប្រាស់',
    
    // Common
    'common.startingAt': 'ចាប់ផ្តើមនៅ',
  }
};

export function LanguageProvider({
  children,
  defaultLanguage = 'en',
}: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>(defaultLanguage);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const value = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageProviderContext.Provider value={value}>
      {children}
    </LanguageProviderContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageProviderContext);

  if (context === undefined)
    throw new Error('useLanguage must be used within a LanguageProvider');

  return context;
};