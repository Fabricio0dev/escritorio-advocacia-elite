import type { ReactNode } from 'react'
import { MotionConfig } from 'framer-motion'
import { ArrowLeft, Info } from 'lucide-react'
import { SmoothScroll } from '../components/effects/SmoothScroll.tsx'
import { ScrollProgress } from '../components/effects/ScrollProgress.tsx'
import { Footer } from '../components/Footer.tsx'
import { Wordmark } from '../components/ui/Monogram.tsx'
import { ButtonLink } from '../components/ui/Button.tsx'
import { LineReveal, Reveal } from '../components/ui/Reveal.tsx'
import { Pending } from '../components/ui/Pending.tsx'
import { SkipLink } from '../components/ui/SkipLink.tsx'
import { formatDate } from '../lib/format.ts'
import { firmData, isFilled } from '../config/firmData.ts'
import { sitePath } from '../config/navigation.ts'

const { legal, contact, registration } = firmData

const controller = isFilled(registration.legalName) ? registration.legalName : firmData.name

function Value({ value }: { value: string }) {
  return isFilled(value) ? <>{value}</> : <Pending tone="light" />
}

interface Section {
  id: string
  title: string
  content: ReactNode
}

const sections: Section[] = [
  {
    id: 'controlador',
    title: 'Quem é responsável pelos dados',
    content: (
      <>
        <p>
          Este site é mantido por <strong>{controller}</strong>, que atua como controlador dos dados pessoais eventualmente
          recebidos a partir dele, nos termos da Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais — LGPD).
        </p>
        <ul>
          <li>
            CNPJ: <Value value={registration.cnpj} />
          </li>
          <li>
            Registro da sociedade na OAB: <Value value={registration.oabSociety} />
          </li>
          <li>
            E-mail para assuntos de privacidade: <Value value={legal.dpoEmail || contact.email} />
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'navegacao',
    title: 'O que acontece quando você navega no site',
    content: (
      <>
        <p>
          O site não utiliza cookies de rastreamento, ferramentas de análise de audiência, pixels de publicidade ou
          serviços de terceiros para monitorar a navegação. As fontes tipográficas e demais recursos são servidos a
          partir do próprio site, sem requisições a provedores externos durante o carregamento.
        </p>
        <p>
          O site é hospedado em {legal.hostingProvider}. Como ocorre com qualquer serviço de hospedagem, o provedor pode
          registrar dados técnicos de acesso — como endereço IP, data e horário da requisição e informações do navegador —
          para fins de segurança e funcionamento, conforme sua própria{' '}
          <a href={legal.hostingPrivacyUrl} target="_blank" rel="noopener noreferrer">
            declaração de privacidade
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          . O escritório não acessa nem utiliza esses registros para identificar visitantes.
        </p>
      </>
    ),
  },
  {
    id: 'concierge',
    title: 'Concierge Jurídico (triagem inicial)',
    content: (
      <>
        <p>
          A triagem solicita apenas o mínimo necessário para um primeiro contato: área de interesse, perfil do atendimento,
          categoria de urgência, nome, telefone, e-mail (opcional) e melhor horário para contato.
        </p>
        <ul>
          <li>Os dados digitados permanecem apenas na memória do seu navegador enquanto a triagem está aberta.</li>
          <li>
            O site não grava essas informações em banco de dados, cookies ou armazenamento local (localStorage) e não as
            envia a nenhum servidor.
          </li>
          <li>
            Ao final, é gerada uma mensagem para você revisar. Quando o canal estiver configurado, o botão “Abrir WhatsApp”
            apenas abre o aplicativo com o texto preenchido — o envio só ocorre se você confirmar no próprio WhatsApp.
          </li>
          <li>
            A partir do envio, a mensagem passa a ser tratada também pelo WhatsApp, conforme as políticas do respectivo
            provedor, e pelo escritório, para responder ao seu contato.
          </li>
        </ul>
        <p>
          Não envie documentos, relatos detalhados, dados de terceiros ou informações sensíveis por esse canal. Essas
          informações devem ser compartilhadas somente após orientação da equipe, por meios adequados ao sigilo
          profissional.
        </p>
      </>
    ),
  },
  {
    id: 'finalidades',
    title: 'Finalidades e bases legais',
    content: (
      <>
        <p>Os dados recebidos por meio de mensagens enviadas pelo visitante são utilizados para:</p>
        <ul>
          <li>responder ao contato e compreender, de forma preliminar, a natureza da demanda;</li>
          <li>agendar uma eventual consulta, a pedido do titular;</li>
          <li>cumprir obrigações legais e regulatórias aplicáveis à advocacia.</li>
        </ul>
        <p>
          Esses tratamentos se apoiam, conforme o caso, na execução de procedimentos preliminares relacionados a contrato a
          pedido do titular (art. 7º, V, da LGPD), no cumprimento de obrigação legal ou regulatória (art. 7º, II) e no
          legítimo interesse do escritório em responder às solicitações recebidas (art. 7º, IX), sempre observados os
          direitos e as expectativas dos titulares.
        </p>
      </>
    ),
  },
  {
    id: 'compartilhamento',
    title: 'Compartilhamento e retenção',
    content: (
      <>
        <p>
          Os dados recebidos não são vendidos nem compartilhados para fins comerciais. Poderão ser compartilhados apenas
          quando necessário ao cumprimento de obrigação legal, de ordem de autoridade competente ou ao exercício regular de
          direitos.
        </p>
        <p>
          As mensagens recebidas são mantidas pelo período necessário para responder ao contato e, havendo contratação,
          pelo prazo exigido pelas obrigações legais e profissionais aplicáveis, observado o sigilo profissional.
        </p>
      </>
    ),
  },
  {
    id: 'direitos',
    title: 'Seus direitos como titular',
    content: (
      <>
        <p>Nos termos do art. 18 da LGPD, você pode solicitar, a qualquer momento:</p>
        <ul>
          <li>confirmação da existência de tratamento e acesso aos dados;</li>
          <li>correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;</li>
          <li>portabilidade, nos termos da regulamentação aplicável;</li>
          <li>informação sobre compartilhamentos realizados;</li>
          <li>eliminação dos dados tratados com base no consentimento, quando for o caso, e revogação do consentimento.</li>
        </ul>
        <p>
          Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD). As solicitações podem ser
          encaminhadas pelo e-mail indicado na seção “Encarregado”.
        </p>
      </>
    ),
  },
  {
    id: 'encarregado',
    title: 'Encarregado pelo tratamento de dados',
    content: (
      <ul>
        <li>
          Nome: <Value value={legal.dpoName} />
        </li>
        <li>
          E-mail: <Value value={legal.dpoEmail} />
        </li>
      </ul>
    ),
  },
  {
    id: 'seguranca',
    title: 'Segurança',
    content: (
      <p>
        O site é servido exclusivamente por conexão segura (HTTPS) e foi projetado para coletar o mínimo de informações
        possível. Nenhum sistema é totalmente imune a riscos; por isso, recomendamos que informações confidenciais não sejam
        transmitidas por canais de primeiro contato.
      </p>
    ),
  },
  {
    id: 'alteracoes',
    title: 'Alterações desta política',
    content: (
      <p>
        Esta política pode ser atualizada para refletir mudanças no funcionamento do site ou na legislação. A data da última
        atualização está indicada no início desta página.
      </p>
    ),
  },
]

