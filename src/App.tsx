import { useState, useEffect } from "react";
import {
  ChevronRight,
  Menu,
  X,
  MessageCircle,
  MapPin,
  Clock,
  ShieldCheck,
  Baby,
  Heart,
  Search,
  Plus,
  Minus,
  Quote,
  Stethoscope,
  Sparkles,
} from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import fotoDraMonica from "./assets/dra-monica.jpeg";
import fotoTecnologia from "./assets/tecnologia.jpeg";

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const colors = {
    primary: "#B86F7A",
    secondary: "#F3D9DE",
    accent: "#2D2926",
    softBg: "#FFF3F5",
    strongBg: "#F8E4E8",
  };

  const whatsappLink =
    "https://wa.me/5584998543030?text=Ol%C3%A1%2C%20Dra.%20M%C3%B4nica!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20%F0%9F%98%8A";

  const mapsLink =
    "https://www.google.com/maps/search/?api=1&query=Av.+Teot%C3%B4nio+Freire,+878+-+JK,+Currais+Novos+-+RN,+59380-000,+Brasil";

  const services = [
    {
      title: "Pré-natal",
      desc: "Acompanhamento próximo desde o início da gestação, com orientação em cada fase e atenção às necessidades de cada paciente.",
      icon: <Baby className="w-8 h-8" />,
    },
    {
      title: "Ginecologia",
      desc: "Atendimento voltado à prevenção, diagnóstico e tratamento, sempre com explicação clara e abordagem individual.",
      icon: <Heart className="w-8 h-8" />,
    },
    {
      title: "Ultrassonografia",
      desc: "Exames realizados com tecnologia de alta resolução, que permitem maior precisão na avaliação e acompanhamento.",
      icon: <Search className="w-8 h-8" />,
    },
    {
      title: "Planejamento familiar",
      desc: "Orientação para quem deseja engravidar ou entender melhor seu corpo, com base em informação segura e acompanhamento adequado.",
      icon: <ShieldCheck className="w-8 h-8" />,
    },
    {
      title: "Cirurgias ginecológicas",
      desc: "Procedimentos indicados com avaliação cuidadosa, segurança e acompanhamento atento em cada etapa do tratamento.",
      icon: <Stethoscope className="w-8 h-8" />,
    },
    {
      title: "Histeroscopia",
      desc: "Exame importante para investigação e avaliação da cavidade uterina, auxiliando no diagnóstico com mais precisão.",
      icon: <Sparkles className="w-8 h-8" />,
    },
  ];

  const faqs = [
    {
      q: "Como funcionará o agendamento?",
      a: "O agendamento pode ser feito de forma prática pelo WhatsApp, onde você recebe orientações iniciais e informações sobre disponibilidade.",
    },
    {
      q: "Onde acontecem os atendimentos?",
      a: "Os atendimentos acontecem na Clínica CEMED, na Av. Teotônio Freire, 878 - JK, Currais Novos - RN.",
    },
  ];

  return (
    <div className="min-h-screen font-sans text-gray-800 bg-[#FFF7F8]">
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-md"
              style={{ backgroundColor: colors.primary }}
            >
              MN
            </div>
            <div className="flex flex-col">
              <span
                className="font-serif font-bold text-lg tracking-tight leading-none"
                style={{ color: colors.accent }}
              >
                Dra. Mônica Nóbrega
              </span>
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">
                Ginecologia & Obstetrícia
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium">
            <a
              href="#inicio"
              className="hover:text-[#B86F7A] transition-colors"
            >
              Início
            </a>
            <a
              href="#manifesto"
              className="hover:text-[#B86F7A] transition-colors"
            >
              Meu Propósito
            </a>
            <a
              href="#servicos"
              className="hover:text-[#B86F7A] transition-colors"
            >
              Como te cuido
            </a>
            <a
              href="#tecnologia"
              className="hover:text-[#B86F7A] transition-colors"
            >
              Minha Tecnologia
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 rounded-full text-white font-semibold transition-all hover:opacity-90 flex items-center gap-2 shadow-md"
              style={{ backgroundColor: colors.primary }}
            >
              Falar comigo <MessageCircle size={18} />
            </a>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Abrir menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col gap-4 border-t animate-in slide-in-from-top">
            <a
              href="#inicio"
              className="py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Início
            </a>
            <a
              href="#manifesto"
              className="py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Meu Propósito
            </a>
            <a
              href="#servicos"
              className="py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Como te cuido
            </a>
            <a
              href="#tecnologia"
              className="py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Minha Tecnologia
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 rounded-xl text-white font-bold text-center mt-2"
              style={{ backgroundColor: colors.primary }}
            >
              Agendar consulta
            </a>
          </div>
        )}
      </nav>

      <section
        id="inicio"
        className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden"
      >
        <div className="container mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
          <div className="z-10 text-center md:text-left">
            <h1
              className="font-serif text-4xl md:text-6xl font-bold leading-[1.1] mb-6"
              style={{ color: colors.accent }}
            >
              Você merece um cuidado que enxergue você por inteira
            </h1>

            <p className="text-lg md:text-xl text-gray-700 mb-4 max-w-lg leading-relaxed">
              Aqui, o atendimento começa pela escuta. Cada consulta é pensada
              para entender sua história, investigar com atenção e cuidar de
              você com segurança e clareza.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 md:px-12 md:py-6 rounded-full text-white font-bold text-lg md:text-2xl flex items-center justify-center gap-2 shadow-lg hover:scale-105 transition-all"
                style={{ backgroundColor: colors.primary }}
              >
                Agendar minha consulta <ChevronRight size={20} />
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center md:justify-start gap-4 text-sm font-medium text-gray-600 uppercase tracking-widest">
              <span>CRM 5905 | RQE 1748</span>
            </div>
          </div>

          <div className="relative">
            <div
              className="relative rounded-[60px] overflow-hidden border-[12px] border-white shadow-2xl aspect-[4/5]"
              style={{ boxShadow: "0 25px 60px rgba(184, 111, 122, 0.18)" }}
            >
              <img
                src={fotoDraMonica}
                alt="Dra. Mônica Nóbrega"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="absolute -bottom-8 -right-4 bg-white p-6 rounded-3xl shadow-2xl border border-[#F3D9DE] hidden lg:block max-w-[240px]">
              <p className="font-serif text-lg leading-tight text-[#2D2926] italic mb-2">
                Cuidar da mulher exige atenção, respeito e presença em cada
                detalhe.
              </p>
              <p className="text-xs font-bold text-[#B86F7A]">
                Dra. Mônica Nóbrega
              </p>
            </div>

            <div className="mt-6 bg-white p-5 rounded-2xl shadow-md border border-[#F3D9DE] lg:hidden">
              <p className="font-serif text-base italic text-[#2D2926] mb-2">
                Cuidar da mulher exige atenção, respeito e presença em cada
                detalhe.
              </p>
              <p className="text-xs font-bold text-[#B86F7A]">
                Dra. Mônica Nóbrega
              </p>
            </div>
          </div>
        </div>

        <div
          className="absolute top-0 right-0 -z-10 w-1/2 h-full rounded-bl-[300px] opacity-60"
          style={{ backgroundColor: colors.strongBg }}
        ></div>
      </section>

      <section
        id="manifesto"
        className="py-24 relative overflow-hidden"
        style={{ backgroundColor: colors.softBg }}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <Quote
              className="mx-auto mb-8 opacity-30 text-[#B86F7A]"
              size={60}
            />
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-[#2D2926]">
              Meu Propósito
            </h2>

            <p className="text-xl text-gray-700 leading-relaxed mb-6 italic">
              Muitas mulheres convivem com sintomas por tempo demais, achando
              que fazem parte da rotina.
            </p>

            <p className="text-base text-gray-600 leading-relaxed mb-10">
              Dor, desconforto e alterações no ciclo não devem ser ignorados. O
              cuidado começa quando você é ouvida com atenção e quando cada
              detalhe da sua história é levado em consideração. No consultório,
              a prioridade é entender, investigar com responsabilidade e
              orientar com clareza.
            </p>

            <div className="h-px w-24 bg-[#B86F7A] mx-auto mb-10"></div>
            <p className="font-bold text-[#2D2926] uppercase tracking-widest text-sm">
              Escuta • Direção • Cuidado Integral
            </p>
          </div>
        </div>
      </section>

      <section
        id="servicos"
        className="py-20"
        style={{ backgroundColor: colors.strongBg }}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-xl mb-16">
            <h2
              className="font-serif text-3xl md:text-5xl font-bold mb-4"
              style={{ color: colors.accent }}
            >
              Como eu <span className="text-[#B86F7A]">te cuido</span>
            </h2>
            <p className="text-gray-700 text-lg">
              Atendimento pensado para diferentes momentos da saúde da mulher,
              com orientação clara, acompanhamento próximo e cuidado
              individualizado.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div
                key={i}
                className="p-10 rounded-[40px] border border-white bg-white/80 backdrop-blur-sm hover:bg-white hover:shadow-2xl transition-all group"
              >
                <div
                  className="w-16 h-16 rounded-3xl mb-8 flex items-center justify-center transition-all group-hover:scale-110 shadow-sm"
                  style={{
                    backgroundColor: colors.secondary,
                    color: colors.primary,
                  }}
                >
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-[#2D2926]">
                  {s.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="tecnologia"
        className="py-24 text-white relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #2D2926 0%, #4A3B40 100%)",
        }}
      >
        <div className="container mx-auto px-6 grid md:grid-cols-2 items-center gap-16">
          <div className="relative">
            <div className="aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl border-[1px] border-[#6E5960] relative">
              <img
                src={fotoTecnologia}
                alt="Tecnologia clínica"
                className="w-full h-full object-cover object-[20%_center]"
              />
            </div>

            <div className="absolute -bottom-6 -right-6 bg-[#B86F7A] p-8 rounded-3xl shadow-2xl">
              <p className="text-3xl font-serif font-bold">Tecnologia</p>
              <p className="text-xs font-bold opacity-80 uppercase tracking-widest">
                Mais clareza e segurança em cada exame
              </p>
            </div>
          </div>

          <div>
            <span className="text-[#F3D9DE] font-bold uppercase tracking-widest text-sm mb-4 block">
              Estrutura e recursos
            </span>

            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Tecnologia aliada ao cuidado
            </h2>

            <p className="text-gray-200 text-lg mb-4 leading-relaxed">
              O uso de recursos modernos contribui para diagnósticos mais
              precisos e um acompanhamento mais seguro.
            </p>

            <p className="text-gray-300 text-base mb-8 leading-relaxed">
              A ultrassonografia 5D permite visualizar detalhes com maior
              qualidade, ajudando tanto na avaliação clínica quanto na
              experiência da paciente durante a gestação.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-[#F3D9DE] font-bold mb-1">Precisão</h4>
                <p className="text-sm text-gray-300">
                  Mais clareza na avaliação e no acompanhamento.
                </p>
              </div>
              <div>
                <h4 className="text-[#F3D9DE] font-bold mb-1">Experiência</h4>
                <p className="text-sm text-gray-300">
                  Mais conexão e segurança durante cada exame.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div
            className="max-w-3xl mx-auto p-12 md:p-20 rounded-[60px] border shadow-sm"
            style={{
              backgroundColor: "#FFF4F6",
              borderColor: "#F3D9DE",
            }}
          >
            <h2 className="font-serif text-4xl font-bold mb-6 text-[#2D2926]">
              Vamos conversar sobre a sua saúde?
            </h2>

            <p className="text-lg text-gray-700 mb-4">
              Se você tem dúvidas, sintomas ou quer iniciar um acompanhamento, o
              primeiro passo é buscar orientação.
            </p>

            <p className="text-base text-gray-600 mb-10">
              Agende sua consulta e tenha um atendimento feito com atenção,
              clareza e responsabilidade.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 rounded-full text-white font-bold text-lg flex items-center justify-center gap-2 shadow-xl hover:translate-y-[-4px] transition-all"
                style={{ backgroundColor: colors.primary }}
              >
                Falar comigo <MessageCircle size={22} />
              </a>

              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 rounded-full border-2 border-[#B86F7A] text-[#B86F7A] font-bold text-lg hover:bg-[#B86F7A] hover:text-white transition-all"
              >
                Ver localização
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFF7F8]">
        <div className="container mx-auto px-6 text-center mb-10">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#2D2926] mb-3">
            Onde estamos
          </h2>
          <p className="text-gray-600">
            Atendimento na Clínica CEMED, em Currais Novos
          </p>
        </div>

        <div className="container mx-auto px-6">
          <div className="rounded-[40px] overflow-hidden shadow-xl border border-[#F3D9DE]">
            <iframe
              src="https://www.google.com/maps?q=Av.+Teot%C3%B4nio+Freire,+878,+Currais+Novos+-+RN&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa da Clínica CEMED"
            ></iframe>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-serif text-2xl text-center font-bold mb-12 text-[#2D2926]">
            Perguntas Frequentes
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-[#F3D9DE]">
                <button
                  className="w-full py-6 text-left flex justify-between items-center bg-white"
                  onClick={() => toggleFaq(i)}
                >
                  <span className="font-bold text-[#2D2926]">{faq.q}</span>
                  {openFaq === i ? (
                    <Minus size={20} className="text-[#B86F7A]" />
                  ) : (
                    <Plus size={20} className="text-[#B86F7A]" />
                  )}
                </button>

                {openFaq === i && (
                  <div className="pb-6 text-gray-600 animate-in fade-in duration-300">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-white border-t border-[#F3D9DE] pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-20">
            <div className="text-center md:text-left">
              <div className="font-serif font-bold text-2xl mb-2 text-[#2D2926]">
                Dra. Mônica Nóbrega
              </div>
              <p className="text-[#B86F7A] font-bold text-sm tracking-widest uppercase">
                Cuidado que enxerga você
              </p>
            </div>

            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/dramonicanobrega/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-2xl bg-[rgba(243,217,222,0.6)] flex items-center justify-center text-[#B86F7A] hover:bg-[#B86F7A] hover:text-white transition-all"
                aria-label="Instagram"
              >
                <FaInstagram size={28} />
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-2xl bg-[rgba(243,217,222,0.6)] flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={28} />
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-12 border-b border-[#F3D9DE] pb-16">
            <div>
              <h4 className="font-bold mb-4 text-[#2D2926] uppercase text-xs tracking-widest">
                Onde estou
              </h4>
              <div className="text-gray-500 text-sm leading-relaxed flex items-start gap-2">
                <MapPin size={16} className="text-[#B86F7A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#2D2926]">Clínica CEMED</p>
                  <p>Av. Teotônio Freire, 878 - JK, Currais Novos - RN</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-[#2D2926] uppercase text-xs tracking-widest">
                Contato
              </h4>
              <p className="text-gray-500 text-sm flex items-center gap-2 mb-2">
                <FaWhatsapp size={16} className="text-[#25D366]" />
                (84) 99854-3030
              </p>
              <p className="text-gray-500 text-sm flex items-center gap-2">
                <Clock size={16} className="text-[#B86F7A]" />
                Horário sob agendamento
              </p>
            </div>

            <div className="text-gray-400 text-xs">
              <p className="mb-2">CRM 5905 | RQE 1748</p>
              <p>Todos os direitos reservados à Dra. Mônica Nóbrega.</p>
            </div>
          </div>

          <div className="mt-10 text-center text-[10px] text-gray-300 uppercase tracking-[0.2em]">
            Site projetado para Dra. Mônica Nóbrega • Ginecologia & Obstetrícia
          </div>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-[100] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform active:scale-95"
          aria-label="WhatsApp"
        >
          <FaWhatsapp size={28} />
        </a>
      </footer>
    </div>
  );
};

export default App;
