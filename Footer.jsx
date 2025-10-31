export default function Footer() {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="max-w-6xl mx-auto py-8 px-4 text-sm text-gray-600">
        <div className="flex flex-col md:flex-row justify-between">
          <div>
            <strong className="text-green-800">R2FF</strong>
            <div>Connecting farms to families, fresh from the roots.</div>
          </div>
          <div className="mt-4 md:mt-0">
            <div>Payment Methods: Cash on Delivery, Google Pay, PhonePe</div>
            <div className="mt-2">
              © {new Date().getFullYear()} Roots2FarmFresh — All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
