
// ==========================================
// NanoMedic - SISTEMA PRINCIPAL DO JOGO
// ==========================================

const questions = [

{
title: "O diagnóstico da MED.AI",
sceneLabel: "CENTRO DE DIAGNÓSTICO",
sceneTechnology: "LEITURA BIOMÉTRICA",
sceneIcons: ["✚", "◉"],
curiosity: [
    "A IA pode localizar padrões em exames, mas precisa de validação clínica e interpretação profissional.",
    "A qualidade e a representatividade dos dados influenciam o desempenho de modelos de diagnóstico."
],
sceneArt: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" stroke="var(--scene-light)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M56 276V126a62 62 0 0 1 124 0v150M72 276V130a46 46 0 0 1 92 0v146" opacity=".65"/>
        <path d="M88 276V144a30 30 0 0 1 60 0v132" opacity=".4"/>
        <path d="M118 118v158m-15-158h30m-15-24v24" opacity=".8"/>
        <path d="M73 174h94" class="art-scan-line"/>
        <path d="M365 111h60v92h-60zM375 128h40m-40 12h26m-26 12h34" opacity=".65"/>
        <path d="M382 181h26m-13-10v20" opacity=".9"/>
        <circle cx="395" cy="235" r="20" opacity=".65"/>
        <path d="M395 223v24m-9-12h18" opacity=".8"/>
    </g>
    <circle class="art-node" cx="118" cy="112" r="5" fill="var(--scene-light)"/>
</svg>`,
story: "Um paciente chega ao hospital com sintomas desconhecidos. A inteligência artificial MED.AI apresenta um diagnóstico em segundos, mas o médico responsável desconfia do resultado. O paciente precisa de atendimento seguro.",
options: [
{ id: "a", text: "Confiar totalmente na inteligência artificial e iniciar o tratamento imediatamente.", correct: false, feedback: "A IA pode cometer erros. Um diagnóstico sem avaliação adequada pode prejudicar o paciente." },
{ id: "b", text: "Utilizar a IA como apoio e solicitar uma avaliação completa do médico.", correct: true, feedback: "Correto! A tecnologia deve auxiliar os profissionais, sem substituir o julgamento médico." },
{ id: "c", text: "Ignorar todos os exames digitais e abandonar o sistema tecnológico.", correct: false, feedback: "Ignorar recursos tecnológicos úteis também pode prejudicar o atendimento." }
]
},

{
title: "A pulseira inteligente",
sceneLabel: "LABORATÓRIO CONECTADO",
sceneTechnology: "SINAL VITAL ATIVO",
sceneIcons: ["♥", "⌁"],
curiosity: [
    "Uma pulseira pode registrar sinais como frequência cardíaca, mas isso não equivale a um diagnóstico.",
    "Dados de saúde precisam de finalidade clara e proteção adequada."
],
sceneArt: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" stroke="var(--scene-light)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M286 174c0-22 18-40 40-40h64c22 0 40 18 40 40v28c0 22-18 40-40 40h-64c-22 0-40-18-40-40z" opacity=".65"/>
        <path d="M314 174v28m88-28v28M342 134v-18h32v18m-32 108v18h32v-18" opacity=".5"/>
        <rect x="331" y="160" width="56" height="55" rx="10" fill="#071426cc"/>
        <path d="M337 188h10l7-15 10 29 8-18 6 4h4" class="art-ecg"/>
        <path d="M55 115h118m-118 18h76m-76 18h96" opacity=".35"/>
        <circle cx="82" cy="221" r="28" opacity=".4"/>
        <path d="M82 205v32m-11-16h22" opacity=".7"/>
    </g>
    <circle class="art-node" cx="426" cy="120" r="6" fill="var(--scene-light)"/>
</svg>`,
story: "A NEXUS lança uma pulseira que monitora batimentos cardíacos, sono e atividade física. A empresa pretende compartilhar os dados dos usuários com outras organizações sem explicar claramente a finalidade.",
options: [
{ id: "a", text: "Compartilhar todos os dados automaticamente para acelerar as pesquisas.", correct: false, feedback: "Dados de saúde são sensíveis e precisam de proteção e autorização adequada." },
{ id: "b", text: "Desativar todos os dispositivos inteligentes da população.", correct: false, feedback: "A tecnologia pode trazer benefícios quando utilizada com segurança." },
{ id: "c", text: "Exigir transparência, segurança e autorização dos usuários antes do compartilhamento.", correct: true, feedback: "Correto! Privacidade e consentimento são fundamentais na saúde digital." }
]
},

{
title: "Os robôs hospitalares",
sceneLabel: "UNIDADE ROBÓTICA",
sceneTechnology: "ASSISTENTE EM MOVIMENTO",
sceneIcons: ["⚙", "✚"],
curiosity: [
    "Robôs hospitalares podem transportar suprimentos e apoiar tarefas logísticas.",
    "A automação hospitalar precisa se integrar aos protocolos de segurança e ao trabalho das equipes."
],
sceneArt: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
    <g stroke="var(--scene-light)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <rect x="48" y="245" width="118" height="22" rx="8" fill="#071426cc"/>
        <path d="M65 245v-31h34v31m10 0v-44h39v44" fill="#102b4d" opacity=".8"/>
        <path d="M70 214v-11h23v11m22-27h25v11h-25z" fill="#193f5b"/>
        <rect x="78" y="207" width="13" height="16" rx="3" fill="var(--scene-light)" opacity=".8"/>
        <circle cx="113" cy="146" r="28" fill="#183c58"/>
        <path d="M96 143h44m-35-9h7m14 0h7" fill="none"/>
        <rect x="88" y="178" width="51" height="55" rx="14" fill="#173752"/>
        <path d="M98 231v24m31-24v24m-42-42-16 19m71-19 15 18" fill="none"/>
        <path d="M113 116v-13" fill="none"/>
    </g>
    <circle class="art-node" cx="113" cy="99" r="5" fill="var(--scene-light)"/>
    <path d="M59 280h105" stroke="var(--scene-light)" stroke-width="2" opacity=".5"/>
</svg>`,
story: "Um hospital pretende substituir parte dos profissionais por robôs para reduzir custos. Os equipamentos conseguem transportar medicamentos e acompanhar pacientes, mas não possuem a mesma capacidade de acolhimento humano.",
options: [
{ id: "a", text: "Defender a colaboração entre robôs e profissionais de saúde.", correct: true, feedback: "Correto! A automação pode melhorar o atendimento sem eliminar o cuidado humano." },
{ id: "b", text: "Substituir todos os médicos e enfermeiros por máquinas.", correct: false, feedback: "A saúde exige responsabilidade profissional, empatia e avaliação humana." },
{ id: "c", text: "Impedir qualquer utilização de robôs nos hospitais.", correct: false, feedback: "Os robôs podem auxiliar em tarefas importantes e melhorar a eficiência." }
]
},

{
title: "A inteligência artificial preditiva",
sceneLabel: "LABORATÓRIO DE IA",
sceneTechnology: "MODELO EM TESTE",
sceneIcons: ["⌘", "⌁"],
curiosity: [
    "Modelos preditivos são avaliados com dados diferentes dos usados no treinamento.",
    "O desempenho de uma IA deve ser acompanhado entre grupos e ao longo do tempo."
],
sceneArt: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
    <path d="M337 111c-15-22 4-49 27-43 11-27 49-20 49 8 25-2 37 29 19 46 18 21 3 49-22 48-13 22-44 17-49-6-27 9-45-24-24-43z" fill="#0d2034bb" stroke="var(--scene-light)" stroke-width="3"/>
    <g fill="none" stroke="var(--scene-light)" stroke-width="2" opacity=".7">
        <path d="m349 116 25-24 34 8 17 31-31 31-36-14-9-32m25-24-1 55m35-47-28 39m-26-23 50-3"/>
        <path d="M320 217h119m-119 14h92m-92 14h105" opacity=".55"/>
    </g>
    <g class="art-node-group" fill="var(--scene-light)">
        <circle class="art-node" cx="349" cy="116" r="5"/><circle class="art-node" cx="374" cy="92" r="5"/>
        <circle class="art-node" cx="408" cy="100" r="5"/><circle class="art-node" cx="425" cy="131" r="5"/>
        <circle class="art-node" cx="394" cy="162" r="5"/><circle class="art-node" cx="358" cy="148" r="5"/>
    </g>
    <path d="M51 112h104m-104 14h76m-76 14h92" stroke="var(--scene-light)" stroke-width="2" opacity=".35"/>
</svg>`,
story: "A NEXUS desenvolve uma IA capaz de prever doenças antes dos primeiros sintomas. Entretanto, os testes mostram resultados incorretos em determinados grupos de pacientes.",
options: [
{ id: "a", text: "Lançar imediatamente para garantir vantagem comercial.", correct: false, feedback: "Uma tecnologia médica sem validação suficiente pode colocar vidas em risco." },
{ id: "b", text: "Cancelar definitivamente toda a pesquisa.", correct: false, feedback: "A pesquisa pode continuar com melhorias, testes e acompanhamento adequado." },
{ id: "c", text: "Ampliar os testes, corrigir falhas e validar os resultados antes do lançamento.", correct: true, feedback: "Correto! Segurança e evidências científicas devem vir antes da comercialização." }
]
},

{
title: "A saúde nas regiões afastadas",
sceneLabel: "CENTRAL DE TELEMEDICINA",
sceneTechnology: "CONEXÃO REMOTA",
sceneIcons: ["⌖", "⌁"],
curiosity: [
    "A telemedicina conecta pacientes e profissionais à distância, mas nem todo atendimento pode ser remoto.",
    "Chamadas e prontuários digitais também precisam de medidas para proteger informações pessoais."
],
sceneArt: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
    <path d="m59 100 48-25 43 14 29-8 35 25-9 37 22 22-29 34-48-8-28 21-40-19-33-36z" fill="#0d2034aa" stroke="var(--scene-light)" stroke-width="2" opacity=".8"/>
    <g fill="none" stroke="var(--scene-light)" stroke-linecap="round" stroke-linejoin="round">
        <path d="M83 164c76-66 141 24 226-23s88-13 104-31" stroke-width="3" stroke-dasharray="8 8" class="art-connection"/>
        <path d="M363 94h70v82h-70zM376 79h44v15m-44 15h44m-28 0v31m12-31v31m-24 0h40" stroke-width="3"/>
        <path d="M380 142h36" stroke-width="2"/>
        <path d="M67 229h89m-75-18v18m20-29v29m21-17v17m20-35v35" stroke-width="3"/>
    </g>
    <circle class="art-node" cx="83" cy="164" r="7" fill="var(--scene-light)"/>
    <circle class="art-node" cx="413" cy="110" r="7" fill="var(--scene-light)"/>
</svg>`,
story: "Você descobre que pequenas cidades não possuem hospitais especializados. A NEXUS pode criar um sistema de telemedicina para conectar pacientes a médicos de grandes centros.",
options: [
{ id: "a", text: "Oferecer o sistema apenas para hospitais particulares.", correct: false, feedback: "Isso aumenta a desigualdade no acesso à saúde." },
{ id: "b", text: "Desenvolver uma plataforma acessível, segura e integrada aos serviços públicos de saúde.", correct: true, feedback: "Correto! A telemedicina pode ampliar o acesso e reduzir desigualdades." },
{ id: "c", text: "Substituir todas as consultas presenciais por videochamadas.", correct: false, feedback: "Alguns casos exigem exames físicos e atendimento presencial." }
]
},

{
title: "O vazamento de informações",
sceneLabel: "CENTRO DE SEGURANÇA",
sceneTechnology: "ALERTA DE DADOS",
sceneIcons: ["⛨", "⌘"],
curiosity: [
    "Criptografia e controle de acesso ajudam a reduzir a exposição de informações de saúde.",
    "Planos de resposta a incidentes ajudam organizações a conter e investigar vazamentos."
],
sceneArt: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
    <path d="M118 73 190 99v53c0 52-28 88-72 111-44-23-72-59-72-111V99z" fill="#0d2034cc" stroke="var(--scene-light)" stroke-width="4" stroke-linejoin="round"/>
    <rect x="91" y="137" width="54" height="42" rx="7" fill="none" stroke="var(--scene-light)" stroke-width="4"/>
    <path d="M103 137v-13a15 15 0 0 1 30 0v13m-15 17v10" fill="none" stroke="var(--scene-light)" stroke-width="4" stroke-linecap="round"/>
    <g class="art-leak" fill="var(--scene-light)" opacity=".8">
        <circle cx="222" cy="105" r="5"/><circle cx="250" cy="132" r="4"/><circle cx="278" cy="89" r="5"/>
        <circle cx="307" cy="154" r="4"/><circle cx="337" cy="113" r="5"/><circle cx="371" cy="143" r="4"/>
    </g>
    <g fill="none" stroke="var(--scene-light)" stroke-width="2" opacity=".55">
        <path d="m195 107 34 20m11 2 34-34m10 0 30 56m8 0 37-34m6 29 28 19"/>
        <path d="M248 205h140m-118 13h99m-76 13h62"/>
    </g>
    <path d="M232 183h40m-31 12h22" stroke="var(--scene-light)" stroke-width="2" stroke-dasharray="4 5" class="art-connection"/>
</svg>`,
story: "Um funcionário informa que dados médicos de milhares de pessoas foram expostos após um ataque hacker. A direção da empresa pede que o caso seja escondido para evitar prejuízos financeiros.",
options: [
{ id: "a", text: "Apagar os registros do ataque e continuar as operações normalmente.", correct: false, feedback: "Esconder o incidente impede medidas de proteção e pode agravar os danos." },
{ id: "b", text: "Culpar os pacientes pelo vazamento das informações.", correct: false, feedback: "A empresa precisa assumir suas responsabilidades e proteger os usuários." },
{ id: "c", text: "Comunicar o incidente pelos canais adequados, proteger os dados e investigar a invasão.", correct: true, feedback: "Correto! Transparência e resposta rápida são essenciais para proteger os pacientes." }
]
},

{
title: "A dependência tecnológica",
sceneLabel: "ESTAÇÃO DE BEM-ESTAR",
sceneTechnology: "ACOMPANHAMENTO DIGITAL",
sceneIcons: ["♥", "✚"],
curiosity: [
    "Aplicativos podem ajudar a acompanhar hábitos e sinais, mas não substituem avaliação profissional.",
    "Alertas de aplicativos precisam ser interpretados com contexto; nem todo alerta é um diagnóstico."
],
sceneArt: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
    <rect x="47" y="66" width="117" height="206" rx="18" fill="#091a2ddd" stroke="var(--scene-light)" stroke-width="4"/>
    <rect x="58" y="89" width="95" height="154" rx="7" fill="#102b4d" stroke="var(--scene-light)" stroke-width="2" opacity=".9"/>
    <path d="M91 125c0-11 15-15 21-4 7-11 22-7 22 4 0 15-22 27-22 27s-21-12-21-27z" fill="var(--scene-light)" opacity=".85"/>
    <path d="M73 177h65m-65 13h46m-46 13h55" stroke="var(--scene-light)" stroke-width="3" stroke-linecap="round" opacity=".75"/>
    <circle cx="106" cy="258" r="4" fill="var(--scene-light)"/>
    <g fill="none" stroke="var(--scene-light)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="390" cy="107" r="24" fill="#102b4d"/>
        <path d="M350 217v-53a40 40 0 0 1 80 0v53m-40-86v24m-12-12h24"/>
        <path d="m372 217 18-39 18 39m-55 0h74"/>
    </g>
    <path d="M323 244h123" stroke="var(--scene-light)" stroke-width="2" opacity=".5"/>
</svg>`,
story: "Você percebe que muitos pacientes passaram a depender excessivamente de aplicativos de saúde. Alguns deixam de procurar médicos porque acreditam que o celular consegue resolver todos os problemas.",
options: [
{ id: "a", text: "Criar campanhas educativas explicando os limites dos aplicativos e a importância do acompanhamento médico.", correct: true, feedback: "Correto! A educação digital ajuda a população a utilizar a tecnologia com consciência." },
{ id: "b", text: "Incentivar a população a abandonar os médicos e utilizar somente aplicativos.", correct: false, feedback: "Aplicativos não substituem diagnósticos e tratamentos profissionais." },
{ id: "c", text: "Proibir todos os aplicativos relacionados à saúde.", correct: false, feedback: "Essas ferramentas podem ajudar no monitoramento e na prevenção de doenças." }
]
},

{
title: "A desigualdade tecnológica",
sceneLabel: "REDE DE ACESSO À SAÚDE",
sceneTechnology: "TECNOLOGIA PARA TODOS",
sceneIcons: ["⌖", "✚"],
curiosity: [
    "Preço, conectividade e disponibilidade de profissionais podem limitar o acesso à tecnologia de saúde.",
    "Padrões de interoperabilidade ajudam sistemas diferentes a trocar informações de forma consistente."
],
sceneArt: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
    <path d="M90 95 315 135" stroke="var(--scene-light)" stroke-width="6" stroke-linecap="round"/>
    <path d="M200 119 173 229h54z" fill="#102b4d" stroke="var(--scene-light)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M105 98v92m-43 0h86m-43-92-42 92m42-92 43 92" fill="none" stroke="var(--scene-light)" stroke-width="2"/>
    <path d="M288 130v48m-43 0h86m-43-48-42 48m42-48 43 48" fill="none" stroke="var(--scene-light)" stroke-width="2"/>
    <path d="M70 187h70l-10 23H80z" fill="#102b4d" stroke="var(--scene-light)" stroke-width="2"/>
    <rect x="86" y="160" width="35" height="26" rx="4" fill="#0d2034" stroke="var(--scene-light)" stroke-width="2"/>
    <path d="M91 169h25m-25 7h18" stroke="var(--scene-light)" stroke-width="2"/>
    <path d="M253 175h70l-10 23h-50z" fill="#102b4d" stroke="var(--scene-light)" stroke-width="2"/>
    <circle cx="288" cy="154" r="12" fill="none" stroke="var(--scene-light)" stroke-width="3"/>
    <path d="M288 146v16m-8-8h16" stroke="var(--scene-light)" stroke-width="2"/>
    <path d="M57 250h278" stroke="var(--scene-light)" stroke-width="2" opacity=".4"/>
</svg>`,
story: "A NEXUS desenvolve um equipamento capaz de detectar doenças rapidamente, mas seu preço é muito alto. Apenas pessoas com grande poder aquisitivo conseguem utilizá-lo.",
options: [
{ id: "a", text: "Vender o equipamento somente para clínicas de luxo.", correct: false, feedback: "Essa decisão limita o acesso aos benefícios da inovação." },
{ id: "b", text: "Criar parcerias e modelos de acesso que permitam disponibilizar a tecnologia a diferentes comunidades.", correct: true, feedback: "Correto! A inovação deve contribuir para ampliar o acesso à saúde." },
{ id: "c", text: "Parar de produzir equipamentos médicos avançados.", correct: false, feedback: "O problema está na falta de acessibilidade, não necessariamente na tecnologia." }
]
},

{
title: "A decisão ética",
sceneLabel: "SALA DE AUDITORIA",
sceneTechnology: "ANÁLISE DE JUSTIÇA",
sceneIcons: ["◎", "⚖"],
curiosity: [
    "Auditorias podem revelar diferenças de desempenho de um sistema entre grupos de pacientes.",
    "Uma boa precisão média não garante resultados igualmente confiáveis para todos os grupos."
],
sceneArt: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="90" width="116" height="108" rx="8" fill="#0d2034dd" stroke="var(--scene-light)" stroke-width="2"/>
    <rect x="324" y="90" width="116" height="108" rx="8" fill="#0d2034dd" stroke="var(--scene-light)" stroke-width="2"/>
    <path d="M57 112h80m-80 12h57m-57 12h69m-69 12h45m-45 12h74" stroke="var(--scene-light)" stroke-width="2" opacity=".7"/>
    <path d="M341 112h80m-80 12h45m-45 12h70m-70 12h59m-59 12h75" stroke="var(--scene-light)" stroke-width="2" opacity=".7"/>
    <path d="M68 183h53m-53-5 10-13 10 8 10-19 10 10 13-16" fill="none" stroke="var(--scene-light)" stroke-width="2"/>
    <path d="M351 183h62m-62-19 11 8 10-8 11 8 10-8 11 8 10-8" fill="none" stroke="var(--scene-light)" stroke-width="2"/>
    <path d="M240 72v114m-75-92h150m-150 0-34 61m34-61 34 61m41-61-34 61m34-61 34 61" fill="none" stroke="var(--scene-light)" stroke-width="3"/>
    <path d="M104 155h70l-9 16h-52zm96 0h70l-9 16h-52z" fill="#102b4d" stroke="var(--scene-light)" stroke-width="2"/>
    <path d="M216 204h48l-24-17z" fill="#102b4d" stroke="var(--scene-light)" stroke-width="2"/>
</svg>`,
story: "Um sistema de inteligência artificial começa a recomendar tratamentos diferentes para pacientes com condições semelhantes. A equipe descobre que os dados utilizados no treinamento podem conter preconceitos e distorções.",
options: [
{ id: "a", text: "Manter o sistema funcionando porque ele já está gerando lucro.", correct: false, feedback: "Ignorar possíveis discriminações coloca pacientes em situação de risco." },
{ id: "b", text: "Retirar permanentemente toda a inteligência artificial da empresa.", correct: false, feedback: "É possível corrigir e aprimorar o sistema com responsabilidade." },
{ id: "c", text: "Auditar os dados, corrigir os vieses e monitorar os resultados com supervisão profissional.", correct: true, feedback: "Correto! A IA precisa ser justa, transparente e constantemente avaliada." }
]
},

{
title: "O futuro da humanidade",
sceneLabel: "NÚCLEO NEXUS",
sceneTechnology: "SISTEMA GLOBAL",
sceneIcons: ["✧", "⌘"],
curiosity: [
    "Sistemas conectados podem ampliar o acesso, mas também exigem coordenação e responsabilidades claras.",
    "Supervisão humana, governança e proteção de dados são importantes em sistemas clínicos."
],
sceneArt: `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
    <circle cx="369" cy="151" r="83" fill="#0d2034bb" stroke="var(--scene-light)" stroke-width="3"/>
    <path d="M286 151h166m-83-83c-24 23-37 51-37 83s13 60 37 83m0-166c24 23 37 51 37 83s-13 60-37 83m-69-124c41 18 97 18 138 0m-138 82c41-18 97-18 138 0" fill="none" stroke="var(--scene-light)" stroke-width="2" opacity=".65"/>
    <g fill="none" stroke="var(--scene-light)" stroke-width="2" opacity=".65">
        <path d="m306 100 31 16 32-27 38 19 30-10m-125 91 37-25 29 30 32-13 30 22"/>
        <path d="M337 116v66m32-93v87m38-68v81"/>
    </g>
    <g fill="var(--scene-light)">
        <circle class="art-node" cx="306" cy="100" r="5"/><circle class="art-node" cx="337" cy="116" r="5"/>
        <circle class="art-node" cx="369" cy="89" r="5"/><circle class="art-node" cx="407" cy="108" r="5"/>
        <circle class="art-node" cx="437" cy="98" r="5"/><circle class="art-node" cx="343" cy="182" r="5"/>
        <circle class="art-node" cx="372" cy="152" r="5"/><circle class="art-node" cx="401" cy="182" r="5"/>
    </g>
    <path d="M46 232h149m-121 13h121" stroke="var(--scene-light)" stroke-width="2" opacity=".45"/>
</svg>`,
story: "O diretor da NEXUS apresenta o maior projeto da empresa: um sistema mundial de saúde inteligente. Ele promete transformar a medicina, mas exige que todas as decisões sejam controladas exclusivamente pela inteligência artificial.",
options: [
{ id: "a", text: "Aprovar o projeto sem exigir supervisão, pois a IA é mais rápida que os humanos.", correct: false, feedback: "Velocidade não garante decisões seguras. A supervisão humana é indispensável." },
{ id: "b", text: "Rejeitar qualquer utilização da tecnologia na medicina.", correct: false, feedback: "A tecnologia pode transformar positivamente a saúde quando utilizada de forma responsável." },
{ id: "c", text: "Aprovar o desenvolvimento com supervisão humana, proteção de dados, testes e responsabilidade médica.", correct: true, feedback: "Correto! O futuro da medicina depende do equilíbrio entre inovação e responsabilidade." }
]
}];


// ==========================================
// ESTADO DO JOGO
// ==========================================

let currentQuestion = 0;
let answers = {};
let displayedOptions = {};
let currentSelection = null;
let totalErrors = 0;
let totalCorrect = 0;
let robotResponseTimer;
let robotTipPinned = false;
let selectedBranch = "";
let advanceTimer;
let playerName = "";

const branchPhases = {
    seguranca: {
        1: {
            title: "A pulseira inteligente segura",
            story: "Na Rota Segurança, você começa revisando a pulseira inteligente e as regras para proteger os dados de saúde dos usuários.",
            sceneLabel: "CENTRAL DE PRIVACIDADE",
            sceneTechnology: "DADOS PROTEGIDOS"
        },
        2: {
            title: "Robôs que apoiam profissionais",
            story: "Na Rota Segurança, a equipe define limites para que os robôs ajudem no hospital sem substituir o cuidado humano.",
            sceneLabel: "UNIDADE DE ROBÓTICA",
            sceneTechnology: "AUTOMAÇÃO RESPONSÁVEL"
        },
        3: {
            title: "O acesso seguro à telemedicina",
            story: "Na Rota Segurança, o serviço remoto é criado com autenticação forte, orientação clara e integração aos profissionais da região.",
            sceneLabel: "UNIDADE REMOTA",
            sceneTechnology: "TELEMEDICINA PROTEGIDA"
        },
        4: {
            title: "O incidente sob controle",
            story: "Na Rota Segurança, você coordena a contenção de um vazamento e precisa assegurar transparência sem expor ainda mais dados sensíveis.",
            sceneLabel: "CENTRO DE RESPOSTA",
            sceneTechnology: "CONTENÇÃO DE INCIDENTES"
        },
        5: {
            title: "O limite dos aplicativos",
            story: "Na Rota Segurança, os alertas digitais são usados com limites claros para orientar pacientes sem substituir o acompanhamento médico.",
            sceneLabel: "SETOR DE EDUCAÇÃO DIGITAL",
            sceneTechnology: "ALERTA RESPONSÁVEL"
        },
        6: {
            title: "O acesso protegido",
            story: "Na Rota Segurança, você precisa ampliar o uso dos equipamentos sem criar exceções que coloquem dados ou pacientes em risco.",
            sceneLabel: "REDE DE ACESSO SEGURO",
            sceneTechnology: "PROTEÇÃO E ACESSIBILIDADE"
        },
        7: {
            title: "A auditoria da inteligência artificial",
            story: "Na Rota Segurança, a equipe exige auditorias independentes antes de continuar o uso do sistema com dados sensíveis.",
            sceneLabel: "AUDITORIA INDEPENDENTE",
            sceneTechnology: "VERIFICAÇÃO DE VIÉS"
        },
        8: {
            title: "A autonomia humana preservada",
            story: "Na Rota Segurança, o projeto mundial só poderá continuar se profissionais puderem revisar e interromper qualquer decisão da IA.",
            sceneLabel: "CENTRAL DE SUPERVISÃO",
            sceneTechnology: "CONTROLE HUMANO"
        },
        9: {
            title: "O futuro humano da NEXUS",
            story: "Na Rota Segurança, você apresenta o projeto final com proteção de dados, supervisão humana e responsabilidade médica.",
            sceneLabel: "CONSELHO FINAL NEXUS",
            sceneTechnology: "FUTURO RESPONSÁVEL"
        }
    },
    inovacao: {
        1: {
            title: "A pulseira inteligente inovadora",
            story: "Na Rota Inovação, você explora como a pulseira pode apoiar a saúde sem abrir mão da transparência e da privacidade.",
            sceneLabel: "LABORATÓRIO DE DISPOSITIVOS",
            sceneTechnology: "SAÚDE CONECTADA"
        },
        2: {
            title: "Robôs colaborativos",
            story: "Na Rota Inovação, você planeja como robôs podem colaborar com as equipes e ampliar a capacidade de atendimento.",
            sceneLabel: "LABORATÓRIO DE ROBÓTICA",
            sceneTechnology: "CUIDADO COLABORATIVO"
        },
        3: {
            title: "Telemedicina para todos",
            story: "Na Rota Inovação, o projeto precisa chegar a comunidades afastadas com equipamentos simples e atendimento integrado.",
            sceneLabel: "LABORATÓRIO REGIONAL",
            sceneTechnology: "ACESSO EM ESCALA"
        },
        4: {
            title: "A resposta transparente",
            story: "Na Rota Inovação, você cria um canal público de incidentes para recuperar a confiança enquanto corrige o vazamento.",
            sceneLabel: "CENTRO DE TRANSPARÊNCIA",
            sceneTechnology: "CONFIANÇA DIGITAL"
        },
        5: {
            title: "Aplicativos mais úteis",
            story: "Na Rota Inovação, a equipe transforma aplicativos em aliados da prevenção sem substituir a consulta profissional.",
            sceneLabel: "LABORATÓRIO DE APLICATIVOS",
            sceneTechnology: "MONITORAMENTO INTELIGENTE"
        },
        6: {
            title: "Tecnologia acessível em escala",
            story: "Na Rota Inovação, você procura reduzir custos e formar parcerias para levar equipamentos avançados a mais regiões.",
            sceneLabel: "CENTRO DE PRODUÇÃO",
            sceneTechnology: "ESCALA ACESSÍVEL"
        },
        7: {
            title: "A IA justa em evolução",
            story: "Na Rota Inovação, o sistema deve melhorar continuamente com dados diversos, correções transparentes e supervisão.",
            sceneLabel: "LABORATÓRIO DE JUSTIÇA",
            sceneTechnology: "IA EM EVOLUÇÃO"
        },
        8: {
            title: "Um sistema mundial colaborativo",
            story: "Na Rota Inovação, o projeto mundial combina inteligência artificial e profissionais em uma rede responsável.",
            sceneLabel: "NÚCLEO GLOBAL",
            sceneTechnology: "SAÚDE COLABORATIVA"
        },
        9: {
            title: "O futuro inovador da NEXUS",
            story: "Na Rota Inovação, você entrega um projeto mundial acessível, validado e acompanhado por profissionais.",
            sceneLabel: "CONSELHO GLOBAL NEXUS",
            sceneTechnology: "INOVAÇÃO COLABORATIVA"
        }
    }
};


// ==========================================
// CONTROLE DAS TELAS
// ==========================================

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}

function startIntro() {
    resetGame();
    showScreen("intro");
}

function openPlayerSetup() {
    const input = document.getElementById("player-name");
    input.value = playerName;
    document.getElementById("player-error").textContent = "";
    showScreen("player");
    requestAnimationFrame(() => input.focus());
}

function resetGame() {
    clearTimeout(robotResponseTimer);
    clearTimeout(advanceTimer);
    robotResponseTimer = undefined;
    advanceTimer = undefined;
    document.querySelector(".robot").classList.remove("robot-happy", "robot-sad");

    currentQuestion = 0;
    answers = {};
    displayedOptions = {};
    currentSelection = null;
    totalErrors = 0;
    totalCorrect = 0;
    selectedBranch = "";
    document.getElementById("branch-choice").hidden = true;
    document.querySelectorAll("#branch-choice button").forEach(button => {
        button.disabled = false;
    });
}

function beginGame() {
    resetGame();

    showScreen("quiz");
    renderQuestion(false);
}

function submitPlayerName(event) {
    event.preventDefault();

    const input = document.getElementById("player-name");
    const error = document.getElementById("player-error");
    playerName = input.value.trim();

    if (playerName.length < 2) {
        error.textContent = "Digite um nome com pelo menos 2 caracteres.";
        input.focus();
        return;
    }

    error.textContent = "";
    document.getElementById("player-display").textContent =
        `JOGADOR/MÉDICO: ${playerName}`;
    beginGame();
}


// ==========================================
// EMBARALHAR ALTERNATIVAS
// ==========================================

function shuffle(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

function shuffleOptions(questionIndex, question) {
    const previousOptions = displayedOptions[questionIndex];
    let options = shuffle(question.options);

    if (
        previousOptions &&
        options.every((option, index) => option.id === previousOptions[index].id)
    ) {
        options = [...options.slice(1), options[0]];
    }

    return options;
}

function renderSceneArt(index) {
    document.getElementById("scene-art").innerHTML = questions[index].sceneArt;
}

function showCuriosity(index) {
    const curiosity = document.getElementById("scene-curiosity");
    document.getElementById("robot-tip").hidden = true;
    robotTipPinned = false;
    document.getElementById("scene-curiosity-text").textContent =
        questions[currentQuestion].curiosity[index];
    curiosity.hidden = false;
}

function hideCuriosity() {
    document.getElementById("scene-curiosity").hidden = true;
}

function hideScenePopups() {
    hideCuriosity();
    document.getElementById("robot-tip").hidden = true;
    robotTipPinned = false;
}


// ==========================================
// CALCULAR PONTUAÇÃO E ERROS
// ==========================================

function calculateStats(throughIndex = questions.length - 1) {
    totalCorrect = 0;
    totalErrors = 0;

    for (let i = 0; i <= throughIndex; i++) {
        const selectedId = answers[i];

        if (!selectedId) {
            continue;
        }

        const selected = questions[i].options.find(
            option => option.id === selectedId
        );

        if (selected && selected.correct) {
            totalCorrect++;
        } else if (selected) {
            totalErrors++;
        }
    }
}


// ==========================================
// MOSTRAR PERGUNTA
// ==========================================

function renderQuestion(revisit = false) {

    const baseQuestion = questions[currentQuestion];
    const branchQuestion = selectedBranch
        ? branchPhases[selectedBranch]?.[currentQuestion]
        : undefined;
    const question = branchQuestion
        ? { ...baseQuestion, ...branchQuestion }
        : baseQuestion;
    hideScenePopups();

    // Ao revisitar uma pergunta, as alternativas mudam de posição.
    if (!displayedOptions[currentQuestion] || revisit) {
        displayedOptions[currentQuestion] = shuffleOptions(currentQuestion, question);
    }

    const options = displayedOptions[currentQuestion];

    currentSelection = answers[currentQuestion] || null;

    document.getElementById("phase-title").textContent =
        `FASE ${String(currentQuestion + 1).padStart(2, "0")}`;

    document.getElementById("phase-number").textContent =
        `FASE ${currentQuestion + 1} / 10`;

    const choosingBranch = currentQuestion === 0 && !selectedBranch;
    document.getElementById("question-title").textContent = choosingBranch
        ? "Escolha o caminho da missão"
        : question.title;
    document.getElementById("question-story").textContent = choosingBranch
        ? "Sua escolha define a história a partir da próxima fase. Selecione uma rota para iniciar."
        : question.story;

    const scene = document.getElementById("mission-scene");
    const phase = String(currentQuestion + 1);
    const changingArea = scene.dataset.phase !== phase;
    scene.dataset.phase = phase;
    scene.setAttribute(
        "aria-label",
        `Área ${question.sceneLabel} do hospital tecnológico NEXUS. ${question.sceneTechnology}.`
    );
    document.getElementById("scene-label").textContent = question.sceneLabel;
    document.getElementById("travel-label").textContent = question.sceneLabel;
    document.getElementById("scene-technology").textContent = question.sceneTechnology;
    document.getElementById("scene-icon-primary").textContent = question.sceneIcons[0];
    document.getElementById("scene-icon-secondary").textContent = question.sceneIcons[1];
    document.getElementById("scene-icon-primary").setAttribute(
        "aria-label",
        `Curiosidade 1 sobre ${question.sceneLabel}`
    );
    document.getElementById("scene-icon-secondary").setAttribute(
        "aria-label",
        `Curiosidade 2 sobre ${question.sceneLabel}`
    );
    document.getElementById("scene-hologram").setAttribute(
        "aria-label",
        `Curiosidade sobre ${question.sceneTechnology}`
    );
    renderSceneArt(currentQuestion);

    if (changingArea) {
        scene.classList.remove("answer-correct", "answer-incorrect");
        scene.classList.remove("arriving");
        void scene.offsetWidth;
        scene.classList.add("arriving");
    }

    const progress = document.getElementById("progress");
    const progressPercent =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    progress.style.width = progressPercent;
    document.getElementById("progress-robot").style.left = progressPercent;
    progress.parentElement.setAttribute("aria-valuenow", currentQuestion + 1);

    calculateStats(currentQuestion);

    document.getElementById("score").textContent =
        `Acertos: ${totalCorrect}`;

    document.getElementById("mistakes").textContent =
        `Erros: ${totalErrors}/1`;

    const answerArea = document.getElementById("answers");

    answerArea.innerHTML = "";
    const branchChoice = document.getElementById("branch-choice");
    branchChoice.hidden = !choosingBranch;
    document.querySelectorAll("#branch-choice button").forEach(button => {
        button.disabled = false;
    });

    if (choosingBranch) {
        answerArea.hidden = true;
        document.getElementById("feedback").textContent = "";
        document.getElementById("feedback").className = "feedback";
        document.getElementById("back-btn").disabled = true;
        document.getElementById("next-btn").disabled = true;
        return;
    }

    answerArea.hidden = false;

    options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option.text}`;

        if (currentSelection === option.id) {
            button.classList.add("selected");
        }

        button.disabled = Boolean(currentSelection);
        button.onclick = () => selectAnswer(option.id);

        answerArea.appendChild(button);
    });

    document.getElementById("back-btn").disabled =
        currentQuestion === 0;

    document.getElementById("next-btn").disabled =
        !currentSelection;

    const feedback = document.getElementById("feedback");

    feedback.textContent = "";
    feedback.className = "feedback";

    if (currentSelection) {
        showFeedback(currentSelection);
    }
}


