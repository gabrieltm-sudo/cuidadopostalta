import PageLayout from '../components/PageLayout'
import PageBanner from '../components/PageBanner'
import Section from '../components/Section'
import Alert from '../components/Alert'
import Illustrations from '../components/Illustrations'
import References from '../components/References'

import sinaisAVC from '../images/AVC/sinaisAVC.png'
import alimentacao from '../images/AVC/alimentacaoCertoErrado.png'
import posicionamento from '../images/AVC/posicionamentoCamaCertoErrado.png'
import virarLado1 from '../images/AVC/virarDeLado1.png'
import virarLado2 from '../images/AVC/virarDeLado2.png'
import levantar1 from '../images/AVC/levantarSentar1.png'
import levantar2 from '../images/AVC/levantarSentar2.png'
import colesterol from '../images/AVC/colesterolHDLLDL.png'
import aterosclerose from '../images/AVC/aterosclerose.png'

const listClass = 'list-disc space-y-2 pl-5 text-base leading-7 text-gray-700 marker:font-bold marker:text-[#003366]'

const tocItems = [
    { id: 'avc-o-que-e', label: 'AVC: o que é?' },
    { id: 'avc-risco', label: 'Fatores de risco' },
    { id: 'avc-sinais', label: 'Sinais e o que fazer' },
    { id: 'avc-alteracoes', label: 'Alterações após o AVC' },
    { id: 'avc-reabilitacao', label: 'Reabilitação' },
    { id: 'avc-higiene', label: 'Higiene e cuidados pessoais' },
    { id: 'avc-alimentacao', label: 'Alimentação' },
    { id: 'avc-posicionamento', label: 'Posicionamento e mobilidade' },
    { id: 'dislipidemia', label: 'Dislipidemia' },
]

const references = [
    { title: 'AÇÃO AVC. Cuidados pós-alta hospitalar no AVC. Disponível em:', url: 'https://www.acaoavc.org.br/assets/arquivos/5.14.-cuidados-pos-alta-hospitalar-no-avc.pdf' },
    { title: 'AÇÃO AVC. Diretrizes de atenção à reabilitação da pessoa com AVC. Disponível em:', url: 'https://www.acaoavc.org.br/profissionais-de-saude/reabilitacao/diretrizes-de-atencao-a-reabilitacao-com-pessoa-com-avc' },
    { title: 'BRASIL. Ministério da Saúde. Diretrizes de atenção à reabilitação da pessoa com acidente vascular cerebral. Brasília, DF: Ministério da Saúde, 2013. Disponível em:', url: 'https://www.acaoavc.org.br/assets/arquivos/diretrizes_atencao_reabilitacao_acidente_vascular_cerebral-2013.pdf' },
    { title: 'BRASIL. Ministério da Saúde. AVC: acidente vascular cerebral. Disponível em:', url: 'https://bvsms.saude.gov.br/avc-acidente-vascular-cerebral/' },
    { title: 'AMERICAN HEART ASSOCIATION. 2026 Guideline for adult stroke rehabilitation and recovery: top things to know. Disponível em:', url: 'https://professional.heart.org/en/science-news/2026-guideline-for-adult-stroke-rehabilitation-and-recovery/top-things-to-know' },
    { title: 'BRASIL. Ministério da Saúde. Linha de cuidado do AVC no adulto. Disponível em:', url: 'http://189.28.128.100/dab/docs/portaldab/publicacoes/LC_AVC_no_adulto.pdf' },
    { title: 'PARANÁ. Secretaria de Estado da Saúde. Cartilha AVE. Disponível em:', url: 'https://cht.saude.pr.gov.br/sites/cht/arquivos_restritos/files/migrados/File/Cartilha_AVE.pdf' },
    { title: 'Material educativo sobre AVC (ilustração dos sinais, página 9). Disponível em:', url: 'https://heyzine.com/flip-book/f248a2acbe.html#page/9' },
    { title: 'SOCIEDADE BRASILEIRA DE CARDIOLOGIA. Diretriz brasileira de dislipidemias. Arquivos Brasileiros de Cardiologia, v. 122, n. 9, e20250640. Disponível em:', url: 'https://abccardiol.org/wp-content/uploads/articles_xml/0066-782X-abc-122-09-e20250640/0066-782X-abc-122-09-e20250640.x98474.pdf' },
    { title: 'BRASIL. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas: dislipidemia para prevenção de eventos cardiovasculares e pancreatite. Brasília, DF: Ministério da Saúde, 2020. Disponível em:', url: 'https://www.gov.br/conitec/pt-br/midias/protocolos/publicacoes_ms/pcdt_dislipidemia_prevencaoeventoscardiovascularesepancreatite_isbn_18-08-2020.pdf/@@display-file/file' },
    { title: 'BRASIL. Ministério da Saúde. PCDT de dislipidemia. Disponível em:', url: 'https://www.gov.br/saude/pt-br/assuntos/pcdt/d/dislipidemia/view' },
]

const AVC = () => (
    <PageLayout title="AVC e Dislipidemia" tocItems={tocItems}>
        <PageBanner id="avc-o-que-e">CUIDADOS PÓS-AVC (ACIDENTE VASCULAR CEREBRAL)</PageBanner>

        <Alert wide>
            Se você suspeitar de um AVC em você ou em outra pessoa, ligue imediatamente para o SAMU (192) ou para o Corpo de Bombeiros (193).
        </Alert>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Section title="O que é?" wide>
                <p className="text-base leading-7 text-gray-700">
                    O Acidente Vascular Cerebral (AVC) ocorre quando há um problema no fluxo de sangue do cérebro,
                    pela obstrução ou rompimento de um vaso sanguíneo, impedindo que o sangue chegue corretamente a
                    áreas específicas. Isso causa danos no cérebro e pode gerar alterações motoras, cognitivas, da
                    fala, de sensibilidade, de visão, entre outras.
                </p>
            </Section>

            <Section title="Em quem ocorre e fatores de risco" id="avc-risco" wide>
                <p className="mb-4 text-base leading-7 text-gray-700">
                    O AVC pode ocorrer em qualquer idade, mas a chance aumenta com o passar dos anos, principalmente
                    após os 60 anos e em pessoas com doenças crônicas que afetam os vasos sanguíneos, como hipertensão
                    arterial, diabetes mellitus, dislipidemia e obesidade.
                </p>
                <p className="mb-2 font-bold text-[#0A4D68]">Fatores de risco:</p>
                <ul className={`${listClass} md:columns-2`}>
                    <li>Hipertensão;</li>
                    <li>Diabetes;</li>
                    <li>Tabagismo;</li>
                    <li>Uso de álcool ou drogas;</li>
                    <li>Estresse;</li>
                    <li>Colesterol elevado (gordura no sangue);</li>
                    <li>Sedentarismo;</li>
                    <li>Doenças cardiovasculares;</li>
                    <li>Doenças no sangue;</li>
                    <li>Raça negra.</li>
                </ul>
            </Section>

            <Section title="Sinais e como identificar" id="avc-sinais" wide>
                <p className="mb-2 text-base leading-7 text-gray-700">Vários sinais e sintomas podem ocorrer, entre eles:</p>
                <ul className={listClass}>
                    <li>Dor de cabeça muito forte e de início súbito;</li>
                    <li>Confusão mental;</li>
                    <li>Paralisia em alguma parte do corpo;</li>
                    <li>Problema para falar ou para compreender a fala de alguém;</li>
                    <li>Problemas de força ou de sensibilidade nos braços ou nas pernas;</li>
                    <li>Alteração ou perda da visão.</li>
                </ul>
                <Illustrations items={[{ src: sinaisAVC, alt: 'Cartaz com os sinais do AVC: sorriso torto (assimetria), perda de força no braço, dificuldade na fala e urgência: acione o SAMU 192.', caption: 'Teste rápido dos sinais do AVC: peça para sorrir, elevar os braços e repetir uma frase. Se houver alteração, acione o SAMU (192).' }]} />

                <h4 className="mb-2 mt-6 text-lg font-bold text-[#0A4D68]">O que fazer se identificar um AVC em alguém</h4>
                <ul className={listClass}>
                    <li>Ligar imediatamente para o SAMU (192) ou para o Corpo de Bombeiros (193). O AVC é uma emergência: quanto mais rápido o atendimento, maiores as chances de salvar a vida e reduzir as sequelas;</li>
                    <li>Anotar quem apresentou os sintomas e a que horas começaram, pois isso influencia a conduta da equipe de saúde;</li>
                    <li>Manter a pessoa em uma posição segura.</li>
                </ul>
            </Section>

            <Section title="Quais alterações podem surgir após um AVC" id="avc-alteracoes" wide>
                <ul className={listClass}>
                    <li>Fraqueza ou paralisia de um lado do corpo (braço, perna, face);</li>
                    <li>Alteração na fala e dificuldade para engolir;</li>
                    <li>Problemas de equilíbrio e de coordenação motora;</li>
                    <li>Alterações de sensibilidade;</li>
                    <li>Dor crônica;</li>
                    <li>Dificuldades sociais e alterações emocionais;</li>
                    <li>Déficits cognitivos.</li>
                </ul>
            </Section>

            <Section title="Reabilitação e sua importância" id="avc-reabilitacao" wide>
                <p className="text-base leading-7 text-gray-700">
                    A reabilitação é essencial após um AVC: busca minimizar danos e sequelas para que a pessoa mantenha
                    sua autonomia e qualidade de vida. É muito importante o acompanhamento multidisciplinar (fisioterapeuta,
                    psicólogo, nutricionista, enfermeiro, médico etc.), iniciado o mais cedo possível. O apoio de familiares
                    e amigos ao longo do processo também faz diferença.
                </p>
                <p className="mt-4 text-base leading-7 text-gray-700">
                    Se você cuida de alguém que teve um AVC, estimule a autonomia e a independência dessa pessoa. Criar uma
                    rotina estruturada com as atividades do dia pode ajudar.
                </p>
            </Section>

            <Section title="Higiene e cuidados pessoais" id="avc-higiene">
                <p className="mb-2 font-bold text-[#0A4D68]">Banho:</p>
                <ul className={listClass}>
                    <li>Solicitar ajuda: a pessoa deve tentar se limpar o máximo possível e receber ajuda no que não conseguir;</li>
                    <li>Separar antes os itens necessários;</li>
                    <li>Usar um banco ou cadeira com uma toalha por cima, para evitar escorregões;</li>
                    <li>Preferir água aquecida;</li>
                    <li>O uso do &ldquo;chuveirinho&rdquo; pode auxiliar na limpeza;</li>
                    <li>Não levantar o braço afetado acima do nível do pescoço.</li>
                </ul>
                <p className="mb-2 mt-5 font-bold text-[#0A4D68]">Higiene bucal:</p>
                <ul className={listClass}>
                    <li>Evitar o excesso de pasta de dente, para prevenir engasgos.</li>
                </ul>
            </Section>

            <Section title="Alimentação" id="avc-alimentacao">
                <p className="mb-3 text-base leading-7 text-gray-700">
                    A dificuldade para engolir é uma complicação comum após o AVC. Por isso, tome estes cuidados antes,
                    durante e depois de se alimentar:
                </p>
                <ul className={listClass}>
                    <li>Só se alimentar quando estiver bem acordado;</li>
                    <li>Alimentar-se sentado ou em pé, preferencialmente à mesa;</li>
                    <li>Cortar os alimentos em pequenos pedaços;</li>
                    <li>Permanecer sentado ou em pé por pelo menos 30 minutos após comer;</li>
                    <li>Evitar deixar o braço &ldquo;caído&rdquo;.</li>
                </ul>
                <Alert className="mt-5 text-sm">
                    Sinais de alarme: tosse, falta de ar e fala engasgada durante ou após comer. Procure a equipe de saúde.
                </Alert>
                <Illustrations items={[{ src: alimentacao, alt: 'Ilustração de uma pessoa sentada à mesa, com postura correta (certo) e com postura inadequada (errado).', caption: 'Postura correta para se alimentar: sentado à mesa e com o braço apoiado.' }]} />
            </Section>

            <Section title="Orientações para posicionamento e mobilidade" id="avc-posicionamento" wide>
                <p className="mb-3 text-base leading-7 text-gray-700">
                    O posicionamento correto ajuda a evitar deformidades e lesões por pressão. Algumas medidas:
                </p>
                <ul className={listClass}>
                    <li>Usar travesseiros para apoiar o lado afetado;</li>
                    <li>Não ficar muito tempo na mesma posição: trocar de posição a cada duas ou três horas;</li>
                    <li>Manter a pessoa em uma posição confortável.</li>
                </ul>
                <Illustrations items={[{ src: posicionamento, alt: 'Ilustração de uma pessoa deitada na cama em posição correta (certo) e em posição inadequada (errado).', caption: 'Posicionamento na cama: o lado afetado deve ficar apoiado.' }]} />

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <h4 className="mb-2 text-lg font-bold text-[#0A4D68]">Para virar a pessoa de lado</h4>
                        <ul className={listClass}>
                            <li>Posicionar o corpo da pessoa no lado para o qual ela <b>não</b> será virada;</li>
                            <li>Dobrar as pernas dela;</li>
                            <li>Virá-la usando o apoio do dorso e das pernas, sem puxá-la pelos braços.</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-2 text-lg font-bold text-[#0A4D68]">Para sentar e levantar</h4>
                        <ul className={listClass}>
                            <li>Colocar as pernas para fora da cama;</li>
                            <li>Sentar a pessoa, usando os braços dela como apoio;</li>
                            <li>Para levantar, segurar a pessoa pelas costas e pedir que passe os braços ao redor do seu pescoço;</li>
                            <li>Ajudá-la a ficar de pé.</li>
                        </ul>
                    </div>
                </div>
                <Illustrations items={[
                    { src: virarLado1, alt: 'Ilustração de um cuidador virando a pessoa deitada de lado, com as pernas dobradas.', caption: 'Virando a pessoa de lado.' },
                    { src: virarLado2, alt: 'Ilustração em duas etapas de um cuidador ajudando a pessoa a se virar na cama.', caption: 'Etapas para virar a pessoa na cama.' },
                    { src: levantar1, alt: 'Ilustração de um cuidador abraçando a pessoa para ajudá-la a levantar de uma cadeira.', caption: 'Ajudando a levantar da cadeira.' },
                    { src: levantar2, alt: 'Ilustração em quatro quadros mostrando como segurar e apoiar a pessoa ao sentar e levantar.', caption: 'Como segurar e apoiar a pessoa ao sentar e levantar.' },
                ]} />
            </Section>
        </div>

        <PageBanner id="dislipidemia">CUIDADOS COM A DISLIPIDEMIA</PageBanner>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Section title="O que é dislipidemia?" wide>
                <p className="text-base leading-7 text-gray-700">
                    A dislipidemia é uma condição em que há alteração nos níveis de gordura no sangue. Pode haver aumento do
                    &ldquo;colesterol ruim&rdquo; (triglicerídeos, colesterol total e colesterol LDL) e/ou redução do &ldquo;colesterol bom&rdquo; (HDL).
                </p>
                <Illustrations items={[
                    { src: colesterol, alt: 'Comparação entre uma artéria com colesterol HDL (bom), que protege, e uma artéria com colesterol LDL (ruim), com acúmulo de gordura.', caption: 'HDL (bom) protege e remove o colesterol das artérias; LDL (ruim) permite o acúmulo de gordura nos vasos.', source: 'Imagem: material do HSR (fonte a confirmar).' },
                    { src: aterosclerose, alt: 'Comparação entre uma artéria normal e uma artéria estreitada por placa de gordura (aterosclerose).', caption: 'Artéria normal e artéria estreitada por aterosclerose.', source: 'Imagem: Healthwise, Incorporated.' },
                ]} />
            </Section>

            <Section title="Complicações">
                <p className="mb-2 text-base leading-7 text-gray-700">Sem o tratamento correto, podem surgir:</p>
                <ul className={listClass}>
                    <li>Acidente vascular cerebral (AVC);</li>
                    <li>Doença arterial periférica;</li>
                    <li>Infarto agudo do miocárdio (ataque do coração);</li>
                    <li>Formação de placas de aterosclerose (placas de gordura).</li>
                </ul>
            </Section>

            <Section title="Sinais de alarme">
                <ul className={listClass}>
                    <li>Dor no peito;</li>
                    <li>Falta de ar repentina;</li>
                    <li>Sensação de fraqueza nos braços e nas pernas;</li>
                    <li>Alteração súbita na visão;</li>
                    <li>Dor muscular muito intensa.</li>
                </ul>
                <Alert className="mt-5 text-sm">Diante desses sinais, procure atendimento de urgência.</Alert>
            </Section>

            <Section title="Tratamento" wide>
                <p className="mb-3 text-base leading-7 text-gray-700">
                    O tratamento envolve mudanças no estilo de vida e, quando necessário, medicamentos que ajudam a reduzir o
                    &ldquo;colesterol ruim&rdquo;. Na alimentação:
                </p>
                <ul className={listClass}>
                    <li>Reduzir o consumo de gorduras;</li>
                    <li>Reduzir o excesso de açúcar e de refrigerante;</li>
                    <li>Evitar bebidas alcoólicas;</li>
                    <li>Fazer acompanhamento nutricional na Estratégia Saúde da Família (ESF/postinho).</li>
                </ul>
                <Alert variant="info" className="mt-4">
                    Coma o que estiver ao seu alcance e o que tiver disponível; se puder escolher, prefira uma alimentação mais saudável.
                </Alert>
                <p className="mb-2 mt-5 font-bold text-[#0A4D68]">Outras mudanças no estilo de vida:</p>
                <ul className={listClass}>
                    <li>Atividade física regular;</li>
                    <li>Controle do peso;</li>
                    <li>Parar de fumar;</li>
                    <li>Sono adequado.</li>
                </ul>
                <p className="mt-5 text-base leading-7 text-gray-700">
                    Se forem necessários medicamentos, siga as orientações da equipe de saúde. Em caso de dúvida, procure a ESF
                    (postinho) mais próxima da sua casa.
                </p>
            </Section>
        </div>

        <References items={references} />
    </PageLayout>
)

export default AVC
