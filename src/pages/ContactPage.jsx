import { motion } from 'framer-motion';
import ContactSection from '../components/ContactSection';
import PageHeader from '../components/PageHeader';

export default function ContactPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        pageName="Contact"
        eyebrow="Visit & Connect"
        title="Find Your Table at Brew & Bite"
        subtitle="Drop by for a quiet morning espresso, check our daily opening hours, or send us a note for group tables and takeaway platters."
      />
      <ContactSection hideHeader />
    </motion.div>
  );
}
