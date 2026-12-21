import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { LuCheck, LuMinus, LuPlus } from 'react-icons/lu'
import Button from '../Button/Button.jsx'
import FadeIn from '../FadeIn/FadeIn.jsx'
import UkFlag from '../UkFlag/UkFlag.jsx'
import { fotoLivros, simulador } from '../../data/homeContent.js'
import { formatBRL, simular, valorHora } from '../../utils/simulador.js'
import './Pricing.css'

const OUTRO = 'outro'
const AVULSA = 'avulsa'
const included = ['Aulas particulares e individuais', 'Material internacional incluso', 'Para todos os níveis']

function formatDuracao(horas) {
  const h = Math.floor(horas)
  const min = Math.round((horas - h) * 60)
  if (!h) return `${min}min`
  return min ? `${h}h${min}` : `${h}h`
}

const formatHoras = (n) => `${n.toLocaleString('pt-BR')}h`

function Stepper({ value, onChange, step, min, max, format, label }) {
  const change = (delta) => onChange(Math.min(max, Math.max(min, value + delta)))
  return (
    <div className="sim__stepper">
      <button type="button" onClick={() => change(-step)} disabled={value <= min} aria-label={`Diminuir ${label}`}>
        <LuMinus aria-hidden="true" />
      </button>
      <output aria-live="polite">{format(value)}</output>
      <button type="button" onClick={() => change(step)} disabled={value >= max} aria-label={`Aumentar ${label}`}>
        <LuPlus aria-hidden="true" />
      </button>
    </div>
  )
}

function OptionGroup({ legend, name, options, value, onChange, custom, onCustomChange, stepper, format, hint }) {
  const select = (opt) => {
    if (opt === OUTRO && typeof value === 'number') onCustomChange(value)
    onChange(opt)
  }

  return (
    <fieldset className="sim__group">
      <legend className="sim__legend">{legend}</legend>
      <div className="sim__chips">
        {[...options, OUTRO].map((opt) => (
          <label key={opt} className={`sim__chip${value === opt ? ' is-active' : ''}`}>
            <input type="radio" name={name} checked={value === opt} onChange={() => select(opt)} />
            {opt === OUTRO ? 'Outro valor' : format(opt)}
          </label>
        ))}
      </div>
      {value === OUTRO && (
        <div className="sim__custom">
          <Stepper value={custom} onChange={onCustomChange} format={format} label={legend.toLowerCase()} {...stepper} />
          <span>{hint}</span>
        </div>
      )}
    </fieldset>
  )
}

