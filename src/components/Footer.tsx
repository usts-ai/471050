import { motion } from 'framer-motion';

const Footer = () => {
  const footerLinks = {
    Produit: [
      'Fonctionnalités',
      'Tarifs',
      'Comparaison',
      'Alertes de prix',
    ],
    Entreprise: ['À propos', 'Blog', 'Carrières', 'Contact'],
    Légal: [
      'Mentions légales',
      'Politique de confidentialité',
      'CGU',
      'Cookies',
    ],
    Ressources: ['Aide', 'FAQ', 'API', 'Partenaires'],
  };

  const socialLinks = [
    { name: 'Facebook', icon: '📘', color: '#1877F2' },
    { name: 'Twitter', icon: '🐦', color: '#1DA1F2' },
    { name: 'Instagram', icon: '📷', color: '#E4405F' },
    { name: 'LinkedIn', icon: '💼', color: '#0077B5' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#E60023] to-[#FF6F00] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-2xl">€</span>
              </div>
              <span className="text-2xl font-bold">PriceCompare</span>
            </div>
            <p className="text-gray-400 mb-4">
              Comparez les prix de millions de produits en temps réel et
              économisez sur vos achats en ligne.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center text-2xl hover:bg-gradient-to-br hover:from-[#E60023] hover:to-[#FF6F00] transition-all shadow-lg"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
            >
              <h4 className="text-lg font-bold mb-4 text-[#FF6F00]">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: categoryIndex * 0.1 + linkIndex * 0.05,
                      }}
                      whileHover={{ x: 5, color: '#FF6F00' }}
                      className="text-gray-400 hover:text-white transition-colors block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 pt-8 mt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 PriceCompare. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <motion.a
                href="#"
                whileHover={{ color: '#FF6F00' }}
                className="hover:text-white transition-colors"
              >
                Mentions légales
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#FF6F00' }}
                className="hover:text-white transition-colors"
              >
                Confidentialité
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#FF6F00' }}
                className="hover:text-white transition-colors"
              >
                CGU
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
