import Illustrations from '../components/Illustrations'

import PageLayout from '../components/PageLayout'
import Section from '../components/Section'
import References from '../components/References'
import ImageFocus from '../components/ImageFocus'

import locaisLesoes from '../images/LessaoPorPressao/locaisAparecimentoLesaoPressao.png'
import comoEvitar from '../images/LessaoPorPressao/comoEvitarLesaoporPressao.png'
import lesoesAparecimento from '../images/LessaoPorPressao/sinaisAparecem.png'
import lesoesAparecimento2 from '../images/LessaoPorPressao/sinaisAparecem1.png'

const LesaoPorPressao = () => {
    const tocItems = [
        { id: 'o-que-e', label: 'O que é?' },
        { id: 'como-evitar', label: 'Como evitar?' },
        { id: 'sinais', label: 'Quais os sinais?' },
        { id: 'locais', label: 'Principais locais' },
        { id: 'o-que-fazer', label: 'O que fazer?' },
    ]

    const references = [
		"Imagem indicada no material da equipe: Hospital de Clínicas de Porto Alegre. https://www.hcpa.edu.br/en/area-do-paciente-apresentacao/area-do-paciente-sua-saude/educacao-em-saude?catid=2&id=98&m=0&task=download.send",
        "BRASPEN JOURNAL- Brazilian Society of Parenteral and Enteral Nutrition. Campanha Diga não a Lesão por Pressão. São Paulo: Braspen, 2020. ISSN 2525-7374. 35 (Supl 1) Disponível em: http://www.braspen.org/braspen-journal Acesso em: 20 set. 2024.",
        "EUROPEAN PRESSURE ULCER ADVISORY PANEL (EPUAP); NATIONAL PRESSURE INJURY ADVISORY PANEL (NPIAP); PAN PACIFIC PRESSURE INJURY ALLIANCE (PPPIA). The International Pressure Ulcer/Injury Clinical Practice Guideline. 4. ed. 2026. Disponível em: https://epuap.org/pu-guidelines/",
        "BRASIL. Ministério da Saúde; AGÊNCIA NACIONAL DE VIGILÂNCIA SANITÁRIA (ANVISA); FUNDAÇÃO OSWALDO CRUZ (FIOCRUZ). Protocolo para prevenção de úlcera por pressão. Brasília, DF: Ministério da Saúde, 2013. Disponível em: https://bibliotecadigital.anvisa.gov.br/jspui/handle/anvisa/1775"
    ]

    return (
        <PageLayout title="Lesão por Pressão" tocItems={tocItems}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Section title="O que é?" id="o-que-e">

                    <p className="text-base leading-7">
                        São feridas causadas pela falta ou diminuição da circulação sanguínea.
                        Isso ocorre pela pressão feita na pele por estar muito tempo na mesma
                        posição. Essas lesões provocam dor e desconforto.
                    </p>
                </Section>

                <Section title="Como evitar?" id="como-evitar">
                    <ImageFocus src={comoEvitar} alt="Como evitar a lesão por pressão" className="mx-auto mt-4 max-w-full" />
                    <ul className="list-disc space-y-2 pl-5 text-base leading-7">
                        <li>Mudar a posição da pessoa a cada 2 horas;</li>
                        <li>A cada mudança, é importante que a pessoa seja levantada e não arrastada;</li>
                        <li>Os lençois devem estar bem espichados;</li>
                        <li>Pode usar almofadas e travesseiros para auxiliar no posicionamento correto.</li>
                    </ul>
                
                    <Illustrations items={[{"alt":"Ilustrações de posicionamento no leito com apoios sob o corpo e membros.","caption":"Exemplos de posicionamento com apoios no leito.","src":"/images/material-equipe/posicionamento-apoios.png"}]} />
</Section>

                <Section title="Quais os sinais?" id="sinais">
                    <ul className="list-disc space-y-2 pl-5 text-base leading-7">
                        <li>Vermelhidão na pele;</li>
                        <li>Bolhas;</li>
                        <li>Dor;</li>
                        <li>Alteração na sensibilidade;</li>
                        <li>Escurecimento da pele - cor arroxeada ou preta.</li>
                    </ul>
                </Section>

                <Section title="Principais locais de aparecimento da lesão" id="locais">
                    <ImageFocus src={locaisLesoes} alt="Locais de aparição da lesão por pressão" className="mx-auto mt-4 max-w-full" />
                </Section>

                <Section title="O que fazer quando os sinais aparecerem?" id="o-que-fazer" wide>
                    <p className="text-base leading-7">
                        Manter uma boa alimentação, ingesta de água suficiente. Além disso,
                        pode ser utilizado o óleo vegetal, chamado Ácido graxo essencial
                        (AGE), que ajuda na hidratação da pele. Manter lençóis secos e
                        esticados; Evitar umidade na pele.
                    </p>
                    <div className="mt-4 border border-red-200 bg-red-50 p-4 font-medium text-red-800">
                        Importante: Se houver dúvidas ou outras alterações na pele, deve-se
                        entrar em contato com os profissionais da Estratégia de Saúde da
                        Família (Postinho) do seu bairro.
                    </div>
                    <div className="mt-4 space-y-4">
                        <ImageFocus src={lesoesAparecimento} alt="Imagem ilustrativa do que fazer quando os sinais aparecerem" className="mx-auto max-w-full" />
                        <ImageFocus src={lesoesAparecimento2} alt="Imagem ilustrativa do que fazer quando os sinais aparecerem" className="mx-auto max-w-full" />
                    </div>
                </Section>

                <References references={references} />
            </div>

        </PageLayout>
    )
}

export default LesaoPorPressao
