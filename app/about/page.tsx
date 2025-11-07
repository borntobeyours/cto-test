import { Users, Target, Award, Heart } from 'lucide-react';

export const metadata = {
  title: 'About Us - HopeStore',
  description: 'Learn more about HopeStore and our mission to provide quality products at great prices.',
};

export default function AboutPage() {
  return (
    <main className="bg-gray-50">
      <div className="bg-gradient-to-r from-[#10b981] to-[#059669] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">About HopeStore</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Your trusted online marketplace for quality products at unbeatable prices
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Founded in 2020, HopeStore was born from a simple idea: to create an online marketplace 
                where everyone can find quality products at affordable prices. What started as a small 
                operation has grown into a trusted platform serving thousands of customers worldwide.
              </p>
              <p>
                We believe that shopping online should be easy, enjoyable, and accessible to everyone. 
                That&apos;s why we&apos;ve built a platform that combines the best products from various categories 
                with a seamless shopping experience.
              </p>
              <p>
                Today, HopeStore continues to expand our product offerings and improve our services, 
                always keeping our customers at the heart of everything we do.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#10b981] text-white rounded-full mb-4">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Our Mission</h3>
              <p className="text-gray-700">
                To provide customers with high-quality products at competitive prices while delivering 
                exceptional service and building lasting relationships.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#10b981] text-white rounded-full mb-4">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Our Vision</h3>
              <p className="text-gray-700">
                To become the most trusted and preferred online marketplace, known for our quality, 
                reliability, and customer-first approach.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6 text-center">Why Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#10b981] text-white rounded-lg flex items-center justify-center">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Quality Products</h3>
                  <p className="text-gray-700">
                    We carefully select and vet every product to ensure it meets our high standards.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#10b981] text-white rounded-lg flex items-center justify-center">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Fast Delivery</h3>
                  <p className="text-gray-700">
                    Quick and reliable shipping to get your orders to you as fast as possible.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#10b981] text-white rounded-lg flex items-center justify-center">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Secure Shopping</h3>
                  <p className="text-gray-700">
                    Your data is protected with industry-standard security measures.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#10b981] text-white rounded-lg flex items-center justify-center">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-bold mb-2">24/7 Support</h3>
                  <p className="text-gray-700">
                    Our customer support team is always here to help you.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#10b981] to-[#059669] text-white rounded-lg p-8 text-center">
            <Users className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
            <p className="text-lg mb-6">
              Thousands of satisfied customers trust HopeStore for their shopping needs
            </p>
            <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div>
                <div className="text-4xl font-bold mb-2">10K+</div>
                <div className="text-sm">Happy Customers</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">5K+</div>
                <div className="text-sm">Products</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50+</div>
                <div className="text-sm">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
