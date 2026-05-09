import { motion } from "motion/react";

export default function Terms() {
  return (
    <div className="pt-32 pb-40 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-serif">Terms & Conditions</h1>
            <p className="text-brand-black/60">Last updated: May 2026</p>
          </div>

          <div className="prose prose-brand max-w-none space-y-8 text-brand-black/80 leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-brand-deep">1. Booking & Appointments</h2>
              <p>
                To ensure high-quality service, we recommend booking in advance. 
                A deposit may be required to secure your appointment. Please arrive at least 5 minutes early for your scheduled session.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-brand-deep">2. Cancellation Policy</h2>
              <p>
                We value your time and ours. Cancellations made less than 24 hours before the appointment may result in a cancellation fee or forfeiture of your deposit. 
                "No-shows" will be charged the full service amount.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-brand-deep">3. Health & Safety</h2>
              <p>
                Please inform your technician of any allergies, eye sensitivities, or skin conditions before your treatment. 
                We reserve the right to refuse service if we believe a treatment may be harmful to your health.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-brand-deep">4. Treatment Results</h2>
              <p>
                Individual results for lash extensions, brow artistry, and skin treatments can vary based on natural features and aftercare. 
                We provide detailed aftercare instructions to ensure the best longevity for your treatments.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-brand-deep">5. Training Programs</h2>
              <p>
                Payments for training courses are non-refundable but may be transferable to a future date if requested with sufficient notice. 
                Certification is provided upon successful completion of all course requirements.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
