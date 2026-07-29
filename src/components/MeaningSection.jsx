import { motion } from 'framer-motion'
import './MeaningSection.css'

const letters = [
  { l: 'إ', text: 'إحساس الأمان اللي بحسه لما بتكون جنبي' },
  { l: 'ي', text: 'يوم ما دخلت حياتي، الدنيا اتغيّرت كلها' },
  { l: 'ل', text: 'لسه فاكر أول لحظة شفتها فيها، ومش هنساها' },
  { l: 'ا', text: 'ابتسامتها بس بتنوّر يومي كله' },
  { l: 'ر', text: 'رقيّها وطموحها، دايمًا فخور بيها' },
  { l: 'ي', text: 'يا دكتورة صيدلة، فخري بيكي مالوش حدود' },
  { l: 'ا', text: 'آخر حرف، وآخر كلمة: بحبها' },
]

export default function MeaningSection() {
  return (
    <section className="meaning-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-tag">بحبك</span>
        <h2 className="section-title">مش مجرد كلمة بقولهالك</h2>
        <p className="section-subtitle">
          دي إحساس نابع من جوه قلبي، وكل حرف في اسمك ليه معنى عندي ♥
        </p>
      </motion.div>

      <div className="meaning-grid">
        {letters.map((item, i) => (
          <motion.div
            key={i}
            className="meaning-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
          >
            <span className="meaning-letter">{item.l}</span>
            <span className="meaning-text">{item.text}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
