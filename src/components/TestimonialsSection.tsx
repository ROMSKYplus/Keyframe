import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Creative Director',
      company: 'Spotify',
      image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc1NjM1NzczM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: "Alex transformed our rough footage into a compelling brand story that exceeded all expectations. His attention to detail and creative vision brought our campaign to life in ways we never imagined.",
      rating: 5,
      project: 'Brand Campaign Video'
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      role: 'Marketing Director',
      company: 'Tesla',
      image: 'https://images.unsplash.com/photo-1631387019069-2ff599943f9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRpcmVjdG9yJTIwaGVhZHNob3R8ZW58MXx8fHwxNzU2NDc1MTE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: "Working with Alex was an absolute pleasure. He understood our vision immediately and delivered a product launch video that drove incredible engagement. The editing was flawless and the storytelling was perfect.",
      rating: 5,
      project: 'Product Launch Video'
    },
    {
      id: 3,
      name: 'Emma Thompson',
      role: 'Founder & CEO',
      company: 'TechFlow',
      image: 'https://images.unsplash.com/photo-1687570461530-fd0051bb2aaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwZm91bmRlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1NjQ2NTExMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: "Alex's expertise in documentary editing helped us create a powerful investor pitch video. His ability to craft narrative from hours of footage and interviews was remarkable. Highly recommend!",
      rating: 5,
      project: 'Documentary Series'
    }
  ];

  const stats = [
    { number: '150+', label: 'Projects Completed' },
    { number: '80+', label: 'Happy Clients' },
    { number: '4.9/5', label: 'Average Rating' },
    { number: '98%', label: 'Client Retention' }
  ];

  return (
    <section id="testimonials" className="py-20 bg-background">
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
            Client <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">Testimonials</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take my word for it - hear what clients say about working with me
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="relative h-full p-6 hover:shadow-xl transition-all duration-300 group">
                {/* Quote Icon */}
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote className="w-12 h-12 text-primary" />
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{testimonial.content}"
                  </p>

                  {/* Project */}
                  <div className="text-xs text-primary font-medium bg-primary/10 rounded-full px-3 py-1 inline-block">
                    {testimonial.project}
                  </div>
                </div>

                {/* Client Info */}
                <div className="flex items-center space-x-4 mt-6 pt-6 border-t border-border/50">
                  <div className="relative">
                    <motion.div
                      className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-purple-500/50 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16 p-8 bg-gradient-to-r from-primary/5 to-purple-500/5 rounded-2xl border border-primary/10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-4">
            Ready to Join These Happy Clients?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Let's discuss your project and create something amazing together. 
            Every great story deserves exceptional editing.
          </p>
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            whileHover={{ scale: 1.02 }}
          >
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors">
              Start Your Project
            </button>
            <button className="px-8 py-3 border border-primary text-primary rounded-xl font-medium hover:bg-primary/5 transition-colors">
              View Process
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}