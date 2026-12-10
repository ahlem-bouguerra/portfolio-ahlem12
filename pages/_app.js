import '../styles/globals.css'
import { Inter, Space_Grotesk } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' })

export default function App({ Component, pageProps }) {
  return (
    <>
      {/* Polices aussi définies sur :root, pour les fenêtres rendues hors de ce div (galerie des projets). */}
      <style jsx global>{`
        :root {
          --font-inter: ${inter.style.fontFamily};
          --font-space-grotesk: ${spaceGrotesk.style.fontFamily};
        }
      `}</style>
      <div className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        <Component {...pageProps} />
      </div>
    </>
  )
}