export function PrivacyPolicy() {
  return (
    <MotionConfig reducedMotion="user">
      <SkipLink />
      <SmoothScroll />
      <ScrollProgress />

      <header className="relative z-10 border-b border-line bg-obsidian">
        <div className="container-luxe flex items-center justify-between gap-6 py-5">
          <a href={sitePath()} aria-label={`${firmData.name} — página inicial`}>
            <Wordmark />
          </a>
          <ButtonLink href={sitePath()} variant="outline" size="sm" className="max-sm:hidden">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar ao site
          </ButtonLink>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1} className="tone-light bg-paper text-graphite outline-none">
        <div className="relative overflow-clip border-b border-graphite/10">
          <div className="pointer-events-none absolute inset-0 bg-architect-grid-light opacity-70 mask-fade-b" aria-hidden="true" />
          <div className="container-luxe relative py-20 sm:py-28">
            <p className="eyebrow text-gold-ink">Documento institucional</p>
            <LineReveal
              as="h1"
              trigger
              lines={['Política de', <em key="p">Privacidade</em>]}
              className="mt-6 font-display text-[clamp(3rem,8vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.02em] text-graphite"
            />
            <Reveal trigger delay={0.3}>
              <p className="mt-8 font-mono text-[0.75rem] uppercase tracking-[0.12em] text-stone">
                Última atualização: {formatDate(legal.privacyUpdatedAt)}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="container-luxe grid gap-14 py-16 sm:py-24 lg:grid-cols-12 lg:gap-10">
          <nav aria-label="Seções da política" className="lg:col-span-3">
            <div className="lg:sticky lg:top-10">
              <p className="eyebrow text-stone">Nesta página</p>
              <ol className="mt-5 flex flex-col gap-2.5 border-l border-graphite/12 pl-5">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="text-[0.86rem] text-stone transition-colors hover:text-gold-ink">
                      <span className="mr-2 font-mono text-[0.66rem] text-gold-ink">{String(index + 1).padStart(2, '0')}</span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="lg:col-span-8 lg:col-start-5">
            {firmData.isDemo ? (
              <p className="mb-12 flex gap-3 rounded-2xl border border-dashed border-graphite/25 bg-paper-3 p-5 text-[0.88rem] leading-relaxed text-stone">
                <Info className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
                Este documento descreve o funcionamento técnico atual do site. Os campos marcados como “a configurar” devem
                ser preenchidos, e o texto deve ser revisado pelo escritório antes da publicação definitiva.
              </p>
            ) : null}

            <div className="flex flex-col gap-14">
              {sections.map((section, index) => (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="border-t border-graphite/12 pt-8">
                  <h2 id={`${section.id}-title`} className="flex items-baseline gap-4 font-display text-[1.9rem] font-semibold leading-tight text-graphite sm:text-[2.2rem]">
                    <span className="font-mono text-[0.72rem] font-normal text-gold-ink">{String(index + 1).padStart(2, '0')}</span>
                    {section.title}
                  </h2>
                  <div className="prose-legal mt-5">{section.content}</div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </MotionConfig>
  )
}
