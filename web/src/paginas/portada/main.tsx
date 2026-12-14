import { montar } from '@/compartido/montar'
import { Portada } from './Portada'
import './portada.css'

montar(<Portada />)
// La analítica se carga aparte, después de mostrar la página.
void import('@/compartido/analitica').then((m) => m.iniciarAnalitica())
