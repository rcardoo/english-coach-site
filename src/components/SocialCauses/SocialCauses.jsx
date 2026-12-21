import { LuHeartHandshake, LuSchool, LuShoppingBasket } from 'react-icons/lu'
import FadeIn from '../FadeIn/FadeIn.jsx'
import { fotoCausasSociais } from '../../data/homeContent.js'
import './SocialCauses.css'

const causas = [
  {
    icon: LuSchool,
    title: 'Desconto para a rede pública',
    text: 'Alunos de escolas públicas estudam com 50% de desconto.',
  },
  {
    icon: LuShoppingBasket,
    title: 'Distribuição de cestas básicas',
    text: 'Ajudamos famílias da nossa comunidade com cestas básicas.',
  },
  {
    icon: LuHeartHandshake,
    title: 'Aulas para comunidades',
    text: 'Aulas aos fins de semana levando o inglês para comunidades.',
  },
]

export default function SocialCauses() {
  return (
    <section id="causas-sociais" className="social">
      <div className="container">
        <FadeIn className="social__card" style={{ '--social-bg': `url(${fotoCausasSociais})` }}>
          <div className="social__head">
            <h2 className="social__title">Causas sociais que apoiamos</h2>
            <p className="social__lead">Ensinar inglês também é abrir portas. Por isso, a escola participa de ações na comunidade.</p>
          </div>
          <ul className="social__list">
            {causas.map(({ icon: Icon, title, text }) => (
              <li key={title} className="social__item">
                <Icon className="social__icon" aria-hidden="true" />
                <div>
                  <h3 className="social__item-title">{title}</h3>
                  <p className="social__item-text">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  )
}
