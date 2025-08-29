import { motion } from 'motion/react';
import { 
  Film, 
  Palette, 
  Volume2, 
  Sparkles, 
  Camera, 
  MonitorPlay,
  Zap,
  Clock
} from 'lucide-react';
import { Card } from './ui/card';
import { useLanguage } from './LanguageProvider';

export function ServicesSection() {
  const { t } = useLanguage();
  
  const services = [
    {
      icon: Film,
      title: t('services.videoEditing'),
      description: t('services.videoEditingDesc'),
      features: ['Timeline editing', 'Multi-cam sync', 'Audio sync', 'Export optimization'],
      price: `${t('common.startingAt')} $500`,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Palette,
      title: 'Color Grading',
      description: 'Transform your footage with professional color correction and cinematic grading.',
      features: ['Color correction', 'Cinematic looks', 'Mood enhancement', 'Consistency matching'],
      price: 'Starting at $300',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Volume2,
      title: 'Audio Post',
      description: 'Complete audio production including mixing, sound design, and music integration.',
      features: ['Audio mixing', 'Sound design', 'Music sync', 'Noise reduction'],
      price: 'Starting at $200',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      icon: Sparkles,
      title: 'Motion Graphics',
      description: 'Eye-catching motion graphics, titles, and visual effects to enhance your story.',
      features: ['Title animations', 'Logo reveals', 'Lower thirds', 'Transition effects'],
      price: 'Starting at $400',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: Camera,
      title: 'Documentary Editing',
      description: 'Specialized documentary editing focusing on narrative structure and pacing.',
      features: ['Story structure', 'Interview editing', 'B-roll integration', 'Narrative flow'],
      price: 'Starting at $800',
      gradient: 'from-indigo-500 to-blue-500'
    },
    {
      icon: MonitorPlay,
      title: 'Social Media Content',
      description: 'Optimized video content for social platforms with engaging formats.',
      features: ['Platform optimization', 'Quick cuts', 'Captions/subtitles', 'Thumbnail creation'],
      price: 'Starting at $150',
      gradient: 'from-pink-500 to-purple-500'
    }
  ];

  const processSteps = [
    {
      icon: Clock,
      title: 'Consultation',
      description: 'We discuss your vision, timeline, and project requirements'
    },
    {
      icon: Film,
      title: 'Review & Plan',
      description: 'I review your footage and create an editing strategy'
    },
    {
      icon: Zap,
      title: 'Edit & Refine',
      description: 'Professional editing with regular check-ins and revisions'
    },
    {
      icon: Sparkles,
      title: 'Final Delivery',
      description: 'Polished final video delivered in your preferred format'
    }
  ];

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Professional <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive video editing solutions tailored to bring your creative vision to life
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="relative h-full p-6 hover:shadow-xl transition-all duration-300 group overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.gradient}`} />
                
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${service.gradient} text-white mb-4 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="pt-4 border-t border-border/50">
                    <span className="text-lg font-semibold text-primary">{service.price}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">My Process</h3>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A streamlined workflow designed to deliver exceptional results efficiently
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                className="relative text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Step Number */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {index + 1}
                  </div>
                  <div className="absolute inset-0 w-16 h-16 mx-auto bg-gradient-to-br from-primary to-purple-600 rounded-full blur-lg opacity-30 animate-pulse" />
                </div>

                {/* Icon */}
                <div className="mb-4">
                  <step.icon className="w-8 h-8 mx-auto text-primary" />
                </div>

                {/* Content */}
                <h4 className="font-semibold mb-2">{step.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                {/* Connector Line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full">
                    <div className="h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}