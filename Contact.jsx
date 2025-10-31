export default function Contact() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-green-800 text-center">Contact Us</h2>
      <form className="mt-8 bg-white p-6 rounded-lg shadow space-y-4">
        <input type="text" placeholder="Your Name" className="w-full border p-2 rounded" />
        <input type="email" placeholder="Your Email" className="w-full border p-2 rounded" />
        <textarea placeholder="Message" className="w-full border p-2 rounded"></textarea>
        <button className="bg-green-700 text-white px-4 py-2 rounded-md">Send Message</button>
      </form>
    </section>
  );
}
