import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Youtube,
  Send,
  Clock,
  Globe
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';

export function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'alex@alexstudio.com',
      href: 'mailto:alex@alexstudio.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Los Angeles, CA',
      href: '#'
    },
    {
      icon: Clock,
      label: 'Timezone',
      value: 'PST (UTC-8)',
      href: '#'
    }
  ];

  const socialLinks = [
    {
      icon: Instagram,
      label: 'Instagram',
      href: '#',
      color: 'from-pink-500 to-purple-500'
    },
    {
      icon: Youtube,
      label: 'YouTube',
      href: '#',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: '#',
      color: 'from-blue-600 to-blue-700'
    },
    {
      icon: Twitter,
      label: 'Twitter',
      href: '#',
      color: 'from-blue-400 to-blue-500'
    }
  ];

  const projectTypes = [
    'Music Video',
    'Commercial',
    'Documentary',
    'Corporate Video',
    'Social Media Content',
    'Event Coverage',
    'Other'
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-secondary/30 to-background">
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
            Let's Create <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Together</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to bring your vision to life? Let's discuss your project and create something extraordinary.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="p-8">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">Start Your Project</h3>
                <p className="text-muted-foreground">
                  Fill out the form below and I'll get back to you within 24 hours.
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name *</label>
                    <Input placeholder="Your full name" className="w-full" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <Input type="email" placeholder="your.email@example.com" className="w-full" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Company</label>
                    <Input placeholder="Your company name" className="w-full" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Budget Range</label>
                    <select className="w-full px-3 py-2 border border-input rounded-lg bg-input-background focus:outline-none focus:ring-2 focus:ring-ring">
                      <option>Select budget range</option>
                      <option>$500 - $1,000</option>
                      <option>$1,000 - $2,500</option>
                      <option>$2,500 - $5,000</option>
                      <option>$5,000 - $10,000</option>
                      <option>$10,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Project Type *</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {projectTypes.map((type) => (
                      <label key={type} className="flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-primary rounded" />
                        <span className="text-sm">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Project Description *</label>
                  <Textarea 
                    placeholder="Tell me about your project, timeline, and vision..."
                    className="w-full h-32 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Timeline</label>
                  <Input placeholder="When do you need this completed?" className="w-full" />
                </div>

                <Button className="w-full md:w-auto group" size="lg">
                  <Send className="mr-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Contact Details */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-6">Get In Touch</h3>
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-accent transition-colors group"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">{item.label}</div>
                      <div className="font-medium">{item.value}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </Card>

            {/* Social Links */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-6">Follow My Work</h3>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className="flex items-center justify-center space-x-2 p-4 rounded-lg border border-border hover:border-primary/50 transition-all group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`w-8 h-8 bg-gradient-to-r ${social.color} rounded-lg flex items-center justify-center`}>
                      <social.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">
                      {social.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </Card>

            {/* Availability */}
            <Card className="p-6 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 border-green-200 dark:border-green-800">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <h3 className="text-lg font-bold text-green-800 dark:text-green-300">
                  Available for New Projects
                </h3>
              </div>
              <p className="text-sm text-green-700 dark:text-green-400 mb-4">
                I'm currently accepting new projects for Q2 2024. Book your slot early to secure your preferred timeline.
              </p>
              <div className="flex items-center space-x-2 text-xs text-green-600 dark:text-green-500">
                <Globe className="w-4 h-4" />
                <span>Response time: Within 24 hours</span>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                q: "What's your typical turnaround time?",
                a: "Most projects are completed within 1-2 weeks, depending on complexity and current workload."
              },
              {
                q: "Do you offer revisions?",
                a: "Yes! I include 3 rounds of revisions with every project to ensure you're completely satisfied."
              },
              {
                q: "What file formats do you deliver?",
                a: "I deliver in any format you need - MP4, MOV, ProRes, and more. All optimized for your specific use case."
              },
              {
                q: "Can you work with my existing footage?",
                a: "Absolutely! I work with footage from any camera or source. Just send me the raw files and your vision."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="p-4 rounded-lg bg-card/50 hover:bg-card transition-colors"
                whileHover={{ scale: 1.02 }}
              >
                <h4 className="font-semibold mb-2">{faq.q}</h4>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}