import { montar } from '@/compartido/montar'
import { useAnclasSuaves } from '@/compartido/useAnclasSuaves'
import { Pagina } from './Pagina'
import './estilos.css'

function Raiz() {
  useAnclasSuaves()
  return <Pagina />
}

montar(<Raiz />)
void import('@/compartido/analitica').then((m) => m.iniciarAnalitica())
