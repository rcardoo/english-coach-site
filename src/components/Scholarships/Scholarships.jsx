import { LuArrowRight, LuGraduationCap, LuSchool } from 'react-icons/lu'
import Button from '../Button/Button.jsx'
import FadeIn from '../FadeIn/FadeIn.jsx'
import './Scholarships.css'

const beneficios = [
  {
    icon: LuSchool,
    figure: '50%',
    unit: 'de desconto',
    title: 'Alunos da rede pública',
    text: 'Estuda em escola pública? Você paga metade do valor do curso.',
    tone: 'green',
  },
  {
    icon: LuGraduationCap,
    figure: 'Bolsa',
    unit: 'de estudos',
    title: 'Rede pública com notas acima da média',
    text: 'Estuda em escola pública e tira notas acima da média? Você pode ganhar bolsa de estudos no curso.',
    tone: 'blue',
  },
]

export default function Scholarships() {
  return (
    <section id="bolsas" className="section section--tinted scholarships">
      <div className="container">
        <div className="scholarships__head">
          <FadeIn as="h2" className="section-title">
            Bolsas e descontos
          </FadeIn>
          <FadeIn as="p" className="scholarships__lead" delay={0.1}>
            Queremos que mais gente aprenda inglês. Por isso, alunos da rede pública de ensino têm condições especiais.
          </FadeIn>
        </div>

        <div className="row g-6 scholarships__row">
          {beneficios.map(({ icon: Icon, figure, unit, title, text, tone }, i) => (
            <FadeIn key={title} className="col-12 md:col-6" delay={0.1 * i}>
              <article className={`scholarship scholarship--${tone}`}>
                <Icon className="scholarship__icon" aria-hidden="true" />
                <p className="scholarship__figure">
                  {figure} <span>{unit}</span>
                </p>
                <h3 className="scholarship__title">{title}</h3>
                <p className="scholarship__text">{text}</p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="scholarships__cta" delay={0.2}>
          <Button to="/agendamento" state={{ obs: 'Quero saber sobre bolsas e descontos' }}>
            Quero saber se tenho direito <LuArrowRight size={18} aria-hidden="true" />
          </Button>
          <p>Fale com a gente para conhecer as condições.</p>
        </FadeIn>
      </div>
    </section>
  )
}
