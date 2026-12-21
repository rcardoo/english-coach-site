import { LuArrowRight, LuShieldCheck } from 'react-icons/lu'
import estudante from '../../assets/otimizadas/teste-nivel-estudante.webp'
import Button from '../Button/Button.jsx'
import FadeIn from '../FadeIn/FadeIn.jsx'
import { VIDEO_AULA_ID } from '../../data/homeContent.js'
import './ScheduleCta.css'

export default function ScheduleCta() {
  return (
    <section id="agendar" className="schedule">
      <div className="container">
        <div className="row align-items-center g-8">
          <div className="col-12 lg:col-5">
            <FadeIn as="h2" className="schedule__title">
              Veja como são as nossas aulas
            </FadeIn>
            <FadeIn as="p" className="schedule__text" delay={0.1}>
              Aula particular, online e no seu ritmo. Assista e agende a sua aula experimental grátis.
            </FadeIn>

            <FadeIn delay={0.2}>
              <Button to="/agendamento" className="schedule__btn">
                Agendar aula experimental grátis <LuArrowRight size={16} aria-hidden="true" />
              </Button>
            </FadeIn>

            <img
              src={estudante}
              alt=""
              className="schedule__image d-none lg:d-block"
              loading="lazy"
              width="190"
              height="190"
            />
          </div>

          <div className="col-12 lg:col-7">
            <FadeIn direction="left" delay={0.15}>
              <div className="schedule__video">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${VIDEO_AULA_ID}?rel=0`}
                  title="Vídeo: como são as aulas"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <p className="schedule__notice">
                <LuShieldCheck size={16} aria-hidden="true" />
                Vídeo gravado mediante autorização das pessoas envolvidas.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
