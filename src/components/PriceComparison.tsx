import { motion } from 'framer-motion';
import { Product } from '../types';

interface PriceComparisonProps {
  product: Product;
}

const merchants = {
  Amazon: { color: '#FF9900', logo: '🛒' },
  Cdiscount: { color: '#FF6F00', logo: '🛍️' },
  Temu: { color: '#E60023', logo: '💰' },
  Shein: { color: '#FFC0CB', logo: '👗' },
  Fnac: { color: '#E60012', logo: '📱' },
};

const PriceComparison = ({ product }: PriceComparisonProps) => {
  const sortedPrices = [...product.prices].sort((a, b) => a.price - b.price);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6">
        Comparaison des prix pour "{product.name}"
      </h3>

      <div className="space-y-4">
        {sortedPrices.map((price, index) => {
          const merchantInfo = merchants[price.merchant as keyof typeof merchants] || {
            color: '#333',
            logo: '🏪',
          };
          const isBestPrice = index === 0;
          const savings =
            price.originalPrice && price.originalPrice > price.price
              ? price.originalPrice - price.price
              : 0;

          return (
            <motion.div
              key={price.merchant}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 5, scale: 1.02 }}
              className={`relative p-5 rounded-xl border-2 transition-all ${
                isBestPrice
                  ? 'border-[#4CAF50] bg-green-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {isBestPrice && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="absolute -top-3 -right-3 px-4 py-1 bg-[#4CAF50] text-white rounded-full text-sm font-bold shadow-lg"
                >
                  ⭐ Meilleur prix
                </motion.div>
              )}

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center space-x-4">
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl shadow-md"
                    style={{ backgroundColor: merchantInfo.color + '20' }}
                  >
                    {merchantInfo.logo}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-800">
                      {price.merchant}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1">
                      {price.inStock ? (
                        <span className="text-sm text-[#4CAF50] font-semibold flex items-center">
                          <span className="w-2 h-2 bg-[#4CAF50] rounded-full mr-2"></span>
                          En stock
                        </span>
                      ) : (
                        <span className="text-sm text-red-500 font-semibold">
                          Rupture de stock
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="flex items-baseline space-x-2">
                      <span
                        className={`text-3xl font-bold ${
                          isBestPrice ? 'text-[#4CAF50]' : 'text-[#E60023]'
                        }`}
                      >
                        {price.price.toFixed(2)} €
                      </span>
                      {price.originalPrice && price.originalPrice > price.price && (
                        <span className="text-lg text-gray-400 line-through">
                          {price.originalPrice.toFixed(2)} €
                        </span>
                      )}
                    </div>
                    {savings > 0 && (
                      <span className="text-sm text-[#4CAF50] font-semibold">
                        Économisez {savings.toFixed(2)} €
                      </span>
                    )}
                    {price.discount && (
                      <div className="mt-1">
                        <span className="px-2 py-1 bg-red-100 text-red-600 rounded text-xs font-bold">
                          -{price.discount}%
                        </span>
                      </div>
                    )}
                  </div>

                  <motion.a
                    href={price.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-6 py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all ${
                      isBestPrice
                        ? 'bg-gradient-to-r from-[#4CAF50] to-[#66BB6A]'
                        : 'bg-gradient-to-r from-[#E60023] to-[#FF6F00]'
                    }`}
                  >
                    Acheter
                  </motion.a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200"
      >
        <p className="text-sm text-gray-700">
          💡 <strong>Astuce :</strong> Les prix sont mis à jour en temps réel.
          Créez une alerte pour être notifié lorsque le prix baisse !
        </p>
      </motion.div>
    </motion.div>
  );
};

export default PriceComparison;
