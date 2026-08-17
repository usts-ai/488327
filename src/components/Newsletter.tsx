import { motion } from 'framer-motion';

export default function Newsletter() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-[#40E0D0]/10 via-white to-[#FFA500]/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Restez inspiré
          </h2>
          <p className="text-gray-500 mb-8 text-base md:text-lg">
            Recevez chaque semaine nos meilleures expériences et offres exclusives.
          </p>

          <motion.div
            whileHover={{ boxShadow: '0 10px 40px rgba(64,224,208,0.2)' }}
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto p-2 bg-white rounded-2xl shadow-lg shadow-gray-200/50"
          >
            <input
              type="email"
              placeholder="Votre adresse e-mail"
              className="flex-1 px-4 py-3 text-gray-700 bg-transparent outline-none text-base rounded-xl"
              readOnly
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 text-sm md:text-base font-semibold text-white rounded-xl bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] shadow-md whitespace-nowrap"
            >
              S'inscrire
            </motion.button>
          </motion.div>

          <p className="text-xs text-gray-400 mt-4">
            En vous inscrivant, vous acceptez notre politique de confidentialité.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
