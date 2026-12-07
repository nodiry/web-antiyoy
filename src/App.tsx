import { useEffect, useState } from 'react'
import Game from './Game'
import Landing from './components/Landing'
import { getLang, setLang } from './lib/i18n'
import type { Lang } from './lib/lang'

const isPlaying = () => location.hash === '#play'

export default function App() {
  const [lang, setLangState] = useState(getLang)
  const [playing, setPlaying] = useState(isPlaying)

  useEffect(() => {
    const onHash = () => setPlaying(isPlaying())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function onLang(next: Lang) {
    setLang(next)
    setLangState(next)
  }

  return playing ? <Game lang={lang} onLang={onLang} /> : <Landing lang={lang} onLang={onLang} />
}
