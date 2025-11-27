import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import PriceComparison from '../components/PriceComparison';
import { Product } from '../types';

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&q=80',
    category: 'Smartphone',
    rating: 4.8,
    reviews: 1247,
    prices: [
      {
        merchant: 'Amazon',
        price: 1249.99,
        originalPrice: 1399.99,
        discount: 11,
        link: '#',
        inStock: true,
        logo: '🛒',
      },
      {
        merchant: 'Fnac',
        price: 1299.99,
        originalPrice: 1399.99,
        discount: 7,
        link: '#',
        inStock: true,
        logo: '📱',
      },
      {
        merchant: 'Cdiscount',
        price: 1199.99,
        originalPrice: 1399.99,
        discount: 14,
        link: '#',
        inStock: true,
        logo: '🛍️',
      },
      {
        merchant: 'Temu',
        price: 1349.99,
        link: '#',
        inStock: false,
        logo: '💰',
      },
    ],
  },
  {
    id: '2',
    name: 'AirPods Pro (2ème génération)',
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800&q=80',
    category: 'Audio',
    rating: 4.9,
    reviews: 3421,
    prices: [
      {
        merchant: 'Amazon',
        price: 249.99,
        originalPrice: 279.99,
        discount: 11,
        link: '#',
        inStock: true,
        logo: '🛒',
      },
      {
        merchant: 'Fnac',
        price: 259.99,
        originalPrice: 279.99,
        discount: 7,
        link: '#',
        inStock: true,
        logo: '📱',
      },
      {
        merchant: 'Cdiscount',
        price: 239.99,
        originalPrice: 279.99,
        discount: 14,
        link: '#',
        inStock: true,
        logo: '🛍️',
      },
      {
        merchant: 'Shein',
        price: 269.99,
        link: '#',
        inStock: true,
        logo: '👗',
      },
    ],
  },
  {
    id: '3',
    name: 'Nike Air Max 90 - Taille 42',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    category: 'Chaussures',
    rating: 4.6,
    reviews: 892,
    prices: [
      {
        merchant: 'Amazon',
        price: 119.99,
        originalPrice: 139.99,
        discount: 14,
        link: '#',
        inStock: true,
        logo: '🛒',
      },
      {
        merchant: 'Cdiscount',
        price: 109.99,
        originalPrice: 139.99,
        discount: 21,
        link: '#',
        inStock: true,
        logo: '🛍️',
      },
      {
        merchant: 'Temu',
        price: 129.99,
        link: '#',
        inStock: true,
        logo: '💰',
      },
      {
        merchant: 'Shein',
        price: 114.99,
        originalPrice: 139.99,
        discount: 18,
        link: '#',
        inStock: false,
        logo: '👗',
      },
    ],
  },
  {
    id: '4',
    name: 'MacBook Pro 14" M3 Pro 512GB',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
    category: 'Ordinateur',
    rating: 4.9,
    reviews: 567,
    prices: [
      {
        merchant: 'Fnac',
        price: 2199.99,
        originalPrice: 2399.99,
        discount: 8,
        link: '#',
        inStock: true,
        logo: '📱',
      },
      {
        merchant: 'Amazon',
        price: 2249.99,
        originalPrice: 2399.99,
        discount: 6,
        link: '#',
        inStock: true,
        logo: '🛒',
      },
      {
        merchant: 'Cdiscount',
        price: 2149.99,
        originalPrice: 2399.99,
        discount: 10,
        link: '#',
        inStock: true,
        logo: '🛍️',
      },
    ],
  },
  {
    id: '5',
    name: 'Samsung Galaxy Watch 6',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    category: 'Montre connectée',
    rating: 4.7,
    reviews: 1234,
    prices: [
      {
        merchant: 'Amazon',
        price: 299.99,
        originalPrice: 349.99,
        discount: 14,
        link: '#',
        inStock: true,
        logo: '🛒',
      },
      {
        merchant: 'Cdiscount',
        price: 279.99,
        originalPrice: 349.99,
        discount: 20,
        link: '#',
        inStock: true,
        logo: '🛍️',
      },
      {
        merchant: 'Fnac',
        price: 309.99,
        originalPrice: 349.99,
        discount: 11,
        link: '#',
        inStock: true,
        logo: '📱',
      },
      {
        merchant: 'Temu',
        price: 319.99,
        link: '#',
        inStock: false,
        logo: '💰',
      },
    ],
  },
  {
    id: '6',
    name: 'Sony WH-1000XM5 Casque sans fil',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    category: 'Audio',
    rating: 4.8,
    reviews: 2156,
    prices: [
      {
        merchant: 'Cdiscount',
        price: 349.99,
        originalPrice: 399.99,
        discount: 13,
        link: '#',
        inStock: true,
        logo: '🛍️',
      },
      {
        merchant: 'Amazon',
        price: 369.99,
        originalPrice: 399.99,
        discount: 8,
        link: '#',
        inStock: true,
        logo: '🛒',
      },
      {
        merchant: 'Fnac',
        price: 379.99,
        originalPrice: 399.99,
        discount: 5,
        link: '#',
        inStock: true,
        logo: '📱',
      },
    ],
  },
];

