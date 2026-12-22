import { useEffect, useRef, useState } from 'react';
import logo from '../assets/logo-original.png';
import portrait from '../assets/analucia.webp';
import aboutPortrait from '../assets/analucia-sobre.webp';
import Reviews from './Reviews';

const whatsapp = new URL('https://wa.me/5581988429803');
whatsapp.searchParams.set(
  'text',
  'Olá, Analúcia! Conheci seu site e gostaria de saber mais sobre o atendimento on-line.',
);

function WhatsAppLink(props) {
  return <a {...props} href={whatsapp.href} target="_blank" rel="noopener noreferrer" />;
}

function Brand() {
  return (
    <a
      className="brand flex items-center gap-[14px] whitespace-nowrap"
      href="#inicio"
      aria-label="Analúcia Guedes, início"
    >
      <span className="brand-symbol original-symbol" aria-hidden="true">
        <img src={logo} alt="" width="1582" height="650" />
      </span>
      <span>
        Analúcia Guedes<small>PSICOLOGIA CLÍNICA</small>
        <span className="brand-crp">CRP 02/24092</span>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="header">
      <Brand />
      <button
        className="menu-toggle"
        ref={menuButton}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
        type="button"
        aria-controls="nav"
      >
        Menu <span>☰</span>
      </button>
      <nav id="nav" className={menuOpen ? 'open' : undefined} aria-label="Navegação principal">
        <a onClick={() => setMenuOpen(false)} href="#sobre">
          Sobre mim
        </a>
        <a onClick={() => setMenuOpen(false)} href="#terapia">
          A psicoterapia
        </a>
        <a onClick={() => setMenuOpen(false)} href="#como-funciona">
          Como funciona
        </a>
        <a onClick={() => setMenuOpen(false)} href="#duvidas">
          Dúvidas
        </a>
      </nav>
      <WhatsAppLink className="button small header-cta">
        Vamos conversar <span>↗</span>
      </WhatsAppLink>
    </header>
  );
}
function Hero() {
  return (
    <section
      className="hero section relative grid grid-cols-[1.12fr_1fr] items-center gap-[5vw] overflow-hidden pt-[74px] pb-[84px] max-[1050px]:gap-[35px] max-[720px]:grid-cols-1 max-[720px]:gap-9 max-[720px]:pt-11 max-[720px]:pb-[65px]"
      id="inicio"
    >
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="dot"></span> PSICOTERAPIA ON-LINE PARA ADULTOS
        </p>
        <h1>
          Um espaço para
          <br /> se escutar.
          <br /> <em>Um tempo para você.</em>
        </h1>
        <div className="approach-highlight">
          <span aria-hidden="true">&#10035;&#65038;</span>
          <div>
            <strong>Gestalt-terapia</strong>
            <span>Abordagem Humanista · Formação pelo Instituto Mutuar</span>
          </div>
        </div>
        <p className="intro">
          Meu nome é <strong>Analúcia</strong>, sou <strong>Psicóloga Clínica</strong> de abordagem
          Humanista, com formação em <strong>Gestalt-terapia pelo Instituto Mutuar</strong>. Moro em
          Recife-PE e atendo <strong>adultos na modalidade on-line</strong>, no período da noite{' '}
          <strong>(das 19h às 22h)</strong>.
        </p>
        <WhatsAppLink className="button">
          Vamos dar o primeiro passo? <span>↗</span>
        </WhatsAppLink>
        <div className="hero-note">
          <span className="note-icon" aria-hidden="true">
            ◷
          </span>
          <span>
            No seu espaço, no seu tempo.
            <br /> <b>Atendimento on-line · Horários à noite</b>
          </span>
        </div>
      </div>
      <div className="hero-visual relative w-full">
        <div className="portrait-wrap relative z-[1] overflow-hidden">
          <img
            src={portrait}
            alt="Psicóloga Analúcia Guedes sorrindo"
            width="960"
            height="960"
            fetchPriority="high"
          />
        </div>
        <svg className="orbit" viewBox="0 0 600 660" fill="none" aria-hidden="true">
          <ellipse
            cx="305"
            cy="330"
            rx="270"
            ry="310"
            transform="rotate(18 305 330)"
            stroke="currentColor"
          />
        </svg>
        <div className="portrait-label">
          <span className="label-mark">&#10035;&#65038;</span>
          <div>
            Presença que acolhe.
            <br /> <em>Escuta que aproxima.</em>
          </div>
        </div>
        <p className="portrait-caption">
          ANALÚCIA GUEDES CORDEIRO <span>Psicóloga clínica</span>
        </p>
      </div>
      <a className="scroll-hint" href="#terapia">
        CONHEÇA ESSE CAMINHO <span>↓</span>
      </a>
    </section>
  );
}

