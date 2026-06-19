import { Layout, Search, Zap, MousePointer2, Smartphone, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    title: 'Custom Web Design',
    description: 'Bespoke, professional designs tailored to your brand identity and business goals.',
    icon: Layout,
    color: 'bg-blue-500',
  },
  {
    title: 'AI Content Creation',
    description: 'High-quality, SEO-optimized copy and images generated specifically for your niche.',
    icon: Zap,
    color: 'bg-primary-500',
  },
  {
    title: 'Mobile Optimization',
    description: 'Fully responsive websites that look and perform perfectly on all devices.',
    icon: Smartphone,
    color: 'bg-indigo-500',
  },
  {
    title: 'Search Engine Optimization',
    description: 'Built-in SEO best practices to help your business get found by local customers.',
    icon: Search,
    color: 'bg-emerald-500',
  },
  {
    title: 'Performance Hosting',
    description: 'Lightning-fast loading speeds and 99.9% uptime for a seamless user experience.',
    icon: Globe,
    color: 'bg-amber-500',
  },
  {
    title: 'Interactive Elements',
    description: 'Modern UI/UX components that engage visitors and drive conversions.',
    icon: MousePointer2,
    color: 'bg-rose-500',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary-600 tracking-widest uppercase mb-3">Our Expertise</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Everything You Need for a <br className="hidden sm:block" /> Powerful Online Presence
          </p>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            We combine human creativity with AI efficiency to deliver premium results without the premium price tag.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/5 transition-all group"
            >
              <div className={`${service.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
