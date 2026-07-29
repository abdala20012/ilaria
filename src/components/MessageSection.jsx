import { motion } from 'framer-motion'
import './MessageSection.css'

export default function MessageSection() {
  return (
    <section className="message-section">
      <motion.div
        className="message-wrapper"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="ring-glow-wrapper">
          <div className="ring-glow">
            <span className="ring-heart">♥</span>
          </div>
        </div>

        <h2 className="message-title">
          <span className="message-lead">يا أغلى إنسانة في حياتي...</span>
          <span className="signature">إيلاريا ❤️</span>
        </h2>

        <motion.p
          className="message-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          مبروك يا حبيبتي، ألف مبروك النجاح في الثانوية العامة، ومبروك المجموع اللي وصلك لحلمك في كلية الصيدلة.<br /><br />
          تعبك وسهرك وكل يوم ذاكرتي فيه من غير ما تتكسلي، كله كان ليه ثمن، ودلوقتي قطفتي التعب ده نجاح يستاهل الفخر.
          مش هعرف أعبّرلك بالكلام، بس حبيت أعملّك المكان ده عشان تعرفي قد إيه انتي مهمة بالنسبالي وقد إيه أنا فخور بيكي.<br /><br />
          من 12/6/2022 وأنا كل شوية باكتشف حاجة جديدة تخليني أحبك أكتر، وإنتي دايمًا بتثبتيلي إنك قد أي حاجة تحطيها قدامك.
          ضحكتك بتفرحني، وكلامك بيطمّني، وأي يوم تعبان يهون عليّا لما بسمع صوتك.<br /><br />
          ولو الزمن يرجع تاني مليون مرة، هختارك تاني من غير ما أفكر.<br /><br />
          وعد مني: هفضل جنبك في كل خطوة جاية في مشوارك الجديد، هحترمك وأقدّرك، وهكون معاكي في كل الظروف
          حلوة كانت ولا صعبة، وربنا يوفقك ويديمك في حياتي.</motion.p>

        <motion.div
          className="message-signature-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />

        <motion.p
          className="message-from"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
        >
          بحبك يا إيلاريا بجد، وربنا يخليكي ليا ويفضل يضحكك طول عمرك ❤️🌹
        </motion.p>
      </motion.div>
    </section>
  )
}
