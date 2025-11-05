export const metadata = {
  title: 'Terms & Conditions - HopeStore',
  description: 'Read our terms and conditions for using HopeStore.',
};

export default function TermsPage() {
  return (
    <main className="bg-gray-50">
      <div className="bg-gradient-to-r from-[#10b981] to-[#059669] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-xl">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
          <div className="prose prose-lg max-w-none">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using HopeStore, you accept and agree to be bound by the terms and 
              provisions of this agreement. If you do not agree to these terms, please do not use our service.
            </p>

            <h2>2. Use of Service</h2>
            <p>
              You agree to use our service only for lawful purposes and in accordance with these Terms. 
              You agree not to use our service:
            </p>
            <ul>
              <li>In any way that violates any applicable national or international law or regulation</li>
              <li>To transmit or procure the sending of any advertising or promotional material</li>
              <li>To impersonate or attempt to impersonate HopeStore or any employee or representative</li>
              <li>To engage in any conduct that restricts or inhibits anyone&apos;s use or enjoyment of the service</li>
            </ul>

            <h2>3. Account Registration</h2>
            <p>
              When you create an account with us, you must provide information that is accurate, complete, 
              and current at all times. Failure to do so constitutes a breach of the Terms, which may result 
              in immediate termination of your account.
            </p>

            <h2>4. Products and Pricing</h2>
            <p>
              All product descriptions, images, references, features, content, specifications, products, 
              and prices of products and services described or depicted on this website are subject to change 
              at any time without notice. We reserve the right to limit the quantities of any products or 
              services that we offer.
            </p>

            <h2>5. Orders and Payment</h2>
            <p>
              We reserve the right to refuse any order you place with us. We may, in our sole discretion, 
              limit or cancel quantities purchased per person, per household, or per order. All payments 
              must be made in full before shipment of your order.
            </p>

            <h2>6. Shipping and Delivery</h2>
            <p>
              We will make every effort to deliver products within the estimated timeframes. However, 
              delays may occasionally occur. We are not liable for any delays in shipments.
            </p>

            <h2>7. Returns and Refunds</h2>
            <p>
              Our Return and Refund Policy forms part of these Terms. Please review our Returns Policy 
              posted on this website for more information about your right to cancel and return products.
            </p>

            <h2>8. Intellectual Property</h2>
            <p>
              The service and its original content, features, and functionality are and will remain the 
              exclusive property of HopeStore and its licensors. Our trademarks and trade dress may not 
              be used in connection with any product or service without prior written consent.
            </p>

            <h2>9. Limitation of Liability</h2>
            <p>
              In no event shall HopeStore, its directors, employees, or agents be liable for any indirect, 
              incidental, special, consequential, or punitive damages arising out of or relating to your 
              use of the service.
            </p>

            <h2>10. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the jurisdiction 
              in which HopeStore operates, without regard to its conflict of law provisions.
            </p>

            <h2>11. Changes to Terms</h2>
            <p>
              We reserve the right to modify or replace these Terms at any time. If a revision is material, 
              we will provide at least 30 days&apos; notice prior to any new terms taking effect.
            </p>

            <h2>12. Contact Information</h2>
            <p>
              If you have any questions about these Terms, please contact us at:
            </p>
            <ul>
              <li>Email: legal@hopestore.id</li>
              <li>Phone: +1 (234) 567-8900</li>
              <li>Address: 123 Commerce Street, New York, NY 10001</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