// ==========================================
// SELECIONAR ALTERNATIVA
// ==========================================

function selectAnswer(optionId) {
    if (answers[currentQuestion]) return;

    answers[currentQuestion] = optionId;

    calculateStats(currentQuestion);

    const robot = document.querySelector(".robot");
    const selectedOption = questions[currentQuestion].options.find(
        option => option.id === optionId
    );
    document.getElementById("mistakes").textContent =
        `Erros: ${totalErrors}/1`;
    const responseClass = selectedOption.correct ? "robot-happy" : "robot-sad";

    robot.classList.remove("robot-happy", "robot-sad");
    clearTimeout(robotResponseTimer);
    void robot.offsetWidth;
    robot.classList.add(responseClass);
    robotResponseTimer = setTimeout(() => {
        robot.classList.remove("robot-happy", "robot-sad");
        robotResponseTimer = undefined;
    }, 1000);
    showAnswerEffect(selectedOption.correct);

    if (!selectedOption.correct) {
        showGameOver();
        return;
    }

    renderQuestion(false);

    clearTimeout(advanceTimer);
    advanceTimer = setTimeout(() => {
        advanceTimer = undefined;
        nextQuestion();
    }, 1200);
}

function chooseBranch(branch) {
    if (currentQuestion !== 0 || selectedBranch || !branchPhases[branch]) return;

    selectedBranch = branch;
    document.getElementById("branch-choice").hidden = true;
    document.querySelectorAll("#branch-choice button").forEach(button => {
        button.disabled = true;
    });
    renderQuestion(false);
}

