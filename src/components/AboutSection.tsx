import { motion } from 'motion/react';
import { CheckCircle, Zap, Heart, Target } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from './LanguageProvider';
import { Container } from './Container';

export function AboutSection() {
  const { t } = useLanguage();
  
  const skills = [
    'Adobe Premiere Pro',
    'After Effects',
    'DaVinci Resolve',
    'Final Cut Pro',
    'Color Grading',
    'Motion Graphics',
    'Sound Design',
    'Visual Effects',
  ];

  const values = [
    {
      icon: Zap,
      title: t('about.creativeExcellence'),
      description: t('about.creativeExcellenceDesc')
    },
    {
      icon: Target,
      title: t('about.precisionFocus'),
      description: t('about.precisionFocusDesc')
    },
    {
      icon: Heart,
      title: t('about.passionateCraft'),
      description: t('about.passionateCraftDesc')
    },
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <Container size="5xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            {t('about.title')} <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">{t('about.titleHighlight')}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('about.subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image and Stats */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <motion.div
                className="absolute -inset-4 bg-gradient-to-br from-orange-400/20 to-pink-400/20 rounded-2xl blur-2xl"
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, -2, 0] 
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <div className="relative bg-card rounded-2xl overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="/public/images/Edit-0713-154247.jpg"
                  alt="Alex - Video Editor"
                  className="w-full h-auto aspect-[3/4] object-cover"
                />
                
                {/* Experience Badge */}
                <motion.div
                  className="absolute top-6 left-6 bg-primary text-primary-foreground rounded-xl px-4 py-2 shadow-lg"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                >
                  <div className="text-lg font-bold">8+</div>
                  <div className="text-xs">{t('about.yearsExperience')}</div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">{t('about.mainTitle')}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.description1')}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.description2')}
              </p>
            </div>

            {/* Values */}
            <div className="space-y-4">
              <h4 className="text-xl font-bold">{t('about.whatDrives')}</h4>
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  className="flex items-start space-x-4 p-4 rounded-xl bg-card/50 hover:bg-card transition-colors"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <value.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-semibold mb-1">{value.title}</h5>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Skills */}
            <div className="space-y-4">
              <h4 className="text-xl font-bold">{t('about.expertise')}</h4>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    className="flex items-center space-x-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}