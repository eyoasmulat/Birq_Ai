import { navigationSurface } from '../styles/appearance'

export function HeroGradient() {
  return <div aria-hidden="true" className={'pointer-events-none absolute inset-0 overflow-hidden ' + navigationSurface}/>
}
