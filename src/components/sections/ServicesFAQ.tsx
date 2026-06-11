import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Accordion from '@/components/ui/Accordion'

const faqItems = [
  {
    question: 'Do I need to book in advance, or can I walk in?',
    answer:
      'We recommend booking ahead, especially for colour, lash, and spa treatments, as these need a dedicated time slot. Walk-ins are welcome for quick services like manicures when a chair is free, but booking online or via WhatsApp guarantees your spot.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'We kindly ask for at least 4 hours notice if you need to cancel or reschedule, so we can offer the slot to another client. Late cancellations and no-shows may be asked to pay a small deposit on future bookings.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept cash, all major debit and credit cards, EFT, and SnapScan. Payment is taken at the end of your visit at our reception desk.',
  },
  {
    question: 'Do you offer gift vouchers?',
    answer:
      'Yes, gift vouchers are available for any treatment or a custom amount, and make a lovely gift. Message us on WhatsApp or visit the salon and our team will set one up for you.',
  },
  {
    question: 'How should I prepare for a colour or chemical treatment?',
    answer:
      'Come with clean, product-free hair if possible, and let your stylist know about any previous colour, keratin, or chemical treatments during your consultation so we can recommend the safest, best result for your hair.',
  },
  {
    question: 'Is parking available at the salon?',
    answer:
      'Yes, free, secure on-site parking is available right outside the salon on Bryanston Drive, just steps from our front door.',
  },
]

export default function ServicesFAQ() {
  return (
    <section className="bg-cream-100 py-24">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Common Questions"
          description="Everything you need to know before your visit. Can't find what you're looking for? Reach out on WhatsApp."
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto mt-16 max-w-3xl"
        >
          <Accordion items={faqItems} />
        </motion.div>
      </Container>
    </section>
  )
}
