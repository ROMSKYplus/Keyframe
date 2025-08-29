import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Eye, Award, Clock, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from './LanguageProvider';

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const { t } = useLanguage();

  const categories = [
    { id: 'all', label: t('portfolio.allProjects') },
    { id: 'commercial', label: t('portfolio.commercial') },
    { id: 'music', label: t('portfolio.musicVideos') },
    { id: 'documentary', label: t('portfolio.documentary') },
    { id: 'corporate', label: t('portfolio.corporate') },
  ];

  const projects = [
    {
      id: 1,
      title: 'Epic Music Video',
      category: 'music',
      client: 'Atlantic Records',
      duration: '3:42',
      views: '2.4M',
      // Add your YouTube video ID here
      youtubeId: 'dQw4w9WgXcQ', // Replace with your actual video ID
      thumbnail: 'https://images.unsplash.com/photo-1674124504779-62197c204390?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHZpZGVvJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NTYzNzc3MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'High-energy music video with dynamic cuts and vibrant color grading',
      awards: ['Best Editing - Music Video Awards 2023'],
      featured: true,
      hasVideo: true
    },
    {
      id: 2,
      title: 'Brand Commercial',
      category: 'commercial',
      client: 'Nike',
      duration: '0:30',
      views: '5.1M',
      youtubeId: 'M7lc1UVf-VE', // Replace with your actual video ID
      thumbnail: 'https://images.unsplash.com/photo-1607292819104-c54624be6bc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwYWR2ZXJ0aXNpbmclMjBzaG9vdHxlbnwxfHx8fDE3NTY0NzUwMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Sleek commercial focusing on product storytelling and emotional connection',
      awards: [],
      featured: false,
      hasVideo: true
    },
    {
      id: 3,
      title: 'Documentary Feature',
      category: 'documentary',
      client: 'National Geographic',
      duration: '52:15',
      views: '1.8M',
      youtubeId: 'ScMzIvxBSi4', // Replace with your actual video ID
      thumbnail: 'https://images.unsplash.com/photo-1752057931988-128ee06ef35a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG1pbmd8ZW58MXx8fHwxNzU2NDc1MDM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Compelling documentary about wildlife conservation with immersive storytelling',
      awards: ['Emmy Nomination - Outstanding Editing 2023'],
      featured: true,
      hasVideo: true
    },
    {
      id: 4,
      title: 'Behind the Scenes',
      category: 'corporate',
      client: 'Tech Startup',
      duration: '8:24',
      views: '456K',
      // Projects without video will use thumbnail image
      thumbnail: 'https://images.unsplash.com/photo-1709316131422-35a5fb1e9eb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwcHJvZHVjdGlvbiUyMGJlaGluZCUyMHNjZW5lc3xlbnwxfHx8fDE3NTY0MTAzOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Corporate culture video showcasing team dynamics and company values',
      awards: [],
      featured: false,
      hasVideo: false
    },
    {
      id: 5,
      title: 'Cinematic Short',
      category: 'music',
      client: 'Independent Artist',
      duration: '4:18',
      views: '892K',
      youtubeId: 'ZZ5LpwO-An4', // Replace with your actual video ID
      thumbnail: 'https://images.unsplash.com/photo-1563202221-f4eae97e4828?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBtb3ZpZSUyMHNjZW5lfGVufDF8fHx8MTc1NjQyMTYxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Artistic music video with experimental editing and visual effects',
      awards: [],
      featured: false,
      hasVideo: true
    },
    {
      id: 6,
      title: 'Product Launch',
      category: 'commercial',
      client: 'Apple',
      duration: '1:45',
      views: '12.3M',
      youtubeId: 'VuNIsY6JdUw', // Replace with your actual video ID
      thumbnail: 'https://images.unsplash.com/photo-1620854558861-55d82aa7a48f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGNhbWVyYSUyMGZpbG1pbmd8ZW58MXx8fHwxNzU2NDc0OTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Sleek product reveal with precise timing and premium aesthetics',
      awards: ['Gold Lion - Cannes Lions 2023'],
      featured: true,
      hasVideo: true
    },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const getYouTubeEmbedUrl = (videoId: string) => {
    return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autohide=1&showinfo=0&controls=1`;
  };

  const getYouTubeThumbnail = (videoId: string) => {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            {t('portfolio.title')} <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">{t('portfolio.titleHighlight')}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            {t('portfolio.subtitle')}
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeFilter === category.id ? "default" : "outline"}
                onClick={() => setActiveFilter(category.id)}
                className="transition-all duration-300"
              >
                {category.label}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`relative group ${project.featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="relative bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02]">
                  {/* Video/Image Container */}
                  <div className="relative aspect-video overflow-hidden">
                    {project.hasVideo && project.youtubeId ? (
                      // YouTube iframe for projects with videos
                      <div className="relative w-full h-full">
                        <iframe
                          src={getYouTubeEmbedUrl(project.youtubeId)}
                          title={project.title}
                          className="w-full h-full rounded-t-2xl"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                        
                        {/* Video overlay for additional info */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      </div>
                    ) : (
                      // Fallback to image for projects without videos
                      <>
                        <ImageWithFallback
                          src={project.youtubeId ? getYouTubeThumbnail(project.youtubeId) : project.thumbnail}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {/* Play Button for non-video projects */}
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center"
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ 
                            opacity: hoveredProject === project.id ? 1 : 0,
                            scale: hoveredProject === project.id ? 1 : 0.5
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
                            <Play className="w-8 h-8 text-white ml-1" />
                          </div>
                        </motion.div>
                      </>
                    )}

                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-4 left-4 z-10">
                        <Badge className="bg-gradient-to-r from-orange-500 to-pink-500 text-white">
                          <Award className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}

                    {/* Video Badge */}
                    {project.hasVideo && (
                      <div className="absolute top-4 right-4 z-10">
                        <Badge variant="secondary" className="bg-black/50 text-white backdrop-blur-sm">
                          <Play className="w-3 h-3 mr-1" />
                          Video
                        </Badge>
                      </div>
                    )}

                    {/* Stats */}
                    <div className="absolute bottom-4 right-4 flex space-x-2 z-10">
                      <div className="bg-black/70 backdrop-blur-sm rounded-lg px-2 py-1 text-white text-xs flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {project.duration}
                      </div>
                      <div className="bg-black/70 backdrop-blur-sm rounded-lg px-2 py-1 text-white text-xs flex items-center">
                        <Eye className="w-3 h-3 mr-1" />
                        {project.views}
                      </div>
                    </div>

                    {/* External Link for YouTube */}
                    {project.youtubeId && (
                      <a 
                        href={`https://www.youtube.com/watch?v=${project.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-4 left-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <div className="bg-red-600 hover:bg-red-700 rounded-lg px-2 py-1 text-white text-xs flex items-center transition-colors">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Watch on YouTube
                        </div>
                      </a>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <Badge variant="outline" className="text-xs">
                        {project.client}
                      </Badge>
                    </div>
                    
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {project.awards.length > 0 && (
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Award className="w-3 h-3 text-yellow-500" />
                        <span>{project.awards[0]}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Button size="lg" className="group">
            {t('portfolio.viewComplete')}
            <Eye className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}