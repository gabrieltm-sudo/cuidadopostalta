import Illustrations from '../components/Illustrations'
import PageLayout from '../components/PageLayout'
import Section from '../components/Section'
import PageBanner from '../components/PageBanner'
import References from '../components/References'


const Traqueostomia = () => {
    const tocItems = [
        { id: 'oque-e', label: 'O que é?' },
        { id: 'cuidados', label: 'Cuidados diários' },
        { id: 'higiene', label: 'Higiene e troca do curativo' },
        { id: 'alerta', label: 'Sinais de alerta' },
    ]

    const references = [
		"Imagem indicada no material da equipe: Hospital de Clínicas de Porto Alegre. https://www.hcpa.edu.br/area-do-paciente-apresentacao/area-do-paciente-sua-saude/educacao-em-saude?catid=2&id=15&m=0&task=download.send",
        "pes_019_-_traqueostomia_orientações_para_pacientes_e_familiares_rev2_2025-maio_pub.pdf https://share.google/t2BNevsV9hnhnlSql",
        "NATIONAL HEALTH SERVICE (NHS). Tracheostomy. [S. l.]: NHS, [s. d.]. Disponível em: https://www.nhs.uk/tests-and-treatments/tracheostomy/. Acesso em: 9 out. 2026.",
        "HOSPITAL REGIONAL DE PIRACICABA. Traqueostomia. Piracicaba: Hospital Regional de Piracicaba, [s. d.]. Disponível em: https://www.hrp.unicamp.br/wp-content/uploads/2022/01/traqueostomia.pdf. Acesso em: 9 out. 2026.",
        "SOBEST. Cuidados essenciais à pessoas com traqueostomia.  Associação Brasileira de Estomaterapia: 2023. Disponível em: https://sobest.com.br/cuidados-essenciais-as-pessoas-com-traqueostomia/. Acesso em: 26 set. 2024."
    ]
    
    return (
        <PageLayout title="Traqueostomia" tocItems={tocItems}>
            <PageBanner id="oque-e">CUIDADOS COM TRAQUEOSTOMIA</PageBanner>


            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Section title="O que é a traqueostomia?" wide>
                    <p className="text-base leading-7 text-gray-700">
                        É um procedimento cirúrgico que cria uma abertura (estoma) na parte frontal do pescoço, diretamente na traqueia. Um tubo ou cânula é inserido nessa abertura para permitir a passagem de ar e facilitando a respiração.
                    </p>
                    <p className="mt-4 text-base leading-7 text-gray-700">
                        É um dispositivo importante para a respiração, mas exige atenção
                        diária para manter a limpeza e prevenir infecções e obstruções.
                    </p>
                
                    <Illustrations items={[{"alt":"Desenho da localização da traqueostomia, à frente da traqueia.","caption":"Localização da traqueostomia.","src":"/images/material-equipe/traqueostomia-localizacao.png"}]} />
                </Section>

                <Section title="Cuidados diários" id="cuidados">
                    <ul className="list-disc space-y-3 pl-5 text-base leading-7 text-gray-700">
                        <li>Manter o local limpo e seco;</li>
                        <li>Evitar puxar ou mexer no tubo da traqueostomia;</li>
                        <li>Usar roupas que não pressionem o local da abertura;</li>
                        <li>Manter sempre um aparato de emergência disponível;</li>
                        <li>Seguir as orientações do profissional responsável pela troca do tubo.</li>
                    </ul>
                
                    <Illustrations items={[{"alt":"Fotografia de cânula de traqueostomia fixada no pescoço.","caption":"Exemplo de cânula de traqueostomia.","src":"/images/material-equipe/traqueostomia-canula.png"}]} />
                </Section>

                <Section title="Higiene e troca do curativo" id="higiene">
                    <ul className="list-disc space-y-3 pl-5 text-base leading-7 text-gray-700">
                        <li>Lavar bem as mãos antes de qualquer cuidado;</li>
                        <li>Limpar a pele ao redor do estoma com solução salina ou conforme indicação;</li>
                        <li>Secar com cuidado e trocar o curativo quando necessário;</li>
                        <li>Não usar objetos pontiagudos ou materiais que possam irritar a pele;</li>
                        <li>Observar se há secreções excessivas ou odor forte.</li>
                    </ul>
                </Section>

                <Section title="Sinais de alerta" id="alerta" wide>
                    <ul className="list-disc space-y-3 pl-5 text-base leading-7 text-gray-700">
                        <li>Febre ou calor no local;</li>
                        <li>Secreção muito abundante, amarelada ou com odor;</li>
                        <li>Dificuldade para respirar;</li>
                        <li>Vermelhidão, inchaço ou secreção no estoma;</li>
                        <li>Deslocamento do tubo ou obstrução.</li>
                    </ul>
                    <div className="mt-5 rounded border border-red-200 bg-red-50 p-4 text-sm text-red-800 font-bold">
                        Importante: se houver qualquer sinal de dificuldade respiratória, solicite
                        ajuda imediata do serviço de saúde ou do responsável pela assistência.
                    </div>
                </Section>

                <References references={references} />

            </div>
        </PageLayout>
    )
}

export default Traqueostomia