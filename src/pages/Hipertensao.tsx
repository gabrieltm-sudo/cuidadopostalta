import Illustrations from '../components/Illustrations'
import PageLayout from '../components/PageLayout'
import Section from '../components/Section'
import PageBanner from '../components/PageBanner'
import References from '../components/References'

const Hipertensao = () => {
    const tocItems = [
        { id: 'o-que-e', label: 'O que é?' },
        { id: 'causas', label: 'Causas e fatores de risco' },
        { id: 'sintomas', label: 'Sintomas' },
        { id: 'diagnostico', label: 'Diagnóstico' },
        { id: 'controle', label: 'Como controlar' },
    ]

        const references = [
            "https://ufsb.edu.br/proaf/proaf/dace/cqv/calendario-de-saude-e-acessibilidade/26-de-abril-2023-dia-nacional-de-prevencao-e-combate-a-hipertensao-arterial?utm_source=chatgpt.com Acesso em: 10 nov. 2026.",
            "https://storage.googleapis.com/dpnprzdgiuwsqe/proper-blood-pressure-position.html?utm_source=chatgpt.com Acesso em: 10 nov. 2026.",
            "https://www.cdc.gov/high-blood-pressure/measure/index.html?utm_source=chatgpt.com Acesso em: 10 nov. 2026.",
        ]

    return (
        <PageLayout title="Hipertensão Arterial" tocItems={tocItems}>
            <PageBanner id="o-que-e">HIPERTENSÃO ARTERIAL</PageBanner>


            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Section title="O que é a hipertensão arterial?" wide>
                    <p className="text-base leading-7 text-gray-700">
                        A hipertensão arterial é a elevação da pressão dos vasos sanguíneos
                        contra as paredes das artérias. Quando isto acontece de forma contínua,
                        pode comprometer o coração, o cérebro e os rins, além de aumentar o
                        risco de doenças graves.
                    </p>
                </Section>

                <Section title="Causas e fatores de risco" id="causas">
                    <ul className="list-disc space-y-3 pl-5 text-base leading-7 text-gray-700">
                        <li>Histórico familiar de hipertensão;</li>
                        <li>Excesso de peso ou obesidade;</li>
                        <li>Alimentação rica em sal e gorduras;</li>
                        <li>Consumo excessivo de álcool;</li>
                        <li>Falta de atividade física;</li>
                        <li>Estresse e sono inadequado.</li>
                    </ul>
                </Section>

                <Section title="Sintomas da hipertensão" id="sintomas">
                    <p className="text-base leading-7 text-gray-700">
                        Muitas pessoas com pressão alta não apresentam sintomas. Em alguns casos,
                        podem surgir dores de cabeça, tontura, sensação de palpitação, zumbido
                        ou desconforto no peito. Por isso, a verificação regular da pressão é tão importante.
                    </p>
                </Section>

                <Section title="Diagnóstico" id="diagnostico" wide>
                    <p className="text-base leading-7 text-gray-700">
                        O diagnóstico é feito pela medida da pressão arterial em diferentes momentos,
                        associada a avaliação dos sinais e fatores de risco. A hipertensão é considerada
                        quando a pressão permanece elevada em pelo menos duas medidas.
                    </p>

                    <Illustrations items={[{"alt":"Pessoa sentada com costas apoiadas, pés no chão e braço descoberto apoiado ao nível do coração.","caption":"Posicionamento ilustrativo para medir a pressão arterial.","source":"Ilustração identificada como feita por IA no material fornecido pela equipe.","src":"/images/material-equipe/pressao-posicionamento.png"}]} />
                </Section>

                <Section title="Como controlar a hipertensão" id="controle" wide>
                    <ul className="list-disc space-y-3 pl-5 text-base leading-7 text-gray-700">
                        <li>Manter alimentação equilibrada, com pouca quantidade de sal;</li>
                        <li>Praticar atividade física conforme orientação médica;</li>
                        <li>Evitar o consumo excessivo de álcool e tabaco;</li>
                        <li>Controlar o peso, o estresse e a qualidade do sono;</li>
                        <li>Tomar os medicamentos conforme prescrição e medir a pressão regularmente.</li>
                    </ul>
                    <p className="mt-5 rounded border border-blue-200 bg-blue-50 p-4 text-sm font-medium text-blue-800">
                        Acompanhar o tratamento com o profissional de saúde é essencial para evitar
                        complicações e manter a pressão em níveis adequados.
                    </p>
                </Section>

                <References references={references} />
            </div>
        </PageLayout>
    )
}

export default Hipertensao