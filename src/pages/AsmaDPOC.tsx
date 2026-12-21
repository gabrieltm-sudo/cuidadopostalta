import PageLayout from '../components/PageLayout'
import PageBanner from '../components/PageBanner'
import Section from '../components/Section'
import Alert from '../components/Alert'
import Illustrations from '../components/Illustrations'
import References from '../components/References'

import usoBombinha from '../images/AsmaDPOC/usoBombinha.jpg'
import criseAsma from '../images/AsmaDPOC/criseAsma.jpg'
import sinaisPerigo from '../images/AsmaDPOC/sinaisPerigo.jpg'
import sintomasDPOC from '../images/AsmaDPOC/sintomasDPOC.jpg'

const listClass = 'list-disc space-y-2 pl-5 text-base leading-7 text-gray-700 marker:font-bold marker:text-[#003366]'

const tocItems = [
    { id: 'asma', label: 'Asma' },
    { id: 'asma-crise', label: 'Reconhecer uma crise' },
    { id: 'asma-tratamento', label: 'Tratamento' },
    { id: 'asma-bombinha', label: 'Como usar a bombinha' },
    { id: 'dpoc', label: 'DPOC' },
    { id: 'dpoc-cuidados', label: 'Cuidados no dia a dia' },
]

const references = [
    { title: 'BRASIL. Ministério da Saúde. Secretaria de Atenção Especializada à Saúde; Secretaria de Ciência, Tecnologia e Inovação em Saúde. Portaria Conjunta SAES/SCTIE nº 43, de 24 de março de 2026. Aprova o Protocolo Clínico e Diretrizes Terapêuticas de Asma. Brasília, DF: Ministério da Saúde, 2026.', url: '' },
    { title: 'GLOBAL INITIATIVE FOR ASTHMA. Global strategy for asthma management and prevention: 2026 update. [S. l.]: GINA, 2026.', url: '' },
    { title: 'GLOBAL INITIATIVE FOR CHRONIC OBSTRUCTIVE LUNG DISEASE. Guia de bolso para diagnóstico, tratamento e prevenção da DPOC: edição de 2025. [S. l.]: GOLD, 2025.', url: '' },
]

const AsmaDPOC = () => (
    <PageLayout title="Asma e DPOC" tocItems={tocItems}>
        <PageBanner id="asma">ASMA</PageBanner>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Section title="O que é a asma?" wide>
                <p className="text-base leading-7 text-gray-700">
                    A asma é uma doença inflamatória crônica dos pulmões que dificulta a passagem do ar e causa crises de
                    falta de ar, tosse e chiado no peito. Pode ser genética ou estar ligada à exposição ambiental, como
                    poeira, mofo, umidade, ou a emoções.
                </p>
                <Illustrations items={[{ src: usoBombinha, alt: 'Ilustração de uma mulher usando uma bombinha de asma.', caption: 'A bombinha ajuda a aliviar os sintomas da asma.' }]} />
            </Section>

            <Section title="Como reconhecer uma crise de asma" id="asma-crise">
                <ul className={listClass}>
                    <li>Aumento da falta de ar;</li>
                    <li>Tosse e chiado mais frequentes e intensos;</li>
                    <li>Aperto no peito;</li>
                    <li>Suor;</li>
                    <li>Dificuldade para realizar atividades simples;</li>
                    <li>Despertar durante a noite por causa da falta de ar;</li>
                    <li>Medicamento de alívio com efeito insuficiente ou de curta duração.</li>
                </ul>
                <Illustrations items={[{ src: criseAsma, alt: 'Ilustração de uma mulher com falta de ar durante uma crise de asma, segurando a bombinha.', caption: 'Falta de ar e aperto no peito são sinais de crise.' }]} />
            </Section>

            <Section title="Sinais de perigo">
                <Alert className="mb-4 text-sm">
                    Procure atendimento de emergência imediatamente se apresentar qualquer um destes sinais. Não espere os
                    sintomas desaparecerem sozinhos. Em uma emergência, ligue 192 (SAMU).
                </Alert>
                <ul className={listClass}>
                    <li>Falta de ar intensa ou piora rápida;</li>
                    <li>Dificuldade para falar frases completas;</li>
                    <li>Lábios ou pontas dos dedos azulados;</li>
                    <li>Confusão mental, sonolência excessiva ou desmaio;</li>
                    <li>Grande dificuldade para respirar, mesmo em repouso.</li>
                </ul>
                <Illustrations items={[{ src: sinaisPerigo, alt: 'Ilustração de uma pessoa com a mão no peito, expressando dor ou aperto.', caption: 'Dor ou aperto intenso no peito exigem atendimento.' }]} />
            </Section>

            <Section title="Tratamento" id="asma-tratamento" wide>
                <p className="text-base leading-7 text-gray-700">
                    É necessário acompanhamento contínuo, com tratamento individualizado conforme a orientação médica. Os
                    medicamentos reduzem a inflamação dos pulmões e controlam as crises de falta de ar ou aliviam os sintomas
                    durante elas. Com o tratamento adequado, é possível levar uma vida ativa e realizar as atividades normais
                    sem que os sintomas interfiram no dia a dia.
                </p>
                <Alert className="mt-4 text-sm">
                    ATENÇÃO: depender somente da bombinha não é uma solução adequada. Consulte um especialista.
                </Alert>
                <p className="mt-4 text-base leading-7 text-gray-700">
                    A atividade física pode melhorar o condicionamento e a qualidade de vida, desde que siga as orientações
                    dos profissionais e respeite os limites do corpo.
                </p>
            </Section>

            <Section title="Como utilizar a bombinha" id="asma-bombinha" wide>
                <ol className="list-decimal space-y-2 pl-5 text-base leading-7 text-gray-700 marker:font-bold marker:text-[#003366]">
                    <li>Agite a bombinha;</li>
                    <li>Solte o ar lentamente, antes de colocar o aparelho na boca;</li>
                    <li>Coloque o bocal entre os lábios e feche bem a boca ao redor dele;</li>
                    <li>Comece a puxar o ar lentamente pela boca e, ao mesmo tempo, aperte a bombinha uma vez;</li>
                    <li>Retire o aparelho da boca e tente ficar cerca de 10 segundos sem respirar, se conseguir;</li>
                    <li>Solte o ar devagar.</li>
                </ol>
                <Alert variant="info" className="mt-5">
                    Se tiver dificuldade para coordenar o aperto com a inspiração, converse com um profissional sobre o uso de
                    um espaçador. Existem diferentes tipos de bombinha e o modo de usar pode variar: peça a um profissional de
                    saúde para demonstrar e conferir se você está usando corretamente.
                </Alert>
            </Section>
        </div>

        <PageBanner id="dpoc">DOENÇA PULMONAR OBSTRUTIVA CRÔNICA (DPOC)</PageBanner>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Section title="O que é a DPOC?" wide>
                <p className="text-base leading-7 text-gray-700">
                    A DPOC é uma doença que causa sintomas respiratórios persistentes, provocada pela exposição prolongada a
                    partículas e gases nocivos. A principal causa é o tabaco (cigarro) e ela atinge principalmente adultos.
                </p>
            </Section>

            <Section title="Principais sintomas">
                <ul className={listClass}>
                    <li>Falta de ar, principalmente durante atividades físicas;</li>
                    <li>Tosse frequente;</li>
                    <li>Catarro ou secreção;</li>
                    <li>Chiado no peito;</li>
                    <li>Cansaço e dificuldade para realizar atividades cotidianas.</li>
                </ul>
                <Illustrations items={[{ src: sintomasDPOC, alt: 'Ilustração de uma mulher tossindo, com a mão no peito.', caption: 'Tosse frequente e falta de ar são sintomas comuns da DPOC.' }]} />
            </Section>

            <Section title="O que pode causar ou piorar a doença?">
                <ul className={listClass}>
                    <li>Cigarro e cigarro eletrônico;</li>
                    <li>Fumaça de fogão a lenha e queimadas;</li>
                    <li>Poeira e poluição do ar;</li>
                    <li>Fumaças, gases e produtos químicos no ambiente de trabalho;</li>
                    <li>Infecções respiratórias.</li>
                </ul>
            </Section>

            <Section title="Como cuidar dos pulmões no dia a dia" id="dpoc-cuidados">
                <ul className={listClass}>
                    <li>Evitar fumar e permanecer em ambientes com fumaça;</li>
                    <li>Manter os ambientes ventilados;</li>
                    <li>Evitar exposição a poeira, fumaça e produtos irritantes sempre que possível;</li>
                    <li>Procurar ajuda para abandonar o cigarro;</li>
                    <li>Manter as vacinas recomendadas em dia.</li>
                </ul>
            </Section>

            <Section title="Como reconhecer uma piora da doença">
                <ul className={listClass}>
                    <li>Aumento da falta de ar;</li>
                    <li>Tosse mais intensa ou frequente;</li>
                    <li>Aumento da quantidade de catarro;</li>
                    <li>Mudança na aparência ou na cor do catarro;</li>
                    <li>Maior dificuldade para realizar atividades que antes eram possíveis.</li>
                </ul>
            </Section>

            <Section title="Importância do acompanhamento">
                <ul className={listClass}>
                    <li>Comparecer regularmente às consultas;</li>
                    <li>Informar à equipe de saúde sobre mudanças nos sintomas;</li>
                    <li>Levar os medicamentos utilizados às consultas;</li>
                    <li>Tirar dúvidas sobre o tratamento;</li>
                    <li>Participar de programas de reabilitação pulmonar.</li>
                </ul>
            </Section>
        </div>

        <References items={references} />
    </PageLayout>
)

export default AsmaDPOC
