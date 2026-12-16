import { montar } from '@/compartido/montar'
import { Pagina } from './Pagina'
import './estilos.css'

montar(<Pagina />)
void import('@/compartido/analitica').then((m) => m.iniciarAnalitica())
