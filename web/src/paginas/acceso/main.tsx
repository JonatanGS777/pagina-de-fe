import { montar } from '@/compartido/montar'
import { Acceso } from './Acceso'
import './acceso.css'

montar(<Acceso />)
// La analítica se carga aparte, después de mostrar la página.
void import('@/compartido/analitica').then((m) => m.iniciarAnalitica())
