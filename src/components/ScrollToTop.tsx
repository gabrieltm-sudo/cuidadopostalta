import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Leva a página ao topo a cada troca de rota. Links com âncora (#secao) são ignorados
// para que o índice "Nesta página" continue rolando até a seção.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    // Move o foco para o conteúdo: leitores de tela passam a ler a nova página e o teclado recomeça dali.
    document.getElementById('conteudo')?.focus({ preventScroll: true })
  }, [pathname, hash])

  return null
}