function Therapy() {
  return (
    <section
      className="section pt-[104px] pb-[105px] max-[720px]:pt-[65px] max-[720px]:pb-[60px]"
      id="terapia"
    >
      <div className="section-head mx-auto max-w-[720px] text-center">
        <p className="eyebrow">UM ENCONTRO COM VOCÊ</p>
        <h2>
          Você não precisa ter todas
          <br /> as respostas para <em>começar.</em>
        </h2>
        <p>
          Às vezes, o primeiro passo é encontrar um espaço para falar sobre o que sente. A
          psicoterapia é um convite a conhecer seus modos de ser, sentir e se relacionar.
        </p>
      </div>
      <div className="themes mt-[53px] grid grid-cols-3 gap-9 max-[720px]:mt-[35px] max-[720px]:grid-cols-1 max-[720px]:gap-[22px]">
        <article>
          <span className="theme-icon" aria-hidden="true">
            <svg
              width="34"
              height="34"
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            >
              <circle cx="16" cy="16" r="6" />
              <path d="M16 2v4m0 20v4M2 16h4m20 0h4M6.1 6.1 9 9m14 14 2.9 2.9M6.1 25.9 9 23M23 9l2.9-2.9" />
            </svg>
          </span>
          <h3>Olhar para si</h3>
          <p>
            Reconhecer suas emoções, necessidades e limites. Abrir espaço para compreender o que faz
            sentido para você.
          </p>
        </article>
        <article>
          <span className="theme-icon">⌘</span>
          <h3>Entender suas relações</h3>
          <p>
            Perceber como você se relaciona com as pessoas e com o mundo, acolhendo os encontros e
            os desafios desse caminho.
          </p>
        </article>
        <article>
          <span className="theme-icon">&#10035;&#65038;</span>
          <h3>Construir novos caminhos</h3>
          <p>
            Explorar suas escolhas com mais consciência, respeitando sua história, sua singularidade
            e o seu próprio ritmo.
          </p>
        </article>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      className="about section grid grid-cols-[0.9fr_1fr] items-center gap-[9vw] bg-sand py-[75px] max-[1050px]:gap-[45px] max-[720px]:grid-cols-1 max-[720px]:gap-[38px] max-[720px]:pt-[45px] max-[720px]:pb-[50px]"
      id="sobre"
    >
      <div className="about-image">
        <img
          src={aboutPortrait}
          alt="Analúcia Guedes Cordeiro"
          width="960"
          height="960"
          loading="lazy"
        />
        <span className="image-caption">Cada história merece ser ouvida.</span>
      </div>
      <div className="about-copy">
        <p className="eyebrow">PRAZER, ANALÚCIA</p>
        <h2>
          Antes de qualquer técnica,
          <br /> um encontro <em>humano.</em>
        </h2>
        <p>
          Sou Analúcia Guedes Cordeiro, psicóloga clínica de abordagem Humanista, com formação em
          Gestalt-terapia pelo Instituto Mutuar. Moro em Recife e atendo adultos na modalidade
          on-line.
        </p>
        <p>
          O autoconhecimento faz parte da minha própria trajetória. No consultório, procuro oferecer
          um espaço seguro, acolhedor e livre de julgamentos, em que você possa se aproximar de quem
          é.
        </p>
        <p>
          Acredito no cuidado construído em conjunto: uma relação de presença e escuta, que
          considera sua história e respeita o seu tempo.
        </p>
        <div className="signature">Analúcia Guedes</div>
        <WhatsAppLink className="text-link">
          Será um prazer conhecer sua história <span>↗</span>
        </WhatsAppLink>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section
      className="process section grid grid-cols-2 gap-[10vw] py-[105px] max-[1050px]:gap-[50px] max-[720px]:grid-cols-1 max-[720px]:gap-[35px] max-[720px]:py-[60px]"
      id="como-funciona"
    >
      <div className="process-intro">
        <p className="eyebrow">MAIS PERTO DO QUE VOCÊ IMAGINA</p>
        <h2>
          Um cuidado que cabe
          <br /> na <em>sua rotina.</em>
        </h2>
        <p>
          O encontro acontece on-line, em um ambiente reservado escolhido por você. A distância dá
          lugar à presença.
        </p>
        <div className="schedule">
          <span aria-hidden="true">◷</span>
          <div>
            Segunda a quinta-feira<strong>Das 19h às 22h</strong>
            <small>Agendamento conforme disponibilidade.</small>
          </div>
        </div>
      </div>
      <div className="steps">
        <article>
          <span className="step-spacer" aria-hidden="true"></span>
          <div>
            <h3>Vamos conversar</h3>
            <p>
              Envie uma mensagem pelo WhatsApp. Podemos conversar sobre o atendimento e esclarecer
              suas primeiras dúvidas.
            </p>
          </div>
        </article>
        <article>
          <span className="step-spacer" aria-hidden="true"></span>
          <div>
            <h3>Encontre seu horário</h3>
            <p>Combinamos um horário disponível e as orientações para o nosso encontro on-line.</p>
          </div>
        </article>
        <article>
          <span className="step-spacer" aria-hidden="true"></span>
          <div>
            <h3>Reserve um tempo para você</h3>
            <p>
              Escolha um lugar tranquilo e com privacidade, com conexão à internet. O espaço de
              escuta começa no nosso encontro.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section
      className="faq section grid grid-cols-[1fr_1.2fr] gap-[7vw] pt-[105px] pb-[110px] max-[720px]:grid-cols-1 max-[720px]:gap-[30px] max-[720px]:pt-[60px] max-[720px]:pb-[65px]"
      id="duvidas"
    >
      <div>
        <p className="eyebrow">PARA CHEGAR COM MAIS TRANQUILIDADE</p>
        <h2>
          Talvez você esteja
          <br /> se <em>perguntando…</em>
        </h2>
        <p>
          Começar algo novo pode trazer dúvidas.
          <br /> Podemos conversar sobre elas.
        </p>
        <WhatsAppLink className="text-link">
          Tenho outra dúvida <span>↗</span>
        </WhatsAppLink>
      </div>
      <div className="faq-list">
        <details open>
          <summary>
            Preciso saber o que falar na primeira sessão?<span>+</span>
          </summary>
          <p>
            Você pode começar pelo que estiver presente para você naquele momento. Não é necessário
            preparar um roteiro ou ter tudo organizado para conversar.
          </p>
        </details>
        <details>
          <summary>
            Como acontece o atendimento on-line?<span>+</span>
          </summary>
          <p>
            O encontro acontece por videochamada, em horário combinado. Os detalhes de acesso são
            alinhados no agendamento. Procure um ambiente reservado e uma conexão estável.
          </p>
        </details>
        <details>
          <summary>
            Para quem é o atendimento?<span>+</span>
          </summary>
          <p>
            O atendimento é individual, on-line e voltado a adultos que desejam um espaço de escuta,
            autoconhecimento e cuidado.
          </p>
        </details>
        <details>
          <summary>
            Qual é a abordagem utilizada?<span>+</span>
          </summary>
          <p>
            Meu trabalho tem uma perspectiva Humanista, com formação em Gestalt-terapia. A escuta
            considera sua experiência, suas relações e o que você vive no presente, respeitando sua
            singularidade.
          </p>
        </details>
        <details>
          <summary>
            Como saber os valores e a disponibilidade?<span>+</span>
          </summary>
          <p>
            Entre em contato pelo WhatsApp para conhecer os valores, as condições do atendimento e
            os horários disponíveis, de segunda a quinta, das 19h às 22h.
          </p>
        </details>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      className="contact section relative isolate overflow-hidden bg-pine text-center"
      id="contato"
    >
      <div className="contact-flower" aria-hidden="true">
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        >
          <path d="M50 4v92M4 50h92M17.5 17.5l65 65M17.5 82.5l65-65" />
        </svg>
      </div>
      <p className="eyebrow">O PRIMEIRO PASSO PODE SER UMA CONVERSA</p>
      <h2>
        Vamos abrir espaço
        <br /> para <em>você?</em>
      </h2>
      <p>
        Se chegou o momento de olhar para si com mais cuidado,
        <br /> estou aqui para caminhar ao seu lado.
      </p>
      <WhatsAppLink className="button light">
        Conversar com Analúcia <span>↗</span>
      </WhatsAppLink>
      <span className="contact-note">
        Atendimento on-line para adultos · Segunda a quinta, das 19h às 22h
      </span>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <div className="values-strip flex items-center justify-center gap-[6vw] p-6 max-[720px]:flex-wrap max-[720px]:gap-[13px] max-[720px]:px-[18px] max-[720px]:py-5">
          <span>Escuta sem julgamentos</span>
          <i>&#10035;&#65038;</i>
          <span>Respeito à sua singularidade</span>
          <i>&#10035;&#65038;</i>
          <span>Cuidado com a sua história</span>
        </div>
        <Therapy />
        <About />
        <Process />
        <section className="quote-section text-center">
          <span aria-hidden="true">“</span>
          <blockquote>
            Há caminhos que começam
            <br /> quando a gente se permite <em>parar e se ouvir.</em>
          </blockquote>
          <p>UM CONVITE AO AUTOCONHECIMENTO</p>
        </section>
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <footer className="section">
        <div className="footer-top flex items-center justify-between">
          <Brand />
          <div>
            <a href="mailto:analuciacordeiro@hotmail.com">analuciacordeiro@hotmail.com</a>
            <a href="tel:+5581988429803">(81) 98842-9803</a>
          </div>
          <a href="#inicio" className="back-top">
            Voltar ao início ↑
          </a>
        </div>
        <div className="footer-bottom flex justify-between">
          <p>
            © {new Date().getFullYear()} Analúcia Guedes Cordeiro. Todos os direitos reservados.
          </p>
          <p>Recife, PE · Atendimento on-line</p>
        </div>
      </footer>
      <WhatsAppLink className="floating-contact" aria-label="Conversar com Analúcia pelo WhatsApp">
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.2A8 8 0 1 1 20 11.5Z" />
          <path d="M8.5 7.5c0 4 3 7 7 7l1-2-2-1-1 1c-1.5-.6-2.4-1.5-3-3l1-1-1-2Z" />
        </svg>
      </WhatsAppLink>
    </>
  );
}
