import type en from '../../en/ui/roi-game'

/** Same shape as locales/en/ui/roi-game.ts. */
const words: typeof en = {
  name: 'Punto de equilibrio de OpenLIT. Flechas izquierda y derecha para correr, Espacio para patear, Escape para salir.',
  budget: '% del presupuesto',
  hint: 'Mueve el ratón o usa ← → para correr. Clic o Espacio para patear',
  hintTouch: 'Arrastra para correr, toca para patear',
  goal: 'Los agentes consumen el presupuesto y las gemas que ganan lo rellenan. Corre al lado contrario del peso para nivelar la viga o se caerán.',
  over: '¡Se acabó el presupuesto!',
  brag: (score: string) =>
    `Tiré de un subibaja a agentes de IA que cobraban de más y ahorré ${score}. Recursos Humanos quiere hablar conmigo.`,
  lost: '¡Agente perdido!',
  paid: '¡Amortizado!',
  poor: 'Los agentes rojos cuestan más de lo que aportan. Échalos de una patada',
  big: 'Los agentes grandes cuestan más y aportan más. Cuidado con la inclinación',
}

export default words