export default function Pricing() {
  const { state } = useLocation()
  const [semana, setSemana] = useState(1)
  const [semanaCustom, setSemanaCustom] = useState(1)
  const [carga, setCarga] = useState(simulador.cargas[0])
  const [cargaCustom, setCargaCustom] = useState(simulador.cargas[0])
  const [parcelas, setParcelas] = useState(simulador.maxParcelas)

  const horasSemana = semana === OUTRO ? semanaCustom : semana
  const avulsa = carga === AVULSA
  const horasTotais = carga === OUTRO ? cargaCustom : avulsa ? 0 : carga
  const r = simular({ horasTotais, horasSemana, parcelas })
  const hora = avulsa ? valorHora(0) : r.hora
  const mensalAvulsa = (horasSemana * hora * simulador.semanasDeAulaPorAno) / 12

  const resumo = avulsa
    ? `Aula avulsa, ${formatDuracao(horasSemana)} por semana, ${formatBRL(hora)} por hora/aula`
    : `${formatHoras(horasTotais)} no total, ${formatDuracao(horasSemana)} por semana, ${r.parcelas}x de ${formatBRL(r.parcela)}`

  return (
    <section id="valores" className="section pricing">
      <div className="container">
        <div className="pricing__head">
          <FadeIn as="h2" className="section-title">
            Valores
          </FadeIn>
          <FadeIn as="p" className="pricing__lead" delay={0.1}>
            Monte seu curso e veja quanto fica. Os valores são negociáveis: fechamos as condições com você depois da
            aula experimental.
          </FadeIn>
        </div>

        <FadeIn className="sim" delay={0.1}>
          <div className="row g-0">
            <div className="col-12 lg:col-7 sim__controls">
              <OptionGroup
                legend="Horas por semana"
                name="sim-semana"
                options={simulador.horasSemana}
                value={semana}
                onChange={setSemana}
                custom={semanaCustom}
                onCustomChange={setSemanaCustom}
                stepper={{ step: 0.5, min: 1, max: 10 }}
                format={formatDuracao}
                hint="por semana, de 30 em 30 minutos"
              />
              <OptionGroup
                legend="Carga horária total"
                name="sim-carga"
                options={[AVULSA, ...simulador.cargas]}
                value={carga}
                onChange={setCarga}
                custom={cargaCustom}
                onCustomChange={setCargaCustom}
                stepper={{ step: 10, min: 10, max: 300 }}
                format={(opt) => (opt === AVULSA ? 'Aula avulsa' : formatHoras(opt))}
                hint="no total, de 10 em 10 horas"
              />

              {avulsa ? (
                <p className="sim__hint sim__hint--box">
                  Na aula avulsa você paga por aula, sem pacote. Nos pacotes, quanto mais horas, menor o valor da hora.
                </p>
              ) : (
                <div className="sim__group">
                  <label htmlFor="sim-parcelas" className="sim__legend">
                    Parcelamento
                  </label>
                  <select
                    id="sim-parcelas"
                    className="sim__input sim__select"
                    value={r.parcelas}
                    onChange={(e) => setParcelas(Number(e.target.value))}
                  >
                    {Array.from({ length: r.maxParcelas }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n === 1 ? 'À vista' : `${n}x`}
                      </option>
                    ))}
                  </select>
                  <p className="sim__hint">
                    Com essa frequência, o curso dura cerca de {r.meses} {r.meses === 1 ? 'mês' : 'meses'}.{' '}
                    {r.maxParcelas > 1
                      ? `Parcelamento em até ${r.maxParcelas}x (matrícula + ${r.maxParcelas - 1}).`
                      : 'Pagamento à vista.'}
                  </p>
                </div>
              )}
            </div>

            <div className="col-12 lg:col-5 sim__result" aria-live="polite">
              {avulsa ? (
                <>
                  <p className="sim__others">
                    Outros cursos: <s>{formatBRL(simulador.outrosValorHora)} por hora</s>
                  </p>
                  <span className="sim__label">Seu investimento</span>
                  <p className="sim__price">
                    {formatBRL(hora)}
                    <small>por hora/aula</small>
                  </p>
                  <p className="sim__total">
                    Com {formatDuracao(horasSemana)} por semana, cerca de <strong>{formatBRL(mensalAvulsa)}</strong> por mês.
                  </p>
                  <p className="sim__saving">No pacote de 40h, a hora sai por {formatBRL(valorHora(40))}</p>
                </>
              ) : (
                <>
                  <p className="sim__others">
                    Outros cursos:{' '}
                    <s>
                      {r.parcelas}x de {formatBRL(r.outrosParcela)}
                    </s>
                  </p>
                  <span className="sim__label">Seu investimento</span>
                  <p className="sim__price">
                    {r.parcelas > 1 && <small>{r.parcelas}x de</small>}
                    {formatBRL(r.parcela)}
                  </p>
                  <p className="sim__total">
                    Total do curso: <strong>{formatBRL(r.total)}</strong> ({formatBRL(r.hora)} por hora/aula)
                  </p>
                  {r.economia > 0 && <p className="sim__saving">Você economiza {formatBRL(r.economia)}</p>}
                </>
              )}

              <ul className="sim__list">
                {included.map((item) => (
                  <li key={item}>
                    <LuCheck aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <Button to="/agendamento" state={{ ...state?.form, simulacao: resumo }} className="sim__cta">
                Quero aprender inglês
              </Button>
              <p className="sim__note">Simulação de referência. Valores e condições negociáveis.</p>
            </div>
          </div>
        </FadeIn>

        <FadeIn className="pricing__material">
          <img src={fotoLivros} alt="Livros de inglês" width="96" height="144" loading="lazy" />
          <div>
            <p className="pricing__material-title">
              <UkFlag width={28} className="pricing__material-flag" />
              Material didático internacional
            </p>
            <p className="pricing__material-text">
              Conteúdo de padrão internacional, incluso em todos os planos, sem custo extra.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
