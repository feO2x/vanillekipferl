import { useState } from 'react'
import { Check, Clock, Minus, Plus, Printer, Thermometer, Timer } from 'lucide-react'
import { recipe, portionLabel, quantity } from './recipe'
import { Divider, Holly, Kipferl, Snowflake, Star, Twinkles } from './Ornaments'

const { prep, bake, total, oven } = recipe.meta
const facts = [
  { ...prep, Icon: Clock },
  { ...bake, Icon: Timer },
  { ...total, Icon: Clock },
  { ...oven, Icon: Thermometer },
]

// The A4 sheet uses different typefaces from the screen layout.
async function printRecipe() {
  const fonts = ['1em "Great Vibes"', '500 1em Cinzel', '700 1em Cinzel',
    ...['400', '700', 'italic 400', 'italic 700'].map(style => `${style} 1em "Cormorant Garamond"`)]
  await Promise.allSettled(fonts.map(font => document.fonts.load(font)))
  window.print()
}

function Intro({ portions }: { portions: number }) {
  return (
    <header className="header">
      <div className="intro">
        <p className="kicker print-only">
          <Star className="kicker-star" />{recipe.kicker}<Star className="kicker-star" />
        </p>
        <h1 className="title">
          <em className="screen-only">Vegane<Twinkles /></em>{' '}
          {recipe.title}
        </h1>
        <p className="subtitle print-only">
          vegan · eifrei · milchfrei{portions !== 1 && ` · ${portionLabel(portions)}`}
        </p>
        <p className="description screen-only">{recipe.intro}</p>
        <Divider className="print-only" />
      </div>
      <div className="photo screen-only">
        <img
          src={`${import.meta.env.BASE_URL}vanillekipferl.webp`}
          srcSet={`${import.meta.env.BASE_URL}vanillekipferl-small.webp 800w, ${import.meta.env.BASE_URL}vanillekipferl.webp 1536w`}
          sizes="(max-width: 760px) 92vw, (max-width: 1300px) 48vw, 630px"
          width="1536" height="1024" fetchPriority="high"
          alt="Frisch gebackene Vanillekipferl mit Puderzucker auf einem Keramikteller"
        />
        <div className="seal">
          <span>Gesamtzeit</span>
          <strong>{total.value.replace('ca. ', '')}</strong>
          <Star />
        </div>
      </div>
      <ul className="meta facts">
        {facts.map(({ label, value, Icon }) => (
          <li key={label} className={label === total.label ? 'print-only' : undefined}>
            <Icon aria-hidden />
            <span className="meta-label">{label}</span>
            <span className="meta-value">{value}</span>
          </li>
        ))}
      </ul>
    </header>
  )
}

function PortionPicker({ portions, setPortions }: { portions: number; setPortions: (value: number) => void }) {
  return (
    <div className="portions screen-only">
      <button aria-label="Eine halbe Portion weniger" disabled={portions === 0.5} onClick={() => setPortions(portions - 0.5)}>
        <Minus aria-hidden />
      </button>
      <output>{portionLabel(portions)}</output>
      <button aria-label="Eine halbe Portion mehr" disabled={portions === 12} onClick={() => setPortions(portions + 0.5)}>
        <Plus aria-hidden />
      </button>
    </div>
  )
}

function PrintDecorations() {
  return (
    <div className="print-only" aria-hidden>
      <Holly className="corner corner-tl" />
      <Holly className="corner corner-br" />
      <Snowflake className="flake" style={{ top: '20mm', left: '30mm', width: '6mm', opacity: .3 }} />
      <Snowflake className="flake" style={{ top: '34mm', left: '16mm', width: '4mm', opacity: .22 }} />
      <Snowflake className="flake" style={{ top: '9mm', right: '30mm', width: '5mm', opacity: .28 }} />
      <Snowflake className="flake" style={{ top: '26mm', right: '16mm', width: '7mm', opacity: .3 }} />
    </div>
  )
}

export default function App() {
  const [portions, setPortions] = useState(1)

  return (
    <>
      <div className="masthead screen-only">
        <div className="wrap">
          <div className="brand">
            <img src={`${import.meta.env.BASE_URL}zweig.svg`} alt="" width="50" height="46" />
            <span>Weihnachts<wbr />bäckerei</span>
          </div>
          <button className="print" onClick={printRecipe} aria-label="Rezept drucken" title="Auf einer A4-Seite drucken">
            <Printer size={18} aria-hidden />
            <span><span className="long-label">Rezept </span>drucken</span>
          </button>
        </div>
      </div>
      <main className="page wrap">
        <div className="frame">
          <PrintDecorations />
          <Intro portions={portions} />
          <div className="rule screen-only" aria-hidden><Snowflake /></div>
          <div className="recipe-body">
            <div className="columns">
              <section className="ingredients">
                <div className="group-heading">
                  <h2>Zutaten</h2>
                  <PortionPicker portions={portions} setPortions={setPortions} />
                </div>
                {recipe.ingredientGroups.map(group => (
                  <div key={group.title} className="group">
                    <h3>{group.title}</h3>
                    <ul>
                      {group.items.map(item => (
                        <li key={item.name}>
                          <label>
                            <input type="checkbox" />
                            <span className="box screen-only"><Check aria-hidden /></span>
                            <span className="amount">{quantity(item, portions)}</span>
                            <span className="name">
                              {item.name}
                              {item.note && <em>{item.note}</em>}
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p className="legend screen-only">n. B. = nach Bedarf</p>
                <div className="kipferl-plate print-only" aria-hidden>
                  <Kipferl className="kp kp-1" />
                  <Kipferl className="kp kp-2" />
                  <Kipferl className="kp kp-3" />
                  <Star className="kp-star kp-star-1" />
                  <Star className="kp-star kp-star-2" />
                </div>
              </section>
              <section className="steps">
                <h2>Zubereitung</h2>
                <ol>
                  {recipe.steps.map((step, index) => (
                    <li key={step.title}>
                      <span className="step-no" aria-hidden>{index + 1}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
            <aside className="tips">
              <h2>Tipps aus der Weihnachtsbäckerei</h2>
              <ul>
                {recipe.tips.map(tip => (
                  <li key={tip}>
                    <Star className="tip-star" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
          <footer className="footer">
            <p className="serving print-only">{recipe.serving}</p>
            <p className="greeting">Frohe Weihnachten!</p>
            <p className="dedication">Maike ist die Beste ❤️</p>
            <p className="source">Rezept nach <a href={recipe.source.url}>{recipe.source.text}</a></p>
          </footer>
        </div>
      </main>
    </>
  )
}