function showGameOver() {
    clearTimeout(advanceTimer);
    advanceTimer = undefined;
    document.getElementById("gameover-score").textContent =
        `Acertos até o momento: ${totalCorrect} / 10`;
    showScreen("gameover");
}

function showAnswerEffect(isCorrect) {
    const scene = document.getElementById("mission-scene");
    scene.classList.remove("answer-correct", "answer-incorrect");
    void scene.offsetWidth;
    scene.classList.add(isCorrect ? "answer-correct" : "answer-incorrect");
}

// ==========================================
// FEEDBACK DA RESPOSTA
// ==========================================

function showFeedback(optionId) {

    const question = questions[currentQuestion];

    const option = question.options.find(
        item => item.id === optionId
    );

    const feedback = document.getElementById("feedback");

    if (option.correct) {
        feedback.textContent = "✓ RESPOSTA CORRETA! " + option.feedback;
        feedback.className = "feedback good";
    } else {
        feedback.textContent = "✕ RESPOSTA INCORRETA! " + option.feedback;
        feedback.className = "feedback bad";
    }
}


// ==========================================
// VOLTAR UMA FASE
// ==========================================

function previousQuestion() {
    clearTimeout(advanceTimer);
    advanceTimer = undefined;

    if (currentQuestion > 0) {
        if (currentQuestion === 1) {
            selectedBranch = "";
        }
        currentQuestion--;

        renderQuestion(true);
    }
}


