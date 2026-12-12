export type Ingredient = {
  amount?: number
  unit?: 'g' | 'Pck.'
  name: string
  note?: string
}

const number = new Intl.NumberFormat('de-DE', { useGrouping: false })

export function portionLabel(portions: number) {
  return `${number.format(portions)} ${portions <= 1 ? 'Portion' : 'Portionen'}`
}

export function quantity(item: Ingredient, portions: number) {
  return item.amount ? `${number.format(item.amount * portions)} ${item.unit}` : 'n. B.'
}

const ingredientGroups: { title: string; items: Ingredient[] }[] = [
  {
    title: 'Für den Teig',
    items: [
      { amount: 200, unit: 'g', name: 'Gemahlene Mandeln' },
      { amount: 100, unit: 'g', name: 'Mehl' },
      { amount: 55, unit: 'g', name: 'Zucker' },
      { amount: 2, unit: 'Pck.', name: 'Vanillezucker' },
      { amount: 65, unit: 'g', name: 'Vegane Margarine', note: 'z. B. Alsan S Halbfett' },
      { name: 'Sojamilch', note: 'Sojadrink' },
    ],
  },
  {
    title: 'Zum Wälzen',
    items: [{ name: 'Puderzucker' }, { name: 'Vanillezucker' }],
  },
]

export const recipe = {
  kicker: 'Weihnachtsbäckerei',
  title: 'Vanillekipferl',
  intro: 'Zartes Mandelgebäck mit einem Hauch Vanille und einer feinen Schicht Puderzucker. Ein Weihnachtsklassiker ganz ohne Ei und Milch.',
  meta: {
    prep: { label: 'Arbeitszeit', value: '20 Min.' },
    bake: { label: 'Backzeit', value: '8–10 Min.' },
    total: { label: 'Gesamt', value: 'ca. 30 Min.' },
    oven: { label: 'Backofen', value: '170 °C Umluft' },
  },
  ingredientGroups,
  steps: [
    {
      title: 'Teig kneten',
      text: 'Mandeln, Mehl, Zucker und Vanillezucker vermischen. Die Margarine dazugeben und alles kurz verkneten. Nach und nach so viel Sojamilch einarbeiten, bis der Teig zusammenhält. Den Backofen auf 170 °C Umluft vorheizen.',
    },
    {
      title: 'Kipferl formen & backen',
      text: 'Kleine Teigstücke zu Kugeln rollen. Aus jeder Kugel eine kurze Rolle formen und zu einem Halbmond biegen. Die Kipferl auf ein Blech mit Backpapier setzen und 8–10 Minuten backen. Sobald die Spitzen leicht gebräunt sind, aus dem Ofen nehmen.',
    },
    {
      title: 'In Zucker wälzen',
      text: 'Die Kipferl noch warm mit Puderzucker bestäuben. Vorsichtig wenden und in Vanillezucker wälzen oder den Vanillezucker darüberstreuen.',
    },
  ],
  tips: [
    'Den Teig mit kühlen Händen nur kurz kneten. So bleiben die Kipferl schön mürbe.',
    'Sojamilch löffelweise zugeben, bis der Teig sich gut formen lässt, ohne zu kleben.',
  ],
  serving: 'Zu einer Tasse Kaffee oder Tee schmecken die Kipferl auch nach Weihnachten.',
  source: {
    text: '»Vegane Vanillekipferl« von cupcakequeenx3 auf Chefkoch.de',
    url: 'https://www.chefkoch.de/rezepte/2146701344941290/Vegane-Vanillekipferl.html',
  },
}
