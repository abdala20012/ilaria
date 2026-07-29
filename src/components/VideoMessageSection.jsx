import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { registerMedia, notifyPlaying, notifyStopped } from '../utils/mediaCoordinator'
import './VideoMessageSection.css'

// لإضافة الفيديوهات:
// حطي 3 ملفات فيديو (mp4) في مجلد public/video وسميهم بالظبط:
// video1.mp4, video2.mp4, video3.mp4
// مفيش أي تعديل تاني مطلوب — الموقع هيعرضهم تلقائي.
// وبمجرد ما أي فيديو يتشغل، صوت الموسيقى وأي صوت تاني في الصفحة
// هيوقف تلقائي عشان صوت الفيديو يبقى واضح لوحده.

const videos = [
  { id: 1, caption: 'يوم استلامك للنتيجة.. أحلى يوم فرحة' },
  { id: 2, caption: 'لحظة سعادتك بنجاحك في الثانوية العامة' },
  { id: 3, caption: 'مبروك يا دكتورة صيدلة.. المستقبل كله قدامك' },
]

function VideoCard({ id, caption }) {
  const [videoAvailable, setVideoAvailable] = useState(true)
  const videoRef = useRef(null)
  const mediaKey = `video-${id}`
  const videoSrc = `/video/video${id}.mp4`

  useEffect(() => {
    const unregister = registerMedia(mediaKey, {
      pause: () => videoRef.current?.pause(),
    })
    return unregister
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const onPlay = () => notifyPlaying(mediaKey)
    const onPause = () => notifyStopped(mediaKey)
    const onError = () => setVideoAvailable(false)
    video.addEventListener('play', onPlay)
    video.addEventListener('pause', onPause)
    video.addEventListener('ended', onPause)
    video.addEventListener('error', onError)
    return () => {
      video.removeEventListener('play', onPlay)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('ended', onPause)
      video.removeEventListener('error', onError)
    }
  }, [])

  return (
    <motion.div
      className="video-card"
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7 }}
    >
      {videoAvailable ? (
        <video
          ref={videoRef}
          className="video-player"
          src={videoSrc}
          controls
          playsInline
          preload="metadata"
          onError={() => setVideoAvailable(false)}
        />
      ) : (
        <div className="video-placeholder">
          <span className="video-placeholder-icon">▶</span>
          <p>لسه معملتش أبلود للفيديو ده — حطيه في public/video باسم video{id}.mp4</p>
        </div>
      )}
      <p className="video-caption">{caption}</p>
    </motion.div>
  )
}

export default function VideoMessageSection() {
  return (
    <section className="video-section" id="video">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-tag">لحظات مبروك يا دكتورة</span>
        <h2 className="section-title">شوفي فرحتنا بنجاحك</h2>
        <p className="section-subtitle">حبيت أحتفظلك بأحلى اللحظات دي ♥</p>
      </motion.div>

      <div className="video-grid">
        {videos.map((video) => (
          <VideoCard key={video.id} {...video} />
        ))}
      </div>
    </section>
  )
}
