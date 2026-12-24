import { navigationSurface } from '../styles/appearance'

export function HeroGradient() {
  return <div aria-hidden="true" className={'pointer-events-none absolute inset-0 overflow-hidden ' + navigationSurface}>
    <svg className="hero-wave-lines absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="none" fill="none">
      <path className="hero-wave hero-wave-one" d="M-80 188C170 105 324 155 548 213C780 274 1000 104 1247 117C1412 126 1504 165 1680 218" stroke="#65779E" strokeOpacity=".32" strokeWidth="5"/>
      <path className="hero-wave hero-wave-two" d="M-80 232C163 158 330 195 561 249C786 302 1000 149 1245 160C1425 169 1525 206 1680 253" stroke="#7FA5D0" strokeOpacity=".44" strokeWidth="3"/>
      <path className="hero-wave hero-wave-three" d="M-80 678C168 583 358 655 570 711C804 773 1031 624 1250 591C1428 565 1522 595 1680 642" stroke="#C58DB7" strokeOpacity=".42" strokeWidth="6"/>
      <path className="hero-wave hero-wave-four" d="M-80 734C186 651 363 709 578 754C812 803 1037 681 1267 645C1425 620 1534 647 1680 690" stroke="#777C9F" strokeOpacity=".28" strokeWidth="4"/>
      <path className="hero-wave hero-wave-five" d="M205 -80C286 132 220 260 235 425C251 591 351 683 490 980" stroke="#86A9D1" strokeOpacity=".32" strokeWidth="6"/>
      <path className="hero-wave hero-wave-six" d="M1320 -80C1244 122 1315 282 1332 417C1350 555 1279 699 1124 980" stroke="#C88FB8" strokeOpacity=".28" strokeWidth="6"/>
    </svg>
  </div>
}