const HomePage = () => {
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (query: string) => {
    setIsSearching(true);
    setTimeout(() => {
      const filtered = mockProducts.filter((product) =>
        product.name.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filtered.length > 0 ? filtered : mockProducts);
      setIsSearching(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Header />

      <main className="pt-20">
        <section id="home" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#E60023] bg-clip-text text-transparent"
              >
                Comparez les prix
                <br />
                <span className="text-gray-800">Économisez intelligemment</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto"
              >
                Trouvez le meilleur prix parmi Amazon, Cdiscount, Temu, Shein
                et bien plus encore
              </motion.p>
            </motion.div>

            <SearchBar onSearch={handleSearch} />

            {selectedProduct ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-12"
              >
                <motion.button
                  onClick={() => setSelectedProduct(null)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mb-6 px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-full font-medium transition-colors"
                >
                  ← Retour aux résultats
                </motion.button>
                <PriceComparison product={selectedProduct} />
              </motion.div>
            ) : (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-16 mb-8"
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-center">
                    {searchResults.length > 0
                      ? 'Résultats de votre recherche'
                      : 'Produits populaires'}
                  </h2>
                  <p className="text-gray-600 text-center">
                    {searchResults.length > 0
                      ? `${searchResults.length} produit(s) trouvé(s)`
                      : 'Découvrez les meilleures offres du moment'}
                  </p>
                </motion.div>

                {isSearching ? (
                  <div className="flex justify-center items-center py-20">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-16 h-16 border-4 border-[#E60023] border-t-transparent rounded-full"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {(searchResults.length > 0
                      ? searchResults
                      : mockProducts
                    ).map((product, index) => (
                      <motion.div
                        key={product.id}
                        onClick={() => setSelectedProduct(product)}
                        className="cursor-pointer"
                      >
                        <ProductCard product={product} index={index} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#E60023] to-[#FF6F00]">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center text-white"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ne manquez plus jamais une bonne affaire
              </h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Créez des alertes de prix et soyez notifié dès qu'un produit
                baisse de prix
              </p>
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-[#E60023] rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all"
              >
                Créer une alerte gratuite
              </motion.button>
            </motion.div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {[
                {
                  icon: '⚡',
                  title: 'Comparaison instantanée',
                  description:
                    'Comparez les prix de millions de produits en quelques secondes',
                },
                {
                  icon: '🔔',
                  title: 'Alertes personnalisées',
                  description:
                    'Recevez des notifications lorsque vos produits préférés baissent de prix',
                },
                {
                  icon: '💰',
                  title: 'Économies garanties',
                  description:
                    'Trouvez toujours le meilleur prix et économisez sur tous vos achats',
                },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all text-center"
                >
                  <div className="text-6xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
