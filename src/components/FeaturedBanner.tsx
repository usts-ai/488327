import { motion } from 'framer-motion';

export default function FeaturedBanner() {
  return (
    <section className="py-16 md:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl md:rounded-[2rem] overflow-hidden min-h-[320px] md:min-h-[400px] flex items-center"
        >
          <img
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1400&q=80"
            alt="Lac de montagne"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#40E0D0]/20 to-transparent" />

          <div className="relative z-10 p-8 md:p-14 max-w-xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block px-3 py-1 text-xs font-bold text-[#40E0D0] bg-[#40E0D0]/20 backdrop-blur-sm rounded-full mb-4 uppercase tracking-wider"
            >
              Offre exclusive
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
            >
              -20% sur votre première aventure
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/80 text-base md:text-lg mb-6 md:mb-8 leading-relaxed"
            >
              Inscrivez-vous et profitez d'une réduction immédiate sur l'expérience de votre choix.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(64,224,208,0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3.5 text-sm md:text-base font-semibold text-gray-900 bg-white rounded-full shadow-xl"
              >
                Profiter de l offre
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3.5 text-sm md:text-base font-semibold text-white border border-white/40 rounded-full backdrop-blur-sm hover:bg-white/10"
              >
                En savoir plus
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
            whileInView={{ opacity: 1, rotate: -6, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-center shadow-2xl">
              <p className="text-5xl font-black text-white mb-1">-20%</p>
              <p className="text-white/70 text-sm font-medium">Code : VIVAMOMENT</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
