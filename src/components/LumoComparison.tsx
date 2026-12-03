import { useMediaQuery } from '@chakra-ui/react'
import { withBase } from '@/utils/asset'
import styles from './LumoComparison.module.css'

export default function LumoComparison({ controls = false }: { controls?: boolean }) {
  const [stacked] = useMediaQuery('(max-width: 600px)', { ssr: false })
  const asset = withBase(`videos/lumo-3/tray-transfer${stacked ? '-stacked' : ''}`)
  return (
    <div className={styles.comparison}>
      <video src={asset + '.mp4'} poster={asset + '.jpg'} width={stacked ? 320 : 640} height={stacked ? 360 : 180}
        aria-label={`The gripper moves a yellow object toward the tray. Robot trial ${stacked ? 'above' : 'on the left'}, LUMO-3 prediction ${stacked ? 'below' : 'on the right'}.`}
        autoPlay muted playsInline controls={controls} loop={controls} disablePictureInPicture />
      <span className={styles.trial} aria-hidden="true">Robot trial</span>
      <span className={styles.prediction} aria-hidden="true">LUMO-3 prediction</span>
    </div>
  )
}
