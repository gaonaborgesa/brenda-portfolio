import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

/**
 * StoryboardLightbox — wraps yet-another-react-lightbox for storyboard panels.
 *
 * Props:
 *   panels     {Array<{src, alt}>}  *required — array of panel image objects
 *   open       {boolean}            *required — controls lightbox visibility
 *   onClose    {function}           *required — called when lightbox should close
 *   startIndex {number}             optional  — which panel to open to (default 0)
 */
export default function StoryboardLightbox({ panels, open, onClose, startIndex = 0 }) {
  // Map our panel format to the slides format expected by YARL
  const slides = panels.map((panel) => ({
    src: panel.src,
    alt: panel.alt,
  }))

  return (
    <Lightbox
      open={open}
      close={onClose}
      slides={slides}
      index={startIndex}
      styles={{
        // Override lightbox background to match our dark theme
        container: { backgroundColor: 'rgba(15, 17, 23, 0.97)' },
      }}
    />
  )
}