// ==========================================
// AVANÇAR UMA FASE
// ==========================================

function nextQuestion() {
    clearTimeout(advanceTimer);
    advanceTimer = undefined;

    if (!answers[currentQuestion]) return;

    calculateStats(currentQuestion);

    if (totalErrors > 0) {
        showGameOver();
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        renderQuestion(false);

    } else {

        calculateStats(questions.length - 1);

        showEnding();
    }
}


// ==========================================
// DEFINIR OS TRÊS FINAIS
// ==========================================

function showEnding() {

    calculateStats(questions.length - 1);

    const endingTitle = document.getElementById("ending-title");
    const endingText = document.getElementById("ending-text");
    const endingArt = document.getElementById("ending-art");

    if (totalCorrect >= 8) {

        // FINAL BOM
        endingTitle.textContent = "FINAL BOM: FUTURO PROMISSOR";
        endingArt.dataset.outcome = "good";

        endingText.textContent =
            "Suas decisões responsáveis transformaram a NEXUS. " +
            "A inteligência artificial passou a trabalhar em conjunto " +
            "com os profissionais de saúde. A privacidade foi protegida, " +
            "os hospitais ficaram mais eficientes e a tecnologia " +
            "se tornou acessível a milhares de pessoas. Você ajudou " +
            "a construir um futuro mais saudável e humano.";

    } else if (totalCorrect >= 5) {

        // FINAL MÉDIO
        endingTitle.textContent = "FINAL MÉDIO: UM FUTURO INCERTO";
        endingArt.dataset.outcome = "medium";

        endingText.textContent =
            "A NEXUS conseguiu avançar tecnologicamente, mas algumas " +
            "decisões causaram dificuldades. Parte da população recebeu " +
            "benefícios, enquanto outros enfrentaram problemas de acesso " +
            "e segurança. Você percebeu que a inovação precisa caminhar " +
            "junto com planejamento, ética e responsabilidade.";

    } else {

        // FINAL RUIM
        endingTitle.textContent = "FINAL RUIM: A QUEDA DA NEXUS";
        endingArt.dataset.outcome = "bad";

        endingText.textContent =
            "Suas decisões contribuíram para uma grave crise. " +
            "Falhas de segurança, desigualdade e utilização inadequada " +
            "da inteligência artificial prejudicaram a população. " +
            "A confiança na empresa foi perdida. A humanidade agora " +
            "precisa reconstruir seu sistema de saúde.";

    }

    let outcomeLabel = "FINAL RUIM";

    if (totalCorrect >= 8) {
        outcomeLabel = "FINAL BOM";
    } else if (totalCorrect >= 5) {
        outcomeLabel = "FINAL MÉDIO";
    }

    document.getElementById("final-score").textContent =
        `VOCÊ CONQUISTOU: ${outcomeLabel} — ${totalCorrect} / 10 ACERTOS`;

    document.getElementById("ending").classList.toggle(
        "good-ending",
        totalCorrect >= 8
    );
    showScreen("ending");
}


// ==========================================
// REINICIAR JOGO
// ==========================================

function restartGame() {

    currentQuestion = 0;
    answers = {};
    displayedOptions = {};
    currentSelection = null;
    totalErrors = 0;
    totalCorrect = 0;

    startIntro();
}


function initializeSceneInteractions() {
    document.getElementById("player-form").addEventListener("submit", submitPlayerName);

    document.querySelectorAll(".curiosity-trigger").forEach(trigger => {
        trigger.addEventListener("click", () => {
            showCuriosity(Number(trigger.dataset.curiosityIndex));
        });
    });

    document.getElementById("scene-curiosity-close").addEventListener("click", () => {
        hideCuriosity();
    });

    const robot = document.getElementById("mission-robot");
    const robotTip = document.getElementById("robot-tip");

    robot.addEventListener("pointerenter", () => {
        hideCuriosity();
        robotTip.hidden = false;
    });
    robot.addEventListener("pointerleave", () => {
        if (!robotTipPinned && document.activeElement !== robot) {
            robotTip.hidden = true;
        }
    });
    robot.addEventListener("focus", () => {
        hideCuriosity();
        robotTip.hidden = false;
    });
    robot.addEventListener("blur", () => {
        if (!robotTipPinned && !robot.matches(":hover")) {
            robotTip.hidden = true;
        }
    });
    robot.addEventListener("click", () => {
        robotTipPinned = !robotTipPinned;
        robotTip.hidden = !(
            robotTipPinned ||
            document.activeElement === robot ||
            robot.matches(":hover")
        );
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            hideScenePopups();
        }
    });

    document.addEventListener("click", event => {
        const target = event.target;

        if (!target.closest(".curiosity-trigger, #scene-curiosity")) {
            hideCuriosity();
        }

        if (!target.closest("#mission-robot")) {
            robotTipPinned = false;
            robotTip.hidden = true;
        }
    });
}

initializeSceneInteractions();
