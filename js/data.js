
// =============================================
// BASE DE DADOS DO CONCURSO PRO
// =============================================

const subjects = [

{
id: "gerais",
title: "Conhecimentos gerais",
category: "Conhecimentos gerais",
icon: "bi-globe",
topics: [
"Constituição da República de Angola",
"História de Angola",
"Geografia de Angola",
"Organização política e administrativa do Estado",
"Actualidade nacional e internacional",
"Cultura geral e cidadania",
"Símbolos nacionais: bandeira, insígnias e hino nacional",
"Datas históricas e feriados nacionais de Angola",
"Províncias, municípios e comunas de Angola",
"Recursos naturais e sectores da economia angolana",
"Organizações internacionais: ONU, UA, SADC e CPLP",
"Direitos humanos, participação cívica e responsabilidade social",
"Educação ambiental e desenvolvimento sustentável"
]
},

{
id: "administracao",
title: "Administração Pública e legislação",
category: "Administração Pública",
icon: "bi-bank",
topics: [
"Lei de Bases da Função Pública — Lei n.º 26/22",
"Recrutamento e selecção na Administração Pública",
"Direitos e deveres dos funcionários públicos",
"Regime disciplinar",
"Ética e deontologia profissional",
"Atendimento ao público",
"Procedimentos administrativos",
"Organização dos serviços públicos",
"Princípios da Administração Pública: legalidade, igualdade, imparcialidade e prossecução do interesse público",
"Hierarquia administrativa e distribuição de competências",
"Responsabilidade dos agentes e serviços públicos",
"Transparência, prestação de contas e combate à corrupção",
"Gestão documental, arquivo e circulação de expediente",
"Sigilo profissional e protecção de informação"
]
},

{
id: "superior",
title: "Ensino Superior em Angola",
category: "Ensino Superior",
icon: "bi-mortarboard",
topics: [
"Sistema de Ensino Superior angolano",
"Organização das instituições de Ensino Superior",
"MESCTI",
"INAGBE e INAAREES",
"Investigação científica",
"Avaliação e acreditação",
"Qualidade do ensino e melhoria contínua",
"Avaliação interna e avaliação externa",
"Indicadores de desempenho institucional",
"Acreditação de cursos e reconhecimento de estudos",
"Ética na investigação e integridade académica",
"Metodologia de investigação científica"
]
},

{
id: "portugues",
title: "Língua Portuguesa",
category: "Língua Portuguesa",
icon: "bi-translate",
topics: [
"Interpretação e compreensão de textos",
"Gramática e classes de palavras",
"Ortografia e acentuação",
"Concordância verbal e nominal",
"Regência verbal e nominal",
"Pontuação",
"Redacção administrativa",
"Ofício, requerimento, memorando, circular e relatório",
"Estrutura e linguagem dos documentos oficiais",
"Coesão, coerência e clareza textual",
"Uso correcto de pronomes, preposições e conjunções",
"Vícios de linguagem e ambiguidades",
"Comunicação formal presencial e escrita"
]
},

{
id: "logica",
title: "Raciocínio lógico e matemático",
category: "Raciocínio lógico",
icon: "bi-calculator",
topics: [
"Sequências numéricas",
"Lógica proposicional",
"Silogismos",
"Percentagens",
"Proporções",
"Regra de três",
"Interpretação de tabelas e gráficos",
"Resolução de problemas",
"Médias, medianas e leitura de indicadores simples",
"Juros simples e descontos percentuais",
"Equações do primeiro grau",
"Conversão de unidades e medidas",
"Problemas envolvendo tempo, distância e velocidade",
"Probabilidade elementar"
]
},

{
id: "informatica",
title: "Informática",
category: "Informática",
icon: "bi-pc-display",
topics: [
"Fundamentos de Informática",
"Hardware e arquitectura de computadores",
"Software e sistemas operativos",
"Windows e Linux",
"Redes de computadores",
"Internet e protocolos",
"Bases de dados e SQL",
"Algoritmos e lógica de programação",
"Linguagens de programação",
"Engenharia de software",
"Desenvolvimento Web",
"Cibersegurança",
"Sistemas de informação",
"Microsoft Office",
"Manutenção e suporte técnico",
"Diagnóstico de avarias de hardware e software",
"Manutenção preventiva e correctiva",
"Instalação e actualização de programas",
"Cópias de segurança e recuperação de dados",
"Gestão de utilizadores e permissões",
"Boas práticas de help desk e suporte ao utilizador",
"Virtualização e computação em nuvem",
"Noções de inteligência artificial e aprendizagem automática"
]
},

{
id: "extras",
title: "Ferramentas de aprendizagem",
category: "Provas",
icon: "bi-journal-check",
topics: [
"Biblioteca de materiais",
"Resumos de estudo",
"Glossário",
"Flashcards",
"Banco de perguntas",
"Preparação para concursos"
]
}

];


// =============================================
// BANCO DE QUESTÕES
// =============================================

const questions = [

{
subject: "informatica",
question: "Qual é a unidade mínima de informação digital?",
answers: ["Byte", "Bit", "Kilobyte", "Megabyte"],
correct: 1,
explanation: "O bit é a menor unidade de informação digital e pode assumir os valores 0 ou 1."
},

{
subject: "informatica",
question: "Qual componente executa instruções de um programa?",
answers: ["Monitor", "Teclado", "CPU", "Impressora"],
correct: 2,
explanation: "A CPU executa instruções e processa dados."
},

{
subject: "informatica",
question: "O que significa RAM?",
answers: ["Random Access Memory", "Read Access Machine", "Rapid Application Module", "Remote Access Memory"],
correct: 0,
explanation: "RAM significa Random Access Memory. É uma memória volátil utilizada durante a execução dos programas."
},

{
subject: "informatica",
question: "Qual destes é um sistema operativo?",
answers: ["HTML", "Linux", "SQL", "HTTP"],
correct: 1,
explanation: "Linux é uma família de sistemas operativos."
},

{
subject: "informatica",
question: "Qual protocolo é utilizado para navegação web segura?",
answers: ["FTP", "SMTP", "HTTPS", "POP3"],
correct: 2,
explanation: "HTTPS utiliza TLS para proteger a comunicação entre navegador e servidor."
},

{
subject: "informatica",
question: "Qual é a finalidade principal de uma base de dados?",
answers: ["Editar imagens", "Armazenar e organizar dados", "Reproduzir vídeos", "Controlar o teclado"],
correct: 1,
explanation: "Uma base de dados permite armazenar, organizar, consultar e gerir informação."
},

{
subject: "informatica",
question: "O que significa SQL?",
answers: ["Structured Query Language", "System Quick Language", "Software Quality Logic", "Secure Question List"],
correct: 0,
explanation: "SQL significa Structured Query Language."
},

{
subject: "informatica",
question: "Qual é a função de um firewall?",
answers: ["Aumentar a memória", "Controlar o tráfego de rede", "Editar documentos", "Criar apresentações"],
correct: 1,
explanation: "Um firewall aplica regras para controlar o tráfego de rede."
},

{
subject: "informatica",
question: "Qual destas extensões representa normalmente um documento PDF?",
answers: [".exe", ".jpg", ".pdf", ".mp3"],
correct: 2,
explanation: "PDF significa Portable Document Format."
},

{
subject: "informatica",
question: "O que é um algoritmo?",
answers: ["Um computador", "Uma sequência finita de instruções", "Um sistema operativo", "Um dispositivo de rede"],
correct: 1,
explanation: "Um algoritmo é uma sequência finita e organizada de passos para resolver um problema."
},

{
subject: "administracao",
question: "Qual é um princípio fundamental da Administração Pública?",
answers: ["Arbitrariedade", "Legalidade", "Favoritismo", "Imparcialidade selectiva"],
correct: 1,
explanation: "O princípio da legalidade exige que a Administração Pública actue conforme a Constituição e a lei."
},

{
subject: "administracao",
question: "O que caracteriza a ética profissional?",
answers: ["Interesse pessoal acima de tudo", "Conduta baseada em valores e deveres profissionais", "Ausência de responsabilidade", "Desrespeito pelas normas"],
correct: 1,
explanation: "A ética profissional orienta o comportamento responsável no exercício das funções."
},

{
subject: "administracao",
question: "O atendimento ao público deve ser caracterizado por:",
answers: ["Discriminação", "Respeito e cortesia", "Indiferença", "Falta de informação"],
correct: 1,
explanation: "O atendimento deve respeitar os cidadãos, com cortesia, imparcialidade e clareza."
},

{
subject: "logica",
question: "Qual é o próximo número da sequência: 2, 4, 6, 8, ...?",
answers: ["9", "10", "12", "14"],
correct: 1,
explanation: "A sequência aumenta de dois em dois."
},

{
subject: "logica",
question: "Quanto é 20% de 500?",
answers: ["50", "75", "100", "150"],
correct: 2,
explanation: "20/100 × 500 = 100."
},

{
subject: "logica",
question: "Se todos os A são B e todos os B são C, então:",
answers: ["Todos os A são C", "Nenhum A é C", "Todos os C são A", "Não existe relação"],
correct: 0,
explanation: "Pela transitividade, todos os elementos de A pertencem também a C."
},

{
subject: "portugues",
question: "Qual é o plural de cidadão?",
answers: ["Cidadões", "Cidadães", "Cidadãos", "Cidadans"],
correct: 2,
explanation: "O plural correcto é cidadãos."
},

{
subject: "portugues",
question: "Qual é a função principal de um adjectivo?",
answers: ["Indicar uma acção", "Caracterizar um nome", "Substituir uma preposição", "Ligar orações"],
correct: 1,
explanation: "O adjectivo atribui características ou qualidades ao substantivo."
},

{
subject: "gerais",
question: "Qual é a capital de Angola?",
answers: ["Lubango", "Benguela", "Luanda", "Huambo"],
correct: 2,
explanation: "Luanda é a capital da República de Angola."
},

{
subject: "gerais",
question: "Qual é o documento fundamental que estabelece a organização do Estado e os direitos fundamentais em Angola?",
answers: ["Código Comercial", "Constituição da República de Angola", "Regulamento escolar", "Código de Estrada"],
correct: 1,
explanation: "A Constituição da República de Angola é a lei fundamental do Estado."
},

{
subject: "informatica",
question: "Qual é a principal diferença entre memória RAM e armazenamento SSD?",
answers: ["A RAM é permanente e o SSD é volátil", "A RAM é volátil e o SSD conserva dados sem energia", "Ambos perdem os dados quando o computador desliga", "O SSD executa instruções no lugar da CPU"],
correct: 1,
explanation: "A RAM guarda temporariamente dados e instruções em utilização. O SSD é armazenamento não volátil, mantendo os ficheiros mesmo depois de desligar o computador."
},

{
subject: "informatica",
question: "Qual componente da CPU realiza operações aritméticas e lógicas?",
answers: ["Unidade de controlo", "Unidade Lógica e Aritmética (ULA)", "Disco rígido", "Fonte de alimentação"],
correct: 1,
explanation: "A ULA executa operações matemáticas, comparações e operações lógicas. A unidade de controlo coordena a execução das instruções."
},

{
subject: "informatica",
question: "O que é BIOS ou UEFI?",
answers: ["Um programa de edição de texto", "Firmware que inicializa e configura componentes antes do sistema operativo", "Um protocolo de correio electrónico", "Uma linguagem de programação"],
correct: 1,
explanation: "BIOS e UEFI são tipos de firmware responsáveis por inicializar o hardware e iniciar o processo de carregamento do sistema operativo."
},

{
subject: "informatica",
question: "Qual é a função de um endereço IP?",
answers: ["Identificar logicamente um dispositivo numa rede IP", "Aumentar a capacidade da RAM", "Encriptar automaticamente todos os ficheiros", "Substituir o endereço MAC em qualquer situação"],
correct: 0,
explanation: "O endereço IP identifica uma interface numa rede que utiliza o Protocolo Internet e permite encaminhar pacotes entre redes."
},

{
subject: "informatica",
question: "Qual serviço traduz nomes de domínio, como exemplo.com, em endereços IP?",
answers: ["DHCP", "DNS", "FTP", "SMTP"],
correct: 1,
explanation: "O DNS (Domain Name System) resolve nomes de domínio para os respectivos registos, incluindo endereços IP."
},

{
subject: "informatica",
question: "Qual é a finalidade do protocolo DHCP?",
answers: ["Atribuir automaticamente configurações de rede aos dispositivos", "Enviar páginas web", "Encriptar discos", "Criar bases de dados"],
correct: 0,
explanation: "O DHCP distribui automaticamente parâmetros de rede, como endereço IP, máscara, gateway e servidores DNS."
},

{
subject: "informatica",
question: "Numa base de dados relacional, para que serve uma chave primária?",
answers: ["Duplicar registos", "Identificar unicamente cada registo de uma tabela", "Apagar todas as tabelas", "Formatar os dados"],
correct: 1,
explanation: "A chave primária identifica de forma única cada linha de uma tabela e não deve conter valores nulos."
},

{
subject: "informatica",
question: "Qual comando SQL permite consultar dados de uma tabela?",
answers: ["DELETE", "SELECT", "DROP", "UPDATE"],
correct: 1,
explanation: "SELECT recupera dados de uma ou mais tabelas. WHERE pode filtrar os registos e ORDER BY ordenar os resultados."
},

{
subject: "informatica",
question: "Qual comando SQL altera valores já existentes numa tabela?",
answers: ["UPDATE", "CREATE", "SELECT", "GRANT"],
correct: 0,
explanation: "UPDATE modifica registos existentes. Deve ser usado com cuidado e, quando necessário, com uma cláusula WHERE para limitar os registos afectados."
},

{
subject: "informatica",
question: "O que é uma cópia de segurança (backup)?",
answers: ["Uma actualização do monitor", "Uma cópia dos dados para permitir recuperação em caso de perda", "Um tipo de vírus", "Uma limpeza da memória RAM"],
correct: 1,
explanation: "Backup é uma cópia de dados guardada separadamente para recuperação após falhas, eliminação acidental, corrupção ou incidentes de segurança."
},

{
subject: "informatica",
question: "Qual prática reduz o risco de phishing?",
answers: ["Abrir todos os anexos recebidos", "Verificar remetente e endereço do link antes de fornecer dados", "Partilhar palavras-passe por mensagem", "Desactivar o antivírus"],
correct: 1,
explanation: "Phishing procura enganar o utilizador para obter credenciais ou dados. É essencial verificar remetentes, domínios, links e pedidos inesperados."
},

{
subject: "informatica",
question: "O que significa autenticação de dois factores?",
answers: ["Usar duas contas de correio", "Confirmar a identidade com dois factores distintos", "Ter duas palavras-passe iguais", "Instalar dois sistemas operativos"],
correct: 1,
explanation: "A autenticação multifactor combina factores diferentes, como algo que se sabe (palavra-passe) e algo que se possui (código ou dispositivo)."
},

{
subject: "informatica",
question: "Qual é a função de um sistema de gestão de bases de dados (SGBD)?",
answers: ["Gerir armazenamento, consulta, integridade e acesso aos dados", "Substituir o processador", "Criar apenas imagens", "Controlar exclusivamente a impressora"],
correct: 0,
explanation: "Um SGBD permite definir, armazenar, consultar, actualizar e controlar o acesso a bases de dados."
},

{
subject: "informatica",
question: "Em programação, o que representa uma estrutura condicional?",
answers: ["Uma decisão baseada numa condição", "Uma repetição obrigatória", "Um ficheiro de imagem", "Uma ligação física de rede"],
correct: 0,
explanation: "Estruturas como if/else permitem executar caminhos diferentes de acordo com o resultado de uma condição lógica."
},

{
subject: "informatica",
question: "Qual é a finalidade de um ciclo de repetição?",
answers: ["Executar instruções repetidamente enquanto uma condição ou limite o permitir", "Apagar o sistema operativo", "Encriptar uma ligação", "Criar uma tabela automaticamente"],
correct: 0,
explanation: "Ciclos como for e while automatizam tarefas repetitivas. É importante definir uma condição de paragem para evitar ciclos infinitos."
},

{
subject: "informatica",
question: "O que significa HTML no desenvolvimento Web?",
answers: ["HyperText Markup Language", "High Transfer Machine Language", "Home Tool Management Logic", "Hyperlink Transfer Main Logic"],
correct: 0,
explanation: "HTML é uma linguagem de marcação utilizada para estruturar o conteúdo de páginas Web. CSS trata da apresentação e JavaScript do comportamento."
},

{
subject: "informatica",
question: "Qual é a função principal do CSS?",
answers: ["Gerir bases de dados", "Definir a apresentação visual de documentos HTML", "Substituir o servidor Web", "Executar consultas SQL"],
correct: 1,
explanation: "CSS controla aspectos visuais como cores, tipografia, espaçamento, disposição dos elementos e adaptação a diferentes ecrãs."
},

{
subject: "informatica",
question: "O que é engenharia de software?",
answers: ["Apenas escrever código rapidamente", "Aplicação de métodos e práticas para especificar, desenvolver, testar e manter software", "Montagem exclusiva de computadores", "Instalação de redes eléctricas"],
correct: 1,
explanation: "A engenharia de software aplica processos, técnicas e ferramentas ao ciclo de vida do software, procurando qualidade, manutenção e cumprimento de requisitos."
},

{
subject: "informatica",
question: "Qual é a diferença entre HTTP e HTTPS?",
answers: ["HTTPS acrescenta protecção criptográfica à comunicação através de TLS", "HTTP é sempre mais seguro", "HTTPS funciona apenas sem Internet", "Não existe qualquer diferença"],
correct: 0,
explanation: "HTTPS protege a comunicação HTTP com TLS, ajudando a garantir confidencialidade, integridade e autenticação do servidor."
},

{
subject: "informatica",
question: "Qual das opções é um exemplo de software de aplicação?",
answers: ["Firmware da placa-mãe", "LibreOffice Writer", "Controlador de memória", "Bootloader"],
correct: 1,
explanation: "LibreOffice Writer é uma aplicação utilizada para criar e editar documentos. Firmware e controladores pertencem ao software de sistema."
},

{
subject: "administracao",
question: "O princípio da igualdade na Administração Pública exige que:",
answers: ["Todos recebam sempre decisões idênticas, independentemente dos factos", "Situações equivalentes sejam tratadas sem discriminação injustificada", "Se favoreçam conhecidos", "Se ignorem os critérios legais"],
correct: 1,
explanation: "A igualdade exige tratamento imparcial e não discriminatório, considerando diferenças relevantes previstas na lei."
},

{
subject: "administracao",
question: "O que deve fazer um funcionário quando recebe uma ordem manifestamente ilegal?",
answers: ["Cumpri-la sem questionar", "Proceder de acordo com a lei e os mecanismos formais aplicáveis", "Apagar os registos", "Transferir a responsabilidade para o cidadão"],
correct: 1,
explanation: "O funcionário deve respeitar a legalidade e os procedimentos previstos no regime aplicável, não podendo presumir que uma ordem afasta a responsabilidade legal."
},

{
subject: "administracao",
question: "Qual é a finalidade do protocolo ou expediente administrativo?",
answers: ["Controlar a entrada, saída e circulação de documentos", "Substituir a lei", "Eliminar a necessidade de arquivo", "Impedir a comunicação entre serviços"],
correct: 0,
explanation: "O registo e controlo do expediente permitem acompanhar documentos, identificar datas, destinatários e responsabilidades, e facilitar a sua localização."
},

{
subject: "administracao",
question: "O sigilo profissional implica:",
answers: ["Divulgar dados de utentes a qualquer pessoa", "Proteger informação reservada conhecida no exercício das funções", "Guardar documentos pessoais em redes públicas", "Ocultar qualquer irregularidade às autoridades competentes"],
correct: 1,
explanation: "O dever de confidencialidade protege informação a que o funcionário tem acesso profissional, sem afastar os deveres legais de comunicação às entidades competentes."
},

{
subject: "administracao",
question: "Qual é uma característica de um atendimento público de qualidade?",
answers: ["Linguagem agressiva", "Escuta activa, clareza, respeito e orientação correcta", "Promessas sem fundamento", "Preferência por pessoas conhecidas"],
correct: 1,
explanation: "Um bom atendimento deve ser acessível, respeitoso, imparcial e orientado para resolver ou encaminhar correctamente a necessidade do cidadão."
},

{
subject: "administracao",
question: "O que é um procedimento administrativo?",
answers: ["Conjunto ordenado de actos destinados à formação de uma decisão administrativa", "Uma conversa informal sem registo", "Uma decisão exclusivamente privada", "Um sistema operativo"],
correct: 0,
explanation: "O procedimento administrativo organiza os actos e formalidades que conduzem à prática de uma decisão pela Administração, nos termos da lei."
},

{
subject: "administracao",
question: "A imparcialidade do funcionário público significa:",
answers: ["Decidir com base em amizades", "Actuar sem favorecimentos ou perseguições, considerando os factos e a lei", "Ignorar os cidadãos", "Dar prioridade a interesses particulares"],
correct: 1,
explanation: "A imparcialidade exige que interesses pessoais não influenciem o exercício das funções públicas."
},

{
subject: "administracao",
question: "Qual é a finalidade do arquivo administrativo?",
answers: ["Guardar documentos de forma organizada e recuperável", "Acumular papéis sem classificação", "Eliminar documentos sem autorização", "Impedir auditorias"],
correct: 0,
explanation: "O arquivo assegura organização, conservação, localização e consulta dos documentos, respeitando prazos e regras de acesso."
},

{
subject: "logica",
question: "Um produto custa 8 000 Kz e recebe um desconto de 15%. Qual é o preço final?",
answers: ["6 400 Kz", "6 800 Kz", "7 200 Kz", "7 600 Kz"],
correct: 1,
explanation: "15% de 8 000 = 1 200 Kz. Preço final: 8 000 - 1 200 = 6 800 Kz."
},

{
subject: "logica",
question: "Se 4 trabalhadores concluem uma tarefa em 6 dias, quantos dias levariam 8 trabalhadores, com produtividade igual?",
answers: ["2 dias", "3 dias", "6 dias", "12 dias"],
correct: 1,
explanation: "É uma proporcionalidade inversa: duplicando o número de trabalhadores, o tempo reduz-se para metade. 4 × 6 = 8 × 3."
},

{
subject: "logica",
question: "Qual é a média aritmética dos números 10, 12, 14 e 20?",
answers: ["12", "13", "14", "15"],
correct: 2,
explanation: "A média é a soma dos valores dividida pela quantidade: (10 + 12 + 14 + 20) / 4 = 56 / 4 = 14."
},

{
subject: "logica",
question: "Qual é o próximo termo da sequência 3, 6, 12, 24, ...?",
answers: ["30", "36", "42", "48"],
correct: 3,
explanation: "Cada termo é o dobro do anterior: 24 × 2 = 48."
},

{
subject: "logica",
question: "Se hoje é terça-feira, que dia será daqui a 10 dias?",
answers: ["Quinta-feira", "Sexta-feira", "Sábado", "Domingo"],
correct: 1,
explanation: "Dez dias correspondem a sete dias mais três. Três dias depois de terça-feira é sexta-feira."
},

{
subject: "logica",
question: "Uma equipa realizou 45 tarefas de um total de 60. Qual é a percentagem concluída?",
answers: ["60%", "65%", "75%", "80%"],
correct: 2,
explanation: "(45 / 60) × 100 = 75%. A equipa concluiu três quartos do total."
},

{
subject: "portugues",
question: "Na frase 'Os candidatos entregaram os documentos', qual é o sujeito?",
answers: ["Os candidatos", "Entregaram", "Os documentos", "Documentos"],
correct: 0,
explanation: "O sujeito é 'Os candidatos', pois é quem pratica a acção expressa pelo verbo entregar."
},

{
subject: "portugues",
question: "Qual frase apresenta concordância verbal correcta?",
answers: ["Haviam muitos candidatos", "Havia muitos candidatos", "Houveram uma reunião", "Existe muitas vagas"],
correct: 1,
explanation: "O verbo haver, com sentido de existir, é impessoal e permanece na terceira pessoa do singular: havia muitos candidatos."
},

{
subject: "portugues",
question: "Qual é o antónimo de 'imparcial'?",
answers: ["Justo", "Equilibrado", "Parcial", "Neutro"],
correct: 2,
explanation: "Imparcial significa que não favorece nenhuma das partes. O antónimo é parcial."
},

{
subject: "portugues",
question: "Qual sinal de pontuação deve encerrar uma pergunta directa?",
answers: ["Ponto final", "Ponto de interrogação", "Vírgula", "Ponto e vírgula"],
correct: 1,
explanation: "O ponto de interrogação assinala uma pergunta directa, como em 'Quando começa a prova?'."
},

{
subject: "gerais",
question: "Qual é a moeda oficial de Angola?",
answers: ["Euro", "Rand", "Kwanza", "Dólar"],
correct: 2,
explanation: "A moeda oficial de Angola é o kwanza, cujo código internacional é AOA."
},

{
subject: "gerais",
question: "Qual organização reúne países de língua oficial portuguesa?",
answers: ["SADC", "CPLP", "OPEP", "NATO"],
correct: 1,
explanation: "A Comunidade dos Países de Língua Portuguesa (CPLP) promove a cooperação entre os seus Estados-membros."
},

{
subject: "gerais",
question: "Qual é o principal documento jurídico de um Estado que consagra a sua organização e os direitos fundamentais?",
answers: ["Regulamento interno de uma empresa", "Constituição", "Factura", "Acta de reunião"],
correct: 1,
explanation: "A Constituição ocupa posição fundamental no ordenamento jurídico e estabelece a organização do Estado e os direitos fundamentais."
},

{
subject: "superior",
question: "Qual é uma finalidade central da avaliação e acreditação do Ensino Superior?",
answers: ["Impedir a investigação", "Promover e verificar a qualidade das instituições e dos cursos", "Substituir todos os docentes", "Eliminar os planos curriculares"],
correct: 1,
explanation: "A avaliação e acreditação procuram verificar padrões de qualidade e incentivar a melhoria contínua do ensino superior."
},

{
subject: "superior",
question: "O que caracteriza a investigação científica?",
answers: ["Opiniões sem verificação", "Processo sistemático de produção de conhecimento com métodos explícitos", "Repetição de rumores", "Recolha de dados sem objectivo"],
correct: 1,
explanation: "A investigação científica parte de problemas ou perguntas, utiliza métodos adequados, analisa evidências e apresenta resultados fundamentados."
},

{
subject: "informatica",
question: "Qual é a diferença principal entre um backup completo e um backup incremental?",
answers: ["O completo só copia ficheiros ocultos", "O incremental regista apenas alterações desde o último backup, reduzindo tempo e espaço", "O completo não pode ser restaurado", "Não há diferença prática"],
correct: 1,
explanation: "Backups incrementais poupam espaço e tempo diário, embora o restauro dependa da cadeia de backups anteriores."
},

{
subject: "informatica",
question: "Em manutenção e suporte técnico, o que significa aplicar o princípio do menor privilégio?",
answers: ["Dar acesso total a todos os utilizadores", "Conceder apenas as permissões estritamente necessárias para a função", "Desactivar contas de convidado apenas aos fins de semana", "Partilhar a conta de administrador com a equipa"],
correct: 1,
explanation: "O princípio do menor privilégio reduz o impacto de erros humanos ou compromissos de conta."
},

{
subject: "informatica",
question: "Em virtualização e computação em nuvem, o que é um hipervisor?",
answers: ["Um cabo de rede de alta velocidade", "Camada de software que cria e gere máquinas virtuais sobre hardware físico", "Um antivírus para navegadores", "Um protocolo de e-mail"],
correct: 1,
explanation: "O hipervisor abstrai e aloca CPU, memória, disco e rede para múltiplas máquinas virtuais."
},

{
subject: "informatica",
question: "Qual cláusula SQL é usada para filtrar grupos após uma agregação (como COUNT ou SUM)?",
answers: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
correct: 1,
explanation: "WHERE filtra linhas antes do agrupamento; HAVING filtra os resultados agregados do GROUP BY."
},

{
subject: "informatica",
question: "Qual é a diferença entre os códigos HTTP 401 e 403?",
answers: ["401 é erro de disco; 403 é timeout", "401 indica falha de autenticação; 403 indica falta de autorização para o recurso", "Ambos significam recurso não encontrado", "401 é redireccionamento; 403 é sucesso"],
correct: 1,
explanation: "401 exige identidade válida; 403 recusa o acesso mesmo quando o utilizador está autenticado."
},

{
subject: "administracao",
question: "Na gestão documental, o que distingue arquivo corrente de arquivo intermediário?",
answers: ["Não há diferença", "O corrente contém processos de uso frequente; o intermediário guarda documentos de consulta ocasional antes da destinação final", "O intermediário é exclusivamente digital", "O corrente elimina processos após 30 dias"],
correct: 1,
explanation: "O ciclo de vida documental organiza arquivos em corrente, intermediário e permanente (ou eliminação autorizada)."
},

{
subject: "administracao",
question: "O que significa delegação de competências na organização administrativa?",
answers: ["Transferência definitiva da titularidade de um órgão", "Faculdade de um órgão transferir o exercício de certos poderes a outro, nos limites da lei", "Dispensa de prestação de contas", "Criação de um serviço por despacho verbal"],
correct: 1,
explanation: "A delegação desconcentra decisões operacionais mantendo o enquadramento legal e a supervisão."
},

{
subject: "logica",
question: "Qual é a mediana do conjunto ordenado {4, 7, 9, 15, 22}?",
answers: ["7", "9", "12", "15"],
correct: 1,
explanation: "Em 5 valores ordenados, a mediana é o termo central (3.º elemento): 9."
},

{
subject: "logica",
question: "Qual é o juro simples de 10 000 Kz à taxa anual de 6% durante 2 anos?",
answers: ["600 Kz", "1 200 Kz", "1 800 Kz", "11 200 Kz"],
correct: 1,
explanation: "J = C × i × t = 10 000 × 0,06 × 2 = 1 200 Kz."
},

{
subject: "logica",
question: "Qual é a solução da equação 3x + 6 = 21?",
answers: ["3", "5", "7", "9"],
correct: 1,
explanation: "3x = 15 → x = 5."
},

{
subject: "portugues",
question: "Qual documento é mais adequado para comunicar formalmente entre órgãos ou instituições distintas?",
answers: ["Memorando", "Ofício", "Recibo", "Rascunho"],
correct: 1,
explanation: "O ofício é o instrumento padrão de correspondência oficial externa entre entidades."
},

{
subject: "portugues",
question: "Em 'O director informou os candidatos sobre o prazo', qual é a classificação regencial do verbo informar?",
answers: ["Intransitivo", "Transitivo directo e indirecto (alguém de/sobre algo)", "Impessoal", "Apenas pronominal"],
correct: 1,
explanation: "Exige complemento directo (os candidatos) e complemento preposicionado/indirecto (sobre o prazo)."
},

{
subject: "gerais",
question: "Em que continente se integra a SADC (Comunidade para o Desenvolvimento da África Austral)?",
answers: ["América do Sul", "África", "Europa", "Ásia"],
correct: 1,
explanation: "A SADC é uma organização regional africana de cooperação e integração económica."
},

{
subject: "superior",
question: "Qual é a diferença essencial entre avaliação interna e avaliação externa?",
answers: ["Não há diferença", "A interna é auto-avaliação institucional; a externa é feita por avaliadores ou entidades independentes", "A externa dispensa evidências", "A interna substitui a acreditação"],
correct: 1,
explanation: "Ambas se complementam para sustentar a qualidade institucional e a melhoria contínua."
},

/* --- NOVAS QUESTÕES ADICIONADAS --- */

{
subject: "informatica",
question: "Qual mecanismo protege palavras-passe armazenadas em bases de dados em caso de vazamento?",
answers: ["Compressão ZIP sem senha", "Hashing criptográfico com salt (ex.: Argon2 ou bcrypt)", "Ordenação alfabética dos utilizadores", "Ocultação do campo no formulário HTML"],
correct: 1,
explanation: "Senhas nunca devem ser guardadas em texto simples; o hashing com salt dificulta ataques de dicionário e rainbow tables."
},

{
subject: "informatica",
question: "Qual é a função de uma chave estrangeira (Foreign Key) numa base de dados relacional?",
answers: ["Apagar automaticamente toda a base de dados", "Estabelecer e garantir o relacionamento entre registos de duas tabelas", "Substituir o servidor DNS", "Aumentar a velocidade da placa gráfica"],
correct: 1,
explanation: "A chave estrangeira garante integridade referencial ligando um campo de uma tabela à chave primária de outra."
},

{
subject: "informatica",
question: "No modelo TCP/IP, qual é a diferença principal entre TCP e UDP?",
answers: ["TCP é orientado à conexão e garante entrega ordenada; UDP é mais rápido e não garante entrega", "UDP só funciona em redes locais", "TCP não pode ser usado na Internet", "Ambos são exclusivamente para envio de e-mails"],
correct: 0,
explanation: "TCP verifica pacotes e ordem (ex.: navegação web); UDP prioriza baixa latência (ex.: chamadas de voz e streaming)."
},

{
subject: "informatica",
question: "O que faz um servidor proxy reverso?",
answers: ["Edita imagens automaticamente", "Recebe pedidos dos clientes e encaminha-os para os servidores internos, aumentando segurança e desempenho", "Substitui o sistema operativo do cliente", "Cria cabos de rede virtuais"],
correct: 1,
explanation: "O proxy reverso ajuda no balanceamento de carga, cache, terminação TLS e ocultação da topologia interna."
},

{
subject: "informatica",
question: "O que significa a sigla VPN?",
answers: ["Virtual Public Network", "Virtual Private Network", "Verified Protocol Node", "Visual Process Navigator"],
correct: 1,
explanation: "Uma VPN cria um túnel encriptado sobre uma rede pública para proteger o tráfego e a privacidade."
},

{
subject: "informatica",
question: "Em controlo de versões com Git, qual comando envia os commits locais para o repositório remoto?",
answers: ["git pull", "git push", "git clone", "git init"],
correct: 1,
explanation: "git push publica as alterações locais confirmadas (commits) no repositório remoto configurado."
},

{
subject: "administracao",
question: "Qual é a função do dever de fundamentação num acto administrativo?",
answers: ["Permitir ao destinatário conhecer os motivos de facto e de direito da decisão", "Dispensar o cumprimento da lei", "Substituir a assinatura da autoridade competente", "Impedir qualquer reclamação ou recurso"],
correct: 0,
explanation: "A fundamentação assegura transparência, controlo de legalidade e permite o exercício do direito de defesa."
},

{
subject: "administracao",
question: "O que caracteriza um conflito de interesses no exercício de funções públicas?",
answers: ["Divergência técnica entre dois departamentos", "Situação em que um interesse privado pode comprometer a imparcialidade funcional", "Atraso pontual na entrega de um relatório", "Actualização de um organograma"],
correct: 1,
explanation: "O conflito de interesses exige declaração, impedimento ou escusa para proteger o interesse público."
},

{
subject: "administracao",
question: "O que significa o princípio da prossecução do interesse público?",
answers: ["A Administração deve priorizar sempre os fins de interesse colectivo definidos na lei", "Cada funcionário pode definir prioridades pessoais", "As decisões devem favorecer grupos específicos", "O interesse privado prevalece sobre a lei"],
correct: 0,
explanation: "Toda a actuação administrativa tem como finalidade principal satisfazer necessidades colectivas nos termos legais."
},

{
subject: "administracao",
question: "Na gestão pública, o que é eficiência administrativa?",
answers: ["Gastar todo o orçamento sem controlo", "Alcançar os objectivos propostos utilizando adequadamente os recursos disponíveis", "Aumentar a burocracia desnecessária", "Ignorar a qualidade do atendimento"],
correct: 1,
explanation: "Eficiência relaciona resultados alcançados com o uso racional de tempo, pessoal e recursos materiais."
},

{
subject: "administracao",
question: "Qual é a diferença entre administração directa e administração indirecta do Estado?",
answers: ["Não existe diferença", "A directa é exercida pelos órgãos centrais e locais do Estado; a indirecta por entidades com personalidade jurídica própria criadas para fins específicos", "A indirecta não presta contas ao Estado", "A directa é composta apenas por empresas privadas"],
correct: 1,
explanation: "Institutos públicos e empresas públicas integram a administração indirecta, sujeitos à tutela ou superintendência do Estado."
},

{
subject: "logica",
question: "Numa urna com 3 pastas azuis e 2 pastas vermelhas, qual é a probabilidade de retirar ao acaso uma pasta vermelha?",
answers: ["20%", "40%", "50%", "60%"],
correct: 1,
explanation: "Probabilidade = casos favoráveis / casos possíveis = 2 / 5 = 0,40 = 40%."
},

{
subject: "logica",
question: "Qual é a negação lógica da afirmação 'Todos os candidatos entregaram o comprovativo'?",
answers: ["Nenhum candidato entregou o comprovativo", "Pelo menos um candidato não entregou o comprovativo", "Todos os candidatos reprovaram", "Apenas metade dos candidatos entregou"],
correct: 1,
explanation: "A negação de 'Todo A é B' é 'Existe pelo menos um A que não é B'."
},

{
subject: "logica",
question: "Um salário de 100 000 Kz sofre um aumento de 10% e depois um desconto de 10%. Qual é o valor final?",
answers: ["100 000 Kz", "99 000 Kz", "101 000 Kz", "98 000 Kz"],
correct: 1,
explanation: "Com aumento de 10%: 110 000 Kz. Com desconto de 10% sobre 110 000 (-11 000): 99 000 Kz."
},

{
subject: "logica",
question: "Se A > B e B > C, qual afirmação é obrigatoriamente verdadeira?",
answers: ["C > A", "A > C", "A = C", "B > A"],
correct: 1,
explanation: "Pela propriedade transitiva das desigualdades, se A é maior que B e B é maior que C, então A é maior que C."
},

{
subject: "logica",
question: "Um automóvel percorre 180 km em 3 horas com velocidade constante. Qual é a velocidade média?",
answers: ["45 km/h", "50 km/h", "60 km/h", "75 km/h"],
correct: 2,
explanation: "Velocidade média = distância / tempo = 180 / 3 = 60 km/h."
},

{
subject: "portugues",
question: "Em qual frase o emprego da crase está correcto?",
answers: ["O processo foi enviado à direcção geral.", "A reunião começa à partir das 9h.", "Entregue o relatório à ela.", "Os avisos foram afixados à todos."],
correct: 0,
explanation: "Ocorre crase em 'à direcção' (preposição 'a' + artigo feminino 'a'). Não se usa crase antes de verbos, pronomes pessoais ou indefinidos como 'todos'."
},

{
subject: "portugues",
question: "Qual documento regista resumida e fielmente os factos e deliberações de uma reunião?",
answers: ["Circular", "Acta", "Declaração", "Edital"],
correct: 1,
explanation: "A acta é o registo oficial que documenta presenças, assuntos debatidos e deliberações de uma sessão."
},

{
subject: "portugues",
question: "Qual palavra está correctamente escrita quanto à acentuação gráfica?",
answers: ["Orgão", "Órgão", "Orgao", "Òrgão"],
correct: 1,
explanation: "Órgão é acentuada graficamente na penúltima sílaba (grave terminada em -ão)."
},

{
subject: "portugues",
question: "Qual é o sinónimo mais adequado para a palavra 'deferir' no contexto administrativo?",
answers: ["Rejeitar", "Conceder ou aprovar", "Arquivar sem análise", "Adiar indefinidamente"],
correct: 1,
explanation: "Deferir significa atender ou aprovar um pedido ou requerimento; o oposto é indeferir."
},

{
subject: "gerais",
question: "Quantas províncias compõem a divisão político-administrativa de Angola após a reorganização aprovada em 2024?",
answers: ["18", "20", "21", "24"],
correct: 2,
explanation: "A nova Divisão Político-Administrativa passou Angola de 18 para 21 províncias."
},

{
subject: "gerais",
question: "Qual é a capital da província da Huíla?",
answers: ["Moçâmedes", "Lubango", "Ondjiva", "Menongue"],
correct: 1,
explanation: "Lubango é a cidade capital da província da Huíla."
},

{
subject: "gerais",
question: "Qual órgão de soberania exerce o poder legislativo em Angola?",
answers: ["Tribunal Constitucional", "Assembleia Nacional", "Banco Nacional de Angola", "Provedor de Justiça"],
correct: 1,
explanation: "A Assembleia Nacional é o parlamento unicameral responsável pela aprovação das leis da República de Angola."
},

{
subject: "superior",
question: "Em investigação quantitativa, o que garante maior representatividade estatística de uma amostra?",
answers: ["Escolher apenas participantes mais próximos do investigador", "Selecção probabilística alinhada ao universo e margem de erro definida", "Excluir resultados contrários à hipótese inicial", "Aumentar o número de perguntas sem critério"],
correct: 1,
explanation: "A representatividade depende do método de amostragem e da redução de vieses, não apenas do tamanho bruto."
},

{
subject: "superior",
question: "O que constitui autoplágio na produção académica?",
answers: ["Citar um artigo clássico com referência completa", "Reutilizar texto ou dados próprios já publicados como se fossem inéditos, sem citação", "Traduzir um resumo com autorização e crédito", "Utilizar um gestor de referências bibliográficas"],
correct: 1,
explanation: "A integridade científica exige transparência na reutilização de trabalhos anteriores."
},

{
subject: "superior",
question: "Qual é a finalidade de uma revisão sistemática da literatura?",
answers: ["Reunir opiniões informais sobre um tema", "Identificar, avaliar e sintetizar de forma rigorosa e reprodutível os estudos relevantes sobre uma pergunta de investigação", "Substituir totalmente a análise estatística", "Copiar resumos sem critérios de inclusão"],
correct: 1,
explanation: "A revisão sistemática utiliza protocolos explícitos de pesquisa, selecção e avaliação de evidências."
},

{
subject: "superior",
question: "O que significa triangulação de métodos numa pesquisa científica?",
answers: ["Ignorar dados qualitativos", "Combinar diferentes fontes, métodos ou perspectivas para aumentar a validade e compreensão dos resultados", "Repetir o mesmo questionário três vezes ao mesmo indivíduo", "Reduzir o estudo a uma única variável"],
correct: 1,
explanation: "A triangulação reforça a credibilidade da investigação ao cruzar evidências complementares."
}

];


// =============================================
// FLASHCARDS
// =============================================

 const flashcards = [

{
question: "O que é um computador?",
answer: "Uma máquina electrónica capaz de receber, processar, armazenar e transmitir dados."
},

{
question: "O que é hardware?",
answer: "Conjunto dos componentes físicos de um sistema informático."
},

{
question: "O que é software?",
answer: "Conjunto de programas e instruções que orientam o funcionamento do computador."
},

{
question: "O que é um sistema operativo?",
answer: "Software responsável pela gestão dos recursos do computador e pela execução de aplicações."
},

{
question: "O que é uma rede informática?",
answer: "Conjunto de dispositivos interligados para partilhar dados e recursos."
},

{
question: "O que é uma base de dados?",
answer: "Colecção organizada de dados que permite armazenamento, consulta e gestão."
},

{
question: "O que é um algoritmo?",
answer: "Sequência finita e ordenada de passos para resolver um problema."
},

{
question: "O que é cibersegurança?",
answer: "Práticas e tecnologias destinadas a proteger sistemas, redes e dados."
},

{
question: "O que é Administração Pública?",
answer: "Conjunto de órgãos, serviços e agentes que exercem a actividade administrativa do Estado."
},

{
question: "O que é cidadania?",
answer: "Condição de pertença a uma comunidade política, associada a direitos e deveres."
},

{
question: "Qual é a diferença entre dado, informação e conhecimento?",
answer: "Dado é um registo bruto; informação é o dado organizado e contextualizado; conhecimento é a compreensão que permite interpretar e aplicar a informação."
},
{
question: "O que é uma motherboard?",
answer: "É a placa principal do computador, que interliga processador, memória, armazenamento, placas de expansão e outros componentes."
},
{
question: "O que é a ULA?",
answer: "A Unidade Lógica e Aritmética da CPU executa operações matemáticas e lógicas, como adição, comparação e operações booleanas."
},
{
question: "O que é memória cache?",
answer: "É uma memória de alta velocidade que guarda temporariamente dados e instruções frequentemente utilizados, reduzindo o tempo de acesso do processador."
},
{
question: "Qual é a diferença entre HDD e SSD?",
answer: "HDD utiliza discos magnéticos e partes mecânicas; SSD utiliza memória flash, normalmente oferecendo maior velocidade e menor latência."
},
{
question: "O que é um sistema de ficheiros?",
answer: "É o método utilizado pelo sistema operativo para organizar, identificar, armazenar e recuperar ficheiros e directórios num dispositivo."
},
{
question: "O que é uma rede LAN?",
answer: "Local Area Network: rede que interliga dispositivos numa área geográfica limitada, como uma casa, escritório, escola ou edifício."
},
{
question: "O que é uma WAN?",
answer: "Wide Area Network: rede que cobre grandes áreas geográficas e interliga redes locais. A Internet é o exemplo mais conhecido."
},
{
question: "O que é largura de banda?",
answer: "É a capacidade máxima de transmissão de dados de um canal de comunicação por unidade de tempo, normalmente expressa em bits por segundo."
},
{
question: "O que é latência numa rede?",
answer: "É o tempo que um pacote demora a percorrer o caminho entre origem e destino. Latência baixa é importante em chamadas e aplicações interactivas."
},
{
question: "O que é endereço MAC?",
answer: "É um identificador associado a uma interface de rede, utilizado sobretudo na comunicação dentro de redes locais."
},
{
question: "O que é DNS?",
answer: "Domain Name System: sistema distribuído que associa nomes de domínio a registos, incluindo endereços IP."
},
{
question: "O que é um servidor?",
answer: "É um sistema ou programa que disponibiliza serviços ou recursos a outros sistemas, chamados clientes, através de uma rede."
},
{
question: "O que é computação em nuvem?",
answer: "É o fornecimento de recursos informáticos, como armazenamento, servidores e aplicações, através da rede, normalmente sob procura."
},
{
question: "O que é virtualização?",
answer: "É a técnica que permite criar ambientes virtuais, como máquinas virtuais, sobre recursos físicos partilhados."
},
{
question: "O que é uma variável em programação?",
answer: "É um identificador associado a um espaço ou valor de dados que pode ser utilizado e, conforme a linguagem, alterado durante a execução."
},
{
question: "O que é uma estrutura de dados?",
answer: "É uma forma de organizar e armazenar dados para permitir operações eficientes, como pesquisa, inserção, remoção e ordenação."
},
{
question: "O que é uma API?",
answer: "Application Programming Interface: conjunto de regras e mecanismos que permite a comunicação e integração entre aplicações ou serviços."
},
{
question: "O que é HTML?",
answer: "É uma linguagem de marcação utilizada para estruturar elementos e conteúdos de páginas Web."
},
{
question: "O que é CSS?",
answer: "É uma linguagem de folhas de estilo utilizada para definir a apresentação visual de documentos HTML, incluindo cores, fontes e disposição."
},
{
question: "O que é JavaScript?",
answer: "É uma linguagem de programação muito utilizada para adicionar lógica, interactividade e comportamento dinâmico a aplicações Web."
},
{
question: "O que é uma chave estrangeira?",
answer: "É um campo ou conjunto de campos que estabelece uma relação com uma chave candidata, normalmente a chave primária de outra tabela, ajudando a manter a integridade referencial."
},
{
question: "O que é normalização de bases de dados?",
answer: "É o processo de organizar tabelas e relações para reduzir redundância e anomalias de inserção, actualização e eliminação."
},
{
question: "O que é SQL?",
answer: "Structured Query Language: linguagem utilizada para definir, consultar, inserir, actualizar e controlar dados em sistemas de bases de dados relacionais."
},
{
question: "O que é malware?",
answer: "É software malicioso concebido para comprometer dispositivos, executar acções não autorizadas, roubar dados ou interromper serviços."
},
{
question: "O que é ransomware?",
answer: "É um tipo de malware que bloqueia o acesso a dados ou sistemas, frequentemente através de encriptação, e exige pagamento para alegada recuperação."
},
{
question: "O que é phishing?",
answer: "É uma técnica de engenharia social que imita entidades legítimas para levar pessoas a revelar credenciais, dados financeiros ou outras informações."
},
{
question: "O que é encriptação?",
answer: "É a transformação de informação legível em texto cifrado através de um algoritmo e de uma chave, para proteger a confidencialidade."
},
{
question: "O que é autenticação?",
answer: "É o processo de verificar a identidade de um utilizador, dispositivo ou serviço antes de permitir determinado acesso."
},
{
question: "O que é autorização?",
answer: "É a determinação das acções e recursos que uma identidade autenticada tem permissão para utilizar."
},
{
question: "O que é backup incremental?",
answer: "É uma cópia de segurança que guarda as alterações realizadas desde a última cópia de segurança, completa ou incremental, conforme o método utilizado."
},
{
question: "O que é manutenção preventiva?",
answer: "É o conjunto de acções planeadas para reduzir a probabilidade de falhas, como limpeza, verificações, actualizações e monitorização."
},
{
question: "O que é manutenção correctiva?",
answer: "É a intervenção realizada depois de uma falha ser identificada, com o objectivo de reparar ou substituir o componente ou software afectado."
},
{
question: "O que significa princípio da legalidade?",
answer: "A Administração Pública deve actuar em conformidade com a Constituição, a lei e as competências legalmente atribuídas."
},
{
question: "O que significa imparcialidade no serviço público?",
answer: "Significa actuar sem favorecimento, perseguição ou influência indevida de interesses pessoais, avaliando os casos com objectividade."
},
{
question: "O que é ética profissional?",
answer: "É o conjunto de valores e princípios que orienta uma conduta responsável, honesta, competente e respeitosa no exercício de uma profissão."
},
{
question: "O que é uma Constituição?",
answer: "É a lei fundamental que estabelece a organização do Estado, os limites do poder público e os direitos, liberdades e garantias fundamentais."
},
{
question: "O que é uma percentagem?",
answer: "É uma razão expressa em relação a 100. Por exemplo, 25% corresponde a 25/100 ou 0,25."
},
{
question: "Como se calcula a média aritmética?",
answer: "Somam-se todos os valores e divide-se o resultado pela quantidade de valores."
},
{
question: "O que é uma proposição lógica?",
answer: "É uma afirmação declarativa à qual se pode atribuir um valor lógico: verdadeiro ou falso."
},
{
question: "O que é concordância verbal?",
answer: "É a relação de concordância entre o verbo e o sujeito em pessoa e número."
},
{
question: "O que é um ofício?",
answer: "É um documento formal de comunicação institucional utilizado entre serviços, entidades ou autoridades, seguindo uma estrutura administrativa."
},
{
question: "O que é investigação científica?",
answer: "É um processo sistemático e fundamentado de formulação de perguntas, recolha e análise de evidências e comunicação de resultados."
},
{
question: "O que são RPO e RTO em continuidade de negócio?",
answer: "RPO é a perda máxima admissível de dados (janela temporal do backup); RTO é o tempo máximo para restaurar o serviço."
},
{
question: "O que é um índice numa base de dados?",
answer: "Estrutura auxiliar que acelera consultas de leitura, com custo adicional em escritas e espaço em disco."
},
{
question: "O que é CORS no desenvolvimento Web?",
answer: "Mecanismo de segurança do navegador que controla pedidos HTTP entre origens diferentes."
},
{
question: "O que é SLA no suporte técnico?",
answer: "Acordo de nível de serviço que define tempos de resposta, resolução e disponibilidade."
},
{
question: "O que é um conflito de interesses no serviço público?",
answer: "Situação em que um interesse privado ou familiar pode comprometer — real, potencial ou aparentemente — a imparcialidade da decisão."
},

/* --- NOVOS FLASHCARDS ADICIONADOS --- */

{
question: "Qual é a diferença entre TCP e UDP?",
answer: "TCP é orientado à conexão e garante entrega ordenada dos pacotes; UDP é mais rápido e leve, sem garantia de entrega ou ordem."
},
{
question: "O que é um proxy reverso?",
answer: "Servidor intermediário que recebe pedidos de clientes e encaminha-os para servidores internos, ajudando em segurança, cache e balanceamento de carga."
},
{
question: "O que é uma VPN?",
answer: "Virtual Private Network: cria um túnel encriptado sobre uma rede pública para proteger a privacidade e a segurança do tráfego."
},
{
question: "O que é hashing com salt?",
answer: "Técnica que transforma uma palavra-passe num resumo irreversível, adicionando um valor aleatório único (salt) para impedir ataques de dicionário e rainbow tables."
},
{
question: "O que é Git?",
answer: "Sistema distribuído de controlo de versões que regista o histórico de alterações no código e facilita o trabalho colaborativo."
},
{
question: "O que é a Tríade CIA na segurança da informação?",
answer: "Confidencialidade (acesso apenas a autorizados), Integridade (dados não alterados indevidamente) e Disponibilidade (acesso quando necessário)."
},
{
question: "O que é um ataque DDoS?",
answer: "Distributed Denial of Service: ataque que sobrecarrega um servidor ou rede com tráfego de múltiplos dispositivos para o tornar indisponível."
},
{
question: "O que é REST numa API?",
answer: "Estilo arquitectural que utiliza métodos HTTP (GET, POST, PUT, DELETE) para gerir recursos identificados por URLs."
},
{
question: "Qual é a diferença entre HTTP 401 e HTTP 403?",
answer: "401 indica falha de autenticação (identidade não confirmada); 403 indica falta de autorização (identidade conhecida, mas sem permissão)."
},
{
question: "O que é um container (como Docker)?",
answer: "Unidade leve que empacota uma aplicação e as suas dependências, partilhando o kernel do sistema operativo anfitrião."
},
{
question: "O que é o dever de fundamentação de um acto administrativo?",
answer: "Obrigação de a Administração explicar os motivos de facto e de direito que justificam uma decisão, garantindo transparência e controlo."
},
{
question: "O que é o princípio da prossecução do interesse público?",
answer: "Exige que toda a actuação da Administração tenha como objectivo final a satisfação das necessidades colectivas nos termos da lei."
},
{
question: "O que é delegação de competências?",
answer: "Transferência temporária e legalmente prevista do exercício de certas competências de um órgão para outro, mantendo o enquadramento e supervisão."
},
{
question: "O que distingue arquivo corrente, intermediário e permanente?",
answer: "Corrente: uso frequente; intermediário: consulta ocasional à espera de destino final; permanente: guarda definitiva pelo valor histórico ou legal."
},
{
question: "Qual é a diferença entre eficiência e eficácia na gestão?",
answer: "Eficácia é atingir o objectivo proposto; eficiência é atingi-lo optimizando os recursos disponíveis (tempo, custo e esforço)."
},
{
question: "O que é uma acta?",
answer: "Documento oficial que regista de forma resumida e fiel as presenças, assuntos debatidos e deliberações de uma reunião ou sessão."
},
{
question: "O que é um memorando?",
answer: "Comunicação escrita interna e objectiva utilizada entre departamentos ou serviços de uma mesma instituição."
},
{
question: "O que significa deferir e indeferir um requerimento?",
answer: "Deferir significa aprovar ou atender ao pedido; indeferir significa recusar ou rejeitar o pedido."
},
{
question: "Quando ocorre a crase em português?",
answer: "Quando há fusão da preposição 'a' com o artigo definido feminino 'a' (ou com o 'a' inicial de pronomes demonstrativos como aquele/aquela)."
},
{
question: "O que é a mediana de um conjunto de dados?",
answer: "É o valor central quando os dados estão ordenados; se houver quantidade par de elementos, é a média dos dois valores centrais."
},
{
question: "Como se calcula o juro simples?",
answer: "Pela fórmula J = C × i × t, onde C é o capital inicial, i é a taxa de juro por período e t é o tempo."
},
{
question: "Qual é a negação lógica de 'Todos os A são B'?",
answer: "'Pelo menos um A não é B' (existe algum A que não pertence a B)."
},
{
question: "O que é a SADC?",
answer: "Comunidade para o Desenvolvimento da África Austral: organização regional africana focada na cooperação económica, integração e estabilidade."
},
{
question: "O que é a CPLP?",
answer: "Comunidade dos Países de Língua Portuguesa: organização internacional de cooperação entre os Estados de língua oficial portuguesa."
},
{
question: "O que é autoplágio na produção académica?",
answer: "Reutilização de textos ou dados próprios já publicados anteriormente como se fossem inéditos, sem a devida citação ou transparência."
},
{
question: "O que é uma revisão sistemática da literatura?",
answer: "Método rigoroso e reprodutível que identifica, avalia e sintetiza os estudos relevantes sobre uma pergunta específica de investigação."
},
{
question: "O que é triangulação de métodos em investigação?",
answer: "Uso combinado de diferentes fontes, métodos ou perspectivas para aumentar a validade e credibilidade dos resultados obtidos."
}

];

// =============================================
// CONTEÚDO DE APOIO
// =============================================

const topicGuides = {

"Fundamentos de Informática": {
duration: "25 min",
level: "Iniciante",
introduction: "A Informática estuda o tratamento automático, racional e seguro da informação através de sistemas computacionais, algoritmos e infraestruturas digitais. Em contextos institucionais e académicos, vai muito além da operação básica de um computador: envolve arquitectura, qualidade de dados, governança e impacto social.",
objectives: [
"Compreender o conceito amplo de Informática e sistemas de informação",
"Distinguir dado, informação, conhecimento e sabedoria operacional",
"Identificar os ciclos de vida da informação e áreas de aplicação",
"Reconhecer critérios de qualidade, integridade e ética digital"
],
sections: [
{
title: "Conceito e evolução da Informática",
text: "A Informática combina fundamentos matemáticos, engenharia e práticas operacionais para recolher, validar, processar, armazenar, proteger e transmitir informação.",
points: [
"Tratamento automático de dados com regras determinísticas ou probabilísticas.",
"Integração entre hardware, software, redes e procedimentos humanos.",
"Aplicação em saúde, finanças, educação, justiça, logística e administração pública.",
"Evolução de sistemas isolados para arquitecturas distribuídas, cloud e serviços digitais."
]
},
{
title: "Hierarquia: dados, informação e conhecimento",
text: "A transformação de registos brutos em decisões fiáveis exige contexto, validação e critério técnico.",
points: [
"Dados: registos isolados ou medições sem interpretação (ex.: '38.4', 'Luanda').",
"Informação: dados estruturados, verificados e contextualizados (ex.: temperatura acima do limiar clínico).",
"Conhecimento: modelos mentais, regras e experiência que permitem diagnosticar ou decidir.",
"Qualidade de dados: precisão, completude, actualidade, consistência e rastreabilidade."
]
},
{
title: "Ciclo de vida da informação e governança",
text: "Instituições maduras gerem a informação desde a captura até ao arquivamento ou eliminação auditada.",
points: [
"Recolha e validação na origem para evitar erro em cascata.",
"Armazenamento estruturado com controlo de versões e permissões.",
"Processamento e análise com auditoria de alterações.",
"Retenção, anonimização ou descarte conforme normas legais e técnicas."
]
}
],
example: "Um hospital centraliza registos de triagem, exames laboratoriais e prescrições num sistema de informação clínica.",
exampleSolution: "As leituras isoladas são dados. Ao cruzar paciente, horário, unidade de medida e histórico, geram informação clínica. A interpretação médica transforma essa informação em conduta terapêutica (conhecimento aplicado).",
summary: "Informática é o tratamento sistemático e automatizado da informação. A qualidade da decisão depende da integridade dos dados na origem e da governança de todo o ciclo de vida.",
pitfalls: [
"Confundir dados brutos com informação validada.",
"Reduzir Informática à utilização de pacotes de escritório.",
"Ignorar metadados, origem e data de actualização de um conjunto de dados.",
"Confundir suporte físico (hardware) com lógica executável (software)."
],
question: "Qual é a diferença prática entre dado e informação num sistema institucional?",
answer: "O dado é o registo bruto e isolado; a informação é o resultado da organização, validação e contextualização desse dado para apoiar compreensão ou decisão.",
examTip: "Domina exemplos concretos de dados, informação, metadados e falhas de integridade (ex.: lixo entra, lixo sai)."
},

"Hardware e arquitectura de computadores": {
duration: "30 min",
level: "Intermédio",
introduction: "A arquitectura de computadores descreve como componentes físicos (hardware) cooperam para executar instruções com desempenho, previsibilidade e eficiência energética. Compreender gargalos de CPU, memória, barramento e armazenamento é essencial para diagnóstico técnico e dimensionamento.",
objectives: [
"Identificar os subsistemas centrais e a sua interligação na placa-mãe",
"Compreender o ciclo de busca, descodificação e execução de instruções",
"Comparar a hierarquia de memória (registos, cache, RAM, armazenamento)",
"Diagnosticar gargalos e classificar dispositivos de E/S"
],
sections: [
{
title: "Processador e microarquitectura",
text: "A CPU executa o ciclo fetch-decode-execute, equilibrando frequência de relógio, paralelismo e latência de acesso.",
points: [
"Unidade de Controlo (UC): coordena sinais, temporização e fluxo de instruções.",
"Unidade Lógica e Aritmética (ULA): executa cálculos inteiros, comparações e operações booleanas.",
"Registos e contadores: armazenamento ultrarrápido interno (ex.: PC, acumuladores).",
"Núcleos, threads e pipelines: paralelismo ao nível de instruções e de tarefas."
]
},
{
title: "Hierarquia de memórias e armazenamento",
text: "Nenhuma memória reúne simultaneamente máxima velocidade, grande capacidade, baixo custo e persistência; por isso usam-se camadas.",
points: [
"Cache (L1/L2/L3): reduz a distância de velocidade entre CPU e RAM.",
"RAM (volátil): espaço de trabalho activo para sistema operativo e processos.",
"ROM / UEFI / NVRAM: firmware e parâmetros persistentes de arranque.",
"SSD (NVMe/SATA) e HDD: armazenamento não volátil com diferentes perfis de IOPS e latência."
]
},
{
title: "Barramentos, chipset e periféricos",
text: "A largura e o protocolo dos barramentos (como PCIe) determinam o caudal real entre subsistemas.",
points: [
"Entrada: teclados, ratos, scanners, leitores biométricos e sensores.",
"Saída: monitores, impressoras, plotters e actuadores.",
"Entrada e saída / híbridos: ecrãs táteis, interfaces de rede e unidades externas."
]
}
],
example: "Um posto de trabalho demora vários minutos a abrir planilhas grandes e alternar entre aplicações, mesmo com processador moderno.",
exampleSolution: "Verifica-se primeiro a utilização de RAM e paginação em disco: falta de RAM força troca contínua com o armazenamento, criando gargalo severo independentemente do clock da CPU.",
summary: "Desempenho resulta do equilíbrio entre CPU, hierarquia de memória, barramentos e I/O. RAM é volátil; SSD/HDD preservam dados; UEFI/BIOS preparam o arranque.",
pitfalls: [
"Avaliar processadores apenas pela frequência (GHz) ignorando núcleos e arquitectura.",
"Confundir memória volátil (RAM) com armazenamento persistente.",
"Ignorar o tipo de interface (ex.: NVMe vs. HDD) ao diagnosticar lentidão.",
"Confundir a CPU com toda a torre ou unidade de sistema."
],
question: "Por que motivo os computadores utilizam uma hierarquia de memórias em vez de apenas um tipo?",
answer: "Para conciliar velocidade extrema junto ao processador (registos e cache), capacidade de trabalho intermédia (RAM) e armazenamento persistente de maior volume e menor custo por gigabyte.",
examTip: "Relaciona sempre volatilidade, latência e função de cada camada (Cache, RAM, ROM/UEFI, SSD, HDD)."
},

"Software e sistemas operativos": {
duration: "25 min",
level: "Intermédio",
introduction: "O software divide-se em camadas que abstraem o hardware e viabilizam aplicações. O sistema operativo actua como árbitro de recursos, garantindo isolamento entre processos, segurança e interfaces estáveis.",
objectives: [
"Distinguir firmware, software de sistema, middleware e software de aplicação",
"Compreender gestão de processos, memória, sistemas de ficheiros e E/S",
"Avaliar modelos de licenciamento e impacto operacional",
"Identificar falhas típicas de compatibilidade e drivers"
],
sections: [
{
title: "Camadas de software e licenciamento",
text: "A classificação funcional ajuda a definir responsabilidades de manutenção, actualização e conformidade legal.",
points: [
"Software de sistema: núcleos (kernels), sistemas operativos, drivers e utilitários base.",
"Software de aplicação: suites de escritório, ERPs, navegadores e ferramentas setoriais.",
"Modelos de distribuição: proprietário, código aberto (open source), freeware e SaaS.",
"Controladores (drivers): traduzem chamadas genéricas do SO para hardware específico."
]
},
{
title: "Funções nucleares do sistema operativo",
text: "Sem o SO, cada aplicação teria de disputar directamente o hardware, causando conflitos e falhas críticas.",
points: [
"Escalonamento e gestão de processos/threads (estados, prioridades, bloqueios).",
"Gestão de memória virtual, paginação e protecção de espaços de endereçamento.",
"Sistemas de ficheiros, permissões, metadados e journaling.",
"Gestão de E/S, interrupções e filas de impressão/rede."
]
},
{
title: "Estabilidade, actualizações e observabilidade",
text: "Manter um SO íntegro exige planeamento de patches, testes de regressão e monitorização.",
points: [
"Separação entre modo kernel e modo utilizador para conter falhas.",
"Actualizações de segurança versus janelas de manutenção em produção.",
"Logs de sistema e métricas de CPU, memória e disco para diagnóstico."
]
}
],
example: "Uma impressora de rede deixa de responder após uma actualização de sistema num departamento.",
exampleSolution: "Confirma-se conectividade de rede, fila de impressão e compatibilidade/versão do driver; reverter ou actualizar o controlador isoladamente costuma resolver sem reinstalar o SO.",
summary: "O sistema operativo abstrai o hardware e governa processos, memória, ficheiros e dispositivos, permitindo que aplicações coexistam com segurança.",
pitfalls: [
"Confundir sistema operativo com suíte de escritório ou navegador.",
"Tratar Linux como uma única aplicação em vez de família de sistemas baseada em kernel.",
"Aplicar patches críticos sem backup ou plano de contingência."
],
question: "Qual é o papel da memória virtual num sistema operativo moderno?",
answer: "Isolar o espaço de endereçamento de cada processo e gerir páginas entre RAM e armazenamento secundário, aumentando segurança e capacidade efectiva de trabalho.",
examTip: "Diferencia claramente modo kernel, driver, processo, ficheiro e aplicação."
},

"Windows e Linux": {
duration: "32 min",
level: "Intermédio",
introduction: "Windows e Linux dominam ambientes distintos — com forte presença corporativa e de desktop no Windows, e liderança em servidores, infraestruturas cloud, redes e automação no Linux. Em equipas técnicas e concursos, saber operar ambos com critério de segurança é decisivo.",
objectives: [
"Distinguir arquitectura, licenciamento e ecossistema de Windows e Linux",
"Executar operações de ficheiros, processos, serviços e permissões",
"Utilizar a linha de comandos com segurança e rastreabilidade",
"Aplicar princípios de hardening, actualizações e backup"
],
sections: [
{
title: "Windows em ambiente profissional",
text: "O Windows oferece administração centralizada madura, forte integração corporativa e ferramentas gráficas consolidadas.",
points: [
"Explorador de Ficheiros, NTFS/ReFS e ACLs (listas de controlo de acesso).",
"Gestor de Tarefas, Monitor de Recursos e Visualizador de Eventos.",
"Direcção de serviços, contas locais/domínio e políticas de segurança.",
"Windows Update e anéis de implantação para reduzir interrupções."
]
},
{
title: "Linux: kernel, distribuições e administração",
text: "O kernel Linux fornece os serviços base; as distribuições definem formato de pacotes, sistema de init e políticas padrão.",
points: [
"Famílias e exemplos: Debian/Ubuntu, RHEL/Rocky/Fedora, openSUSE.",
"Hierarquia de diretórios (/etc, /var, /home, /tmp, /opt) e sistemas de ficheiros (ext4, XFS).",
"Gestores de pacotes (apt, dnf, pacman) com verificação de assinaturas.",
"Permissões POSIX (rwx para dono, grupo e outros) e escalonamento controlado (sudo)."
]
},
{
title: "CLI, automação e boas práticas operacionais",
text: "A linha de comandos acelera auditorias e scripts, mas amplia o impacto de erros de digitação.",
points: [
"Navegação e inspecção: pwd, ls -la, cd, cat/less, grep.",
"Manipulação: mkdir -p, cp, mv, rm (evitar curingas amplos sem pré-visualização).",
"Diagnóstico: df -h (espaço), free -h (memória), systemctl/journalctl (serviços e logs).",
"Princípio do menor privilégio: evitar sessões contínuas como root ou Administrador."
]
}
],
example: "Um técnico precisa identificar por que um serviço web parou e verificar se há falta de espaço em disco num servidor Ubuntu.",
exampleSolution: "Executa df -h para checar partições, consulta systemctl status e journalctl -u <servico> para ler o erro exacto, e só então reinicia o serviço ou limpa ficheiros temporários autorizados.",
summary: "Windows e Linux exigem disciplina semelhante: permissões mínimas, actualizações testadas, leitura de logs e backups verificados. O CLI no Linux amplia precisão e automação.",
pitfalls: [
"Confundir o kernel Linux com uma distribuição específica.",
"Executar comandos destrutivos com sudo sem validar o caminho actual.",
"Apagar diretórios em /var ou /etc para 'libertar espaço' sem diagnóstico.",
"Assumir compatibilidade binária directa entre executáveis .exe e Linux."
],
question: "Por que se recomenda usar sudo em vez de operar continuamente como conta root no Linux?",
answer: "Para limitar privilégios administrativos apenas a comandos específicos, reduzir o risco de erros irreversíveis e manter auditoria individualizada das acções.",
examTip: "Domina permissões rwx, comandos básicos de diagnóstico (df, free, systemctl) e diferença entre kernel e distribuição."
},

"Redes de computadores": {
duration: "35 min",
level: "Intermédio",
introduction: "Redes de computadores sustentam serviços críticos, colaboração e acesso a dados. Compreender segmentação, comutação, encaminhamento e protocolos de transporte permite isolar falhas entre camada física, enlace, rede e aplicação.",
objectives: [
"Classificar redes por alcance, topologia e função de segmentação",
"Diferenciar equipamentos de camada 1, 2 e 3 e serviços essenciais",
"Interpretar endereçamento IP, máscaras, gateways e resolução de nomes",
"Aplicar controlos básicos de perímetro e diagnóstico de conectividade"
],
sections: [
{
title: "Escopo, topologias e segmentação",
text: "Segmentar redes reduz domínios de colisão e broadcast, melhora desempenho e limita propagação de incidentes.",
points: [
"PAN: alcance pessoal imediato (ex.: periféricos próximos).",
"LAN: rede local (escritório, campus, residência).",
"MAN: interligação metropolitana.",
"WAN e Internet: enlaces de longa distância e interconexão global."
]
},
{
title: "Equipamentos e papéis na rede",
text: "Cada dispositivo opera num escopo distinto; trocá-los gera falhas de desenho.",
points: [
"Switch: interliga hosts numa LAN e comuta quadros por endereço MAC.",
"Router: interliga redes distintas e encaminha pacotes por IP e tabelas de rotas.",
"Access Point (AP): ponte sem fios para a LAN, sujeita a políticas de cifragem.",
"Modem/ONT: conversão de sinal para o meio de acesso do fornecedor.",
"Firewall: filtra tráfego por interfaces, endereços, portas, protocolos ou contexto."
]
},
{
title: "Endereçamento, transporte e serviços",
text: "A comunicação fim a fim combina identidade lógica, transporte adequado e serviços de configuração.",
points: [
"IP (IPv4/IPv6): identificação lógica e encaminhamento entre sub-redes.",
"MAC: identificação física/de enlace no segmento local.",
"TCP: entrega confiável, controle de fluxo e ordenação.",
"UDP: baixa latência e sobrecarga reduzida (voz, vídeo em tempo real, consultas leves).",
"DHCP: entrega automática de IP, máscara, gateway e DNS.",
"DNS: mapeamento hierárquico entre nomes de domínio e registos de rede."
]
}
],
example: "Numa filial, os computadores recebem IP automático, mas não conseguem aceder a portais externos nem resolver nomes.",
exampleSolution: "Testa-se conectividade local ao gateway (ping/ARP), verifica-se se o DHCP entregou máscara e rota padrão, e testa-se resolução DNS vs. acesso directo por IP para isolar se a falha é de rota, firewall ou DNS.",
summary: "Switches operam na LAN por MAC; routers encaminham entre redes por IP; DHCP configura clientes; DNS traduz nomes; TCP e UDP atendem requisitos distintos de transporte.",
pitfalls: [
"Confundir router doméstico multifunção com um switch puro.",
"Tratar IP e MAC como intercambiáveis.",
"Assumir que Wi-Fi funcional equivale a conectividade Internet.",
"Ignorar máscara de sub-rede e gateway padrão ao diagnosticar falhas."
],
question: "Qual a diferença funcional entre um endereço MAC e um endereço IP?",
answer: "O endereço MAC identifica a interface no segmento de enlace local (LAN), enquanto o endereço IP identifica logicamente o host para encaminhamento entre redes.",
examTip: "Treina cenários de diagnóstico: 'tenho IP local, mas não abro sites' aponta frequentemente para gateway, rota ou DNS."
},

"Internet e protocolos": {
duration: "28 min",
level: "Intermédio",
introduction: "A Internet é o ecossistema global de redes comutadas por pacotes; a Web é apenas um dos seus serviços. Compreender URLs, TLS, DNS e protocolos de correio ajuda a prevenir fraudes e falhas de integração.",
objectives: [
"Distinguir infraestrutura de Internet, serviços e World Wide Web",
"Mapear protocolos de aplicação às suas funções e garantias de segurança",
"Decompor URLs, certificados TLS e mecanismos de autenticação de domínio",
"Avaliar limites de segurança da navegação moderna"
],
sections: [
{
title: "Internet, Web e serviços de rede",
text: "Navegadores interpretam recursos Web, mas a Internet suporta e-mail, transferência de ficheiros, VPNs, APIs e telemetria.",
points: [
"Internet: rede global baseada em IP e sistemas autónomos.",
"Web: hipertexto, aplicações e APIs transportadas sobre HTTP/HTTPS.",
"Cliente e servidor: troca de requisições e respostas com estados ou tokens."
]
},
{
title: "Protocolos essenciais e cifragem",
text: "Protocolos legados sem cifragem expõem credenciais e conteúdos em redes intermediárias.",
points: [
"HTTP/HTTPS: transporte Web; HTTPS adiciona confidencialidade, integridade e autenticação via TLS.",
"SMTP: submissão e transporte de correio electrónico.",
"IMAP e POP3: sincronização ou recuperação de caixas de correio.",
"DNS: resolução de nomes (com extensões de segurança como DNSSEC/DoH/DoT em cenários suportados)."
]
},
{
title: "Anatomia de URL, certificados e confiança",
text: "A validação criptográfica confirma a posse do domínio no momento da ligação, não a idoneidade moral do emissor.",
points: [
"Esquema (https), domínio/subdomínio, porta, caminho e query string.",
"Certificados TLS emitidos por autoridades confiáveis e cadeias de validação.",
"Riscos de typosquatting, redireccionamentos abertos e domínios parecidos."
]
}
],
example: "Um portal solicita credenciais num endereço com cadeado activo, mas com um subdomínio incomum semelhante ao órgão oficial.",
exampleSolution: "O cadeado indica apenas canal cifrado com o servidor actual, não autenticidade institucional. Deve-se encerrar a sessão e aceder pelo marcador ou portal oficial verificado.",
summary: "Internet é a rede; Web é um serviço. HTTPS protege o canal com TLS; DNS traduz nomes; e a segurança do utilizador exige verificação rigorosa de domínio e origem.",
pitfalls: [
"Confundir navegador (ex.: Chrome/Firefox) com motor de busca.",
"Interpretar HTTPS como prova de legitimidade de um site de phishing.",
"Transmitir dados sensíveis em canais sem cifragem ou em redes abertas sem protecção."
],
question: "O que garante exactamente uma ligação HTTPS válida num navegador?",
answer: "Cifra o tráfego em trânsito, ajuda a detectar alterações no conteúdo e autentica que o canal foi estabelecido com o titular do certificado correspondente ao domínio.",
examTip: "Foca em diferença Internet vs. Web, funções de SMTP/IMAP/POP3 e limites reais do certificado TLS."
},

"Bases de dados e SQL": {
duration: "35 min",
level: "Intermédio",
introduction: "Bases de dados garantem persistência estruturada, consultas eficientes e consistência concorrente. Em sistemas relacionais, o desenho do esquema e o controlo transaccional evitam duplicações, órfãos e corrupção.",
objectives: [
"Modelar entidades, atributos, chaves e relacionamentos (1:1, 1:N, N:M)",
"Escrever e auditar consultas SQL de leitura, escrita e agregação",
"Aplicar restrições de integridade e princípios transaccionais (ACID)",
"Planejar índices, backups e recuperação pontual"
],
sections: [
{
title: "Modelação relacional e normalização",
text: "Separar entidades e relacionamentos reduz redundância e anomalias de inserção, actualização e eliminação.",
points: [
"Tabelas, colunas (domínio/tipo) e linhas (registos).",
"Chave primária (PK): unicidade e não nulidade de cada registo.",
"Chave estrangeira (FK): integridade referencial entre tabelas.",
"Normalização progressiva (1FN, 2FN, 3FN) equilibrada com necessidades de leitura."
]
},
{
title: "SQL: DDL, DML, filtragem e agregação",
text: "Consultas precisas exigem clareza sobre ordem de avaliação, filtros e impacto em linhas.",
points: [
"DDL: CREATE TABLE, ALTER TABLE, DROP (estruturas).",
"DML: SELECT, INSERT, UPDATE, DELETE (dados).",
"WHERE filtra linhas antes de agrupar; GROUP BY agrega; HAVING filtra grupos.",
"JOINs combinam tabelas conforme chaves e cardinalidade."
]
},
{
title: "Transacções, índices e continuidade",
text: "Concorrência sem controlo gera leituras sujas ou perdas de actualização; backups sem teste não garantem recuperação.",
points: [
"Restrições: NOT NULL, UNIQUE, CHECK, FOREIGN KEY.",
"Transacções (atomicidade, consistência, isolamento, durabilidade).",
"Índices aceleram leituras seletivas, mas aumentam custo de escrita e armazenamento.",
"Backups lógicos/físicos, segregação de acessos e princípio do menor privilégio."
]
}
],
example: "Uma operação de transferência interna deve debitar uma conta e creditar outra sem deixar o sistema num estado intermédio.",
exampleSolution: "Ambas as instruções UPDATE devem correr dentro da mesma transacção: se a segunda falhar, executa-se ROLLBACK para preservar o saldo total.",
summary: "Modelação correcta, chaves, restrições e transacções sustentam a integridade. Em SQL, separa-se sempre o escopo de WHERE (linhas) e HAVING (grupos).",
pitfalls: [
"Executar UPDATE ou DELETE sem cláusula WHERE ou fora de transacção de teste.",
"Usar WHERE em vez de HAVING para filtrar funções de agregação.",
"Criar índices em todas as colunas sem medir impacto em escritas."
],
question: "Qual é a diferença entre WHERE e HAVING em SQL?",
answer: "WHERE filtra registos individuais antes do agrupamento, enquanto HAVING filtra os resultados agregados após o GROUP BY.",
examTip: "Revise PK vs. FK, integridade referencial, transacções e comandos destrutivos com WHERE."
},

"Algoritmos e lógica de programação": {
duration: "32 min",
level: "Intermédio",
introduction: "Algoritmos traduzem problemas em procedimentos verificáveis. Dominar decomposição, condições, ciclos, complexidade básica e testes reduz bugs lógicos que passam na compilação.",
objectives: [
"Especificar entradas, saídas, pré-condições e critérios de paragem",
"Utilizar estruturas sequenciais, condicionais, iterativas e modulares",
"Avaliar correção com testes de fronteira e casos inválidos",
"Evitar armadilhas clássicas como ciclos infinitos e divisão por zero"
],
sections: [
{
title: "Especificação e representação",
text: "Antes de codificar, o algoritmo deve ser inequívoco quanto a tipos, arredondamentos e casos excepcionais.",
points: [
"Pseudocódigo e fluxogramas para alinhar lógica com requisitos.",
"Definição explícita de entradas válidas, limites e mensagens de erro.",
"Decomposição em funções pequenas com responsabilidade única."
]
},
{
title: "Dados, operadores e precedência",
text: "Diferenças de tipo (inteiro vs. vírgula flutuante) e precedência de operadores alteram resultados silenciosamente.",
points: [
"Tipos primitivos: inteiro, real, caractere/cadeia, booleano.",
"Operadores aritméticos, relacionais e lógicos (E, OU, NÃO) com uso de parênteses.",
"Avaliação de curto-circuito e validação de divisores não nulos."
]
},
{
title: "Fluxo de execução e verificação",
text: "A correção demonstra-se com testes de mesa e casos extremos, não apenas com exemplos felizes.",
points: [
"Condicionais (se/senão, escolha) com cobertura de todos os ramos.",
"Laços (para, enquanto) com invariante e condição de terminação garantida.",
"Testes de fronteira: zero, negativos, listas vazias e valores máximos."
]
}
],
example: "Calcular a média de uma lista de pontuações de candidatos e classificar o resultado.",
exampleSolution: "Valida-se se a lista não está vazia (evitando divisão por zero), acumula-se a soma, divide-se pela contagem e aplica-se a regra de aprovação definida no edital.",
summary: "Um bom algoritmo é finito, determinístico na sua especificação e verificável. Condições de paragem e validação de entradas previnem falhas críticas.",
pitfalls: [
"Esquecer actualização da variável de controlo em ciclos while.",
"Dividir por zero ou aceitar entradas vazias sem tratamento.",
"Confiar em parênteses implícitos em expressões lógicas complexas."
],
question: "O que torna um ciclo de repetição propenso a um ciclo infinito?",
answer: "A ausência de progresso em direcção à condição de paragem ou uma condição lógica que permanece sempre verdadeira durante a execução.",
examTip: "Faz sempre teste de mesa com valores no limite (0, 1, limite mínimo de aprovação e entrada inválida)."
},

"Cibersegurança": {
duration: "32 min",
level: "Intermédio",
introduction: "Cibersegurança é gestão contínua de risco num ambiente onde atacantes exploram tanto vulnerabilidades técnicas quanto rotinas humanas. Defesa em profundidade combina controlos preventivos, detecção, resposta e recuperação.",
objectives: [
"Aplicar a tríade CIA e conceitos de ameaça, vulnerabilidade, risco e impacto",
"Reconhecer vetores de ataque (phishing, malware, ransomware, engenharia social)",
"Implementar controlos de identidade, segmentação e actualização",
"Executar resposta inicial e recuperação pós-incidente"
],
sections: [
{
title: "Fundamentos e gestão de risco",
text: "Segurança absoluta não existe; o objectivo é reduzir a probabilidade e o impacto a níveis aceitáveis.",
points: [
"Confidencialidade, integridade e disponibilidade como eixos centrais.",
"Diferença entre vulnerabilidade (falha), ameaça (potencial agressor) e risco (probabilidade × impacto).",
"Defesa em profundidade: múltiplas camadas independentes de controlo."
]
},
{
title: "Vetores de ataque e engenharia social",
text: "Muitas intrusões começam por credenciais comprometidas ou confiança indevida, não por exploits complexos.",
points: [
"Phishing e spear-phishing com pretextos de urgência ou autoridade.",
"Malware, trojans e ransomware com tentativa de atingir backups ligados.",
"Fugas de dados por configuração inadequada, partilha pública ou dispositivos perdidos."
]
},
{
title: "Controlos, resposta e continuidade",
text: "A recuperação rápida depende de preparação prévia, não de improviso durante o incidente.",
points: [
"Gestão de identidades: senhas únicas longas, MFA resistente e menor privilégio.",
"Gestão de vulnerabilidades: inventário de activos e correcções priorizadas.",
"Backups isolados/imutáveis (ex.: regra 3-2-1 adaptada) e testes periódicos de restauro.",
"Notificação imediata, isolamento do host e preservação de evidências."
]
}
],
example: "Uma estação de trabalho exibe alerta de encriptação repentina de ficheiros partilhados.",
exampleSolution: "Isola-se imediatamente o equipamento da rede (sem desligar sem critério se houver necessidade forense, conforme plano), revogam-se credenciais expostas, alerta-se a equipa de segurança e restaura-se a partir de backup limpo.",
summary: "Defesa em profundidade, MFA, menor privilégio e backups testados reduzem o impacto de incidentes. A resposta rápida limita o contágio lateral.",
pitfalls: [
"Reutilizar senhas entre contas pessoais e institucionais.",
"Manter backups sempre montados e acessíveis pela mesma conta comprometida.",
"Atrasar o reporte de um incidente por receio de sanção."
],
question: "Como a autenticação multifactor (MFA) reduz o impacto de um vazamento de palavra-passe?",
answer: "Exige um segundo factor independente (como código efémero ou chave física), impedindo que a posse isolada da senha baste para concluir o acesso.",
examTip: "Distingue autenticação (quem és) de autorização (o que podes fazer), e MFA de backup."
},

"Microsoft Office": {
duration: "25 min",
level: "Iniciante",
introduction: "Suites de produtividade (como Microsoft Office e alternativas equivalentes) são o padrão operacional de secretariado, análise e relato. O domínio de estruturas, fórmulas e rastreabilidade evita erros dispendiosos em relatórios e concursos.",
objectives: [
"Estruturar documentos longos com estilos, sumários e referências consistentes",
"Construir folhas de cálculo auditáveis com fórmulas, validação e gráficos",
"Conceber apresentações executivas claras e acessíveis",
"Gerir versões, exportação e privacidade de metadados"
],
sections: [
{
title: "Processamento de texto profissional",
text: "Formatação manual repetitiva gera inconsistências; estilos e secções garantem uniformidade.",
points: [
"Estilos de título, corpo e citações para navegação e índices automáticos.",
"Quebras de secção para cabeçalhos, rodapés e numeração diferenciados.",
"Revisão linguística, controlo de alterações e exportação em PDF."
]
},
{
title: "Folhas de cálculo e auditoria de dados",
text: "Planilhas devem separar entradas brutas, parâmetros, cálculos e resumos visuais.",
points: [
"Fórmulas dinâmicas (=SOMA/SUM, =MÉDIA/AVERAGE, =SE/IF) em vez de valores fixos.",
"Validação de dados, formatação condicional e filtros estruturados.",
"Gráficos adequados ao tipo de variável, com eixos e unidades explícitas."
]
},
{
title: "Apresentações e comunicação visual",
text: "O diapositivo apoia a fala; não deve ser um relatório colado em tamanho reduzido.",
points: [
"Uma ideia central por diapositivo, hierarquia tipográfica e contraste suficiente.",
"Tabelas enxutas e gráficos sem efeitos decorativos que distorçam escalas.",
"Verificação prévia em ecrã e exportação de segurança."
]
}
],
example: "Um departamento consolida despesas trimestrais de 12 unidades para apresentar ao conselho.",
exampleSolution: "Padroniza-se um modelo com validação de moeda/datas, calcula-se totais e médias por fórmula, valida-se soma de controlo e exporta-se o resumo em PDF para distribuição.",
summary: "Estilos no texto, fórmulas auditáveis na planilha e síntese visual na apresentação elevam a fiabilidade administrativa.",
pitfalls: [
"Sobrescrever células calculadas com números digitados à mão.",
"Usar espaços ou enters múltiplos em vez de tabulações, estilos e quebras.",
"Partilhar ficheiros com comentários ou metadados sensíveis não revistos."
],
question: "Qual é a vantagem de usar Estilos em vez de formatar cada título manualmente no Word?",
answer: "Garante consistência visual em todo o documento, permite actualizar a aparência globalmente e viabiliza sumários e navegação automáticos.",
examTip: "Atenção à correspondência de nomes de funções entre idiomas (PT/EN) e ao uso de referências absolutas/relativas."
},

"Administração Pública e Ética": {
duration: "30 min",
level: "Intermédio",
introduction: "A Administração Pública materializa a acção do Estado na prestação de serviços e execução de políticas. O domínio dos princípios constitucionais e administrativos, do procedimento e da ética é base indispensável em concursos e funções públicas.",
objectives: [
"Identificar princípios nucleares da actuação administrativa",
"Compreender procedimento, acto administrativo, delegação e expediente",
"Reconhecer deveres funcionais, sigilo e prevenção de conflitos de interesses",
"Aplicar critérios de atendimento público orientado ao cidadão"
],
sections: [
{
title: "Princípios estruturantes",
text: "A discricionariedade técnica não é arbítrio: todo o poder público está vinculado à lei e ao fim.",
points: [
"Legalidade: conformidade com a Constituição, leis e competências atribuídas.",
"Prossecução do interesse público: subordinação a fins colectivos.",
"Igualdade, imparcialidade e justiça: tratamento objectivo sem favoritismos.",
"Transparência, fundamentação e boa-fé na relação com os administrados."
]
},
{
title: "Procedimento, competências e gestão documental",
text: "Rastreabilidade documental sustenta auditorias, prazos legais e responsabilização.",
points: [
"Procedimento administrativo: sequência ordenada de actos até à decisão.",
"Delegação de competências: transferência delimitada do exercício, mantendo supervisão.",
"Protocolo, ofício, memorando e acta conforme o destinatário e finalidade.",
"Ciclo documental: arquivos corrente, intermediário e permanente."
]
},
{
title: "Ética, integridade e atendimento",
text: "A confiança institucional depende da conduta quotidiana dos agentes.",
points: [
"Sigilo profissional sem encobrimento de ilícitos perante autoridades competentes.",
"Declaração de impedimentos/suspeições em conflitos de interesses reais ou aparentes.",
"Atendimento claro, cortês, acessível e com encaminhamento correcto."
]
}
],
example: "Um agente recebe um processo de licenciamento de um familiar próximo.",
exampleSolution: "Deve declarar o conflito de interesses e abster-se de decidir ou instruir o mérito conforme os mecanismos legais aplicáveis, garantindo imparcialidade e validade do acto.",
summary: "A Administração Pública actua sob legalidade, interesse público e imparcialidade. Procedimento, arquivo e integridade protegem o cidadão e a instituição.",
pitfalls: [
"Tratar ordem manifestamente ilegal como isenção de responsabilidade.",
"Confundir delegação de competências com perda total de tutela ou controlo.",
"Descartar documentos sem tabela de temporalidade e autorização."
],
question: "O que significa actuar com imparcialidade na Administração Pública?",
answer: "Avaliar factos e aplicar a lei de forma objectiva, sem favorecimentos, perseguições ou influência de interesses pessoais ou familiares.",
examTip: "Associa cada princípio a um caso prático de decisão, licenciamento ou atendimento."
},

"História de Angola": {
duration: "30 min",
level: "Intermédio",
introduction: "Compreender a História de Angola exige articular dinâmicas pré-coloniais, impacto colonial, resistências, luta de libertação, independência e reconstrução institucional. Em provas, a cronologia exacta e a distinção entre processos são fundamentais.",
objectives: [
"Enquadrar formações políticas e transformações anteriores à independência",
"Situar o processo de descolonização e o 11 de Novembro de 1975",
"Compreender marcos da paz e da construção do Estado contemporâneo",
"Evitar confusões cronológicas e conceptuais em questões objectivas"
],
sections: [
{
title: "Sociedades, reinos e impacto colonial",
text: "Antes da consolidação das fronteiras modernas, existiam estruturas políticas e redes comerciais complexas.",
points: [
"Reinos e entidades históricas como Kongo, Ndongo e Matamba.",
"Transformações provocadas pelo comércio atlântico e pela expansão colonial.",
"Resistências africanas e reconfigurações sociais e territoriais."
]
},
{
title: "Nacionalismo, libertação e independência",
text: "A independência resultou de processos internos de mobilização e de conjunturas regionais e internacionais.",
points: [
"Movimentos nacionalistas e múltiplas frentes de resistência anticolonial.",
"11 de Novembro de 1975: proclamação da independência nacional.",
"Desafios iniciais de soberania, administração e estruturação institucional."
]
},
{
title: "Paz, reconstrução e consolidação",
text: "A estabilidade institucional abre espaço para reformas administrativas, infraestruturas e políticas públicas.",
points: [
"Período de conflito armado e esforços diplomáticos de pacificação.",
"4 de Abril de 2002: marco da paz e reconciliação nacional.",
"Reconstrução económica, descentralização e modernização de serviços."
]
}
],
example: "Uma questão contrapõe a data da independência à do encerramento do ciclo de guerra civil.",
exampleSolution: "11 de Novembro de 1975 marca a independência; 4 de Abril de 2002 assinala o marco da paz. Confundi-las é um erro recorrente em exames.",
summary: "Estudar História de Angola por eixos (pré-colonial, independência, paz e reconstrução) facilita causalidade e precisão cronológica.",
pitfalls: [
"Trocar 11 de Novembro de 1975 por 4 de Abril de 2002.",
"Decorar datas isoladas sem compreender causas estruturais.",
"Misturar designações institucionais de períodos distintos."
],
question: "Qual é o significado histórico do 4 de Abril de 2002 para Angola?",
answer: "Assinala o marco do processo de paz e reconciliação nacional, encerrando o ciclo prolongado de conflito armado e abrindo a fase de reconstrução.",
examTip: "Elabora um quadro comparativo com datas-chave, actores e consequências."
},

"Geografia de Angola": {
duration: "26 min",
level: "Intermédio",
introduction: "A Geografia de Angola relaciona posição estratégica, diversidade biofísica, recursos naturais, corredores logísticos e organização político-administrativa. A leitura espacial ajuda a interpretar assimetrias regionais e planeamento público.",
objectives: [
"Situar Angola na África Austral e identificar fronteiras e litoral",
"Relacionar relevo, clima, hidrografia e recursos naturais",
"Compreender dinâmicas económicas, logísticas e demográficas",
"Acompanhar a organização político-administrativa em vigor"
],
sections: [
{
title: "Posição geográfica e fronteiras",
text: "A fachada atlântica e as fronteiras terrestres conferem a Angola papel relevante na conectividade regional.",
points: [
"Costa ocidental banhada pelo oceano Atlântico.",
"Fronteiras com República do Congo e RDC (norte/nordeste), Zâmbia (leste) e Namíbia (sul).",
"Província de Cabinda separada do restante território continental pela faixa da RDC."
]
},
{
title: "Domínios naturais e recursos",
text: "Variações de altitude, latitude e correntes marítimas criam contrastes climáticos e de cobertura vegetal.",
points: [
"Planalto Central e zonas de transição para o litoral e interior.",
"Bacias hidrográficas relevantes para abastecimento, irrigação e energia.",
"Recursos energéticos, minerais, pesqueiros, florestais e potencial agrícola."
]
},
{
title: "Economia espacial e administração",
text: "A distribuição populacional reflecte história urbana, acessibilidades e concentração de serviços.",
points: [
"Corredores de transporte e portos como vetores de integração regional.",
"Organização político-administrativa (21 províncias após a reorganização aprovada em 2024).",
"Desafios de ordenamento do território, saneamento e coesão provincial."
]
}
],
example: "Uma prova associa o potencial logístico de Angola à ligação entre o litoral atlântico e países do interior.",
exampleSolution: "Infraestruturas portuárias e ferroviárias permitem escoar produção e integrar cadeias regionais da África Austral, exigindo manutenção e coordenação aduaneira.",
summary: "Geografia de Angola une território, recursos e organização administrativa. Conferir sempre a divisão territorial vigente evita respostas desactualizadas.",
pitfalls: [
"Ignorar a descontinuidade territorial de Cabinda.",
"Usar contagens antigas de províncias sem verificar actualizações legais.",
"Separar economia de geografia física e infraestruturas."
],
question: "Que países fazem fronteira terrestre com Angola?",
answer: "República do Congo, República Democrática do Congo, Zâmbia e Namíbia.",
examTip: "Pratica leitura de mapas com pontos cardeais, bacias hidrográficas e corredores logísticos."
},

"Constituição da República de Angola": {
duration: "32 min",
level: "Intermédio",
introduction: "A Constituição da República de Angola (CRA) é a norma suprema do ordenamento jurídico nacional. Define a forma de Estado, os direitos e garantias fundamentais, a separação e interdependência de órgãos e os limites do poder público.",
objectives: [
"Compreender a supremacia constitucional e a hierarquia das normas",
"Identificar direitos, liberdades e garantias fundamentais e deveres",
"Distinguir as funções dos órgãos de soberania",
"Aplicar o raciocínio constitucional a situações práticas de cidadania"
],
sections: [
{
title: "Supremacia e princípios fundamentais",
text: "Toda a legislação ordinária e acto administrativo devem conformar-se à Constituição.",
points: [
"Soberania, unidade nacional, Estado de Direito e dignidade da pessoa humana.",
"Protecção de direitos fundamentais e mecanismos de fiscalização da constitucionalidade.",
"Vinculação de entidades públicas e privadas aos preceitos constitucionais."
]
},
{
title: "Organização do poder e órgãos de soberania",
text: "A repartição de competências previne abusos e assegura controlos recíprocos.",
points: [
"Função executiva (Presidente da República e Executivo).",
"Função legislativa (Assembleia Nacional).",
"Função jurisdicional (Tribunais, incluindo fiscalização constitucional).",
"Órgãos de apoio e controlo previstos no texto constitucional."
]
},
{
title: "Direitos, deveres e garantias",
text: "Direitos proclamados ganham eficácia através de garantias processuais e institucionais.",
points: [
"Direitos civis, políticos, económicos, sociais e culturais.",
"Deveres cívicos e limites legítimos em estados de excepção previstos na lei.",
"Acesso à justiça, devido processo e tutela administrativa."
]
}
],
example: "Um regulamento interno pretende restringir um direito fundamental sem base legal ou constitucional.",
exampleSolution: "Pela supremacia da Constituição e reserva de lei, restrições a direitos fundamentais exigem fundamento expresso, proporcionalidade e observância dos limites constitucionais.",
summary: "A CRA estrutura o Estado, consagra direitos e delimita competências. Em provas, prioriza-se a leitura directa do texto oficial vigente.",
pitfalls: [
"Equiparar regulamentos ou decretos simples à Constituição.",
"Atribuir competências legislativas ou judiciais indistintamente a qualquer órgão.",
"Citar artigos ou alterações de memória sem conferência."
],
question: "O que significa a supremacia da Constituição num Estado de Direito?",
answer: "Que a Constituição ocupa o topo da ordem jurídica, condicionando a validade das leis, regulamentos e actos de todos os poderes públicos.",
examTip: "Trabalha sempre com a distinção entre titularidade, competência e controlo entre órgãos."
},

"Ensino Superior em Angola": {
duration: "30 min",
level: "Intermédio",
introduction: "O Ensino Superior forma profissionais de elevada qualificação e produz ciência articulada às necessidades do país. Em avaliações, concursos e candidaturas a bolsas, domina-se tanto a arquitectura institucional quanto o rigor metodológico e ético.",
objectives: [
"Compreender as missões de ensino, investigação e extensão universitária",
"Distinguir avaliação interna, avaliação externa e acreditação",
"Estruturar problemas, métodos e evidências na investigação científica",
"Aplicar integridade académica, citação e prevenção de plágio"
],
sections: [
{
title: "Missão institucional e garantia de qualidade",
text: "A qualidade académica depende de currículos actualizados, corpo docente, infraestruturas e cultura de autoavaliação.",
points: [
"Articulação entre docência, investigação aplicada e extensão comunitária.",
"Avaliação interna (autoavaliação diagnóstica) vs. avaliação externa (pareceres independentes).",
"Acreditação como verificação formal de conformidade e melhoria contínua."
]
},
{
title: "Metodologia e desenho de pesquisa",
text: "Investigação científica exige pergunta clara, método coerente com o objecto e transparência de limitações.",
points: [
"Problema, objectivos, revisão de literatura e hipótese/questão de partida.",
"Abordagens quantitativas, qualitativas e mistas (incluindo triangulação).",
"Amostragem, instrumentos de recolha, validade e reprodutibilidade."
]
},
{
title: "Ética, citação e comunicação académica",
text: "Credibilidade científica constrói-se com rastreabilidade de fontes e honestidade intelectual.",
points: [
"Citação correcta, paráfrase fiel e gestão sistemática de referências.",
"Prevenção de plágio, autoplágio, fabricação ou omissão selectiva de dados.",
"Defesa argumentativa baseada em evidências e revisão por pares."
]
}
],
example: "Um estudante reutiliza trechos extensos de um trabalho anterior submetido noutra disciplina sem referência.",
exampleSolution: "Configura autoplágio ou falta de transparência académica; a prática correcta exige declarar reutilização prévia, resumir ou citar formalmente e respeitar as normas da instituição.",
summary: "Ensino Superior une qualidade institucional e rigor científico. Avaliação interna e externa complementam-se, e a integridade sustenta toda a produção.",
pitfalls: [
"Tratar revisão de literatura como mera colagem de resumos.",
"Confundir tamanho de amostra com representatividade estatística.",
"Ignorar critérios de ética e consentimento em estudos com pessoas."
],
question: "Como se complementam a avaliação interna e a avaliação externa no Ensino Superior?",
answer: "A avaliação interna promove diagnóstico contínuo e cultura institucional de melhoria; a avaliação externa oferece verificação independente e comparabilidade de padrões.",
examTip: "Domina vocabulário de metodologia (variáveis, viés, triangulação, revisão sistemática) e integridade."
},

"Língua Portuguesa e Redacção Oficial": {
duration: "28 min",
level: "Intermédio",
introduction: "A clareza linguística é ferramenta técnica tanto em provas como na administração. Dominar concordância, regência, pontuação e géneros oficiais reduz ambiguidades e reforça autoridade institucional.",
objectives: [
"Aplicar concordância verbal e nominal em construções frequentes",
"Resolver casos de regência e ocorrência de crase com critério",
"Selecionar o género documental adequado (ofício, memorando, acta, relatório)",
"Revisar textos para coesão, concisão e objectividade"
],
sections: [
{
title: "Gramática aplicada a exames e textos",
text: "Decisões normativas dependem da função sintáctica do termo, não apenas da sonoridade.",
points: [
"Concordância verbal: atenção a verbos impessoais (como haver no sentido de existir) e sujeitos compostos.",
"Regência e crase: fusão de preposição 'a' com artigo/pronome feminino; evitar crase antes de verbos ou pronomes pessoais.",
"Pontuação: evitar separar sujeito e predicado por vírgula isolada; usar interrogação em perguntas directas."
]
},
{
title: "Redacção oficial e correspondência",
text: "Cada documento administrativo cumpre um circuito e um grau de formalidade.",
points: [
"Ofício: comunicação formal externa entre órgãos ou instituições distintas.",
"Memorando: comunicação interna, directa e objectiva entre unidades.",
"Acta: registo fiel de presenças, debates e deliberações de reunião.",
"Despacho e parecer: fundamentação e decisão técnica ou hierárquica."
]
},
{
title: "Coesão, clareza e revisão",
text: "Frases curtas, conectores exactos e voz activa (quando apropriada) facilitam leitura e auditoria.",
points: [
"Substituir circunlóquios por verbos precisos.",
"Verificar referentes de pronomes para evitar ambiguidade.",
"Conferir datas, números, siglas e ortografia antes da emissão."
]
}
],
example: "Um serviço precisa comunicar formalmente a outro órgão a alteração de um calendário de provas.",
exampleSolution: "Emite-se um ofício numerado e datado, com assunto objectivo, fundamentação sucinta e assinatura da entidade competente.",
summary: "Redacção eficaz une norma gramatical e adequação documental. Sintaxe clara evita litígios e interpretações divergentes.",
pitfalls: [
"Flexionar no plural o verbo haver impessoal ('haviam muitos candidatos').",
"Colocar crase antes de expressões como 'a partir de' ou pronomes rectos.",
"Usar memorando onde a praxe exige ofício externo."
],
question: "Em que situação o ofício é mais indicado do que o memorando?",
answer: "Na comunicação formal externa entre órgãos, entidades ou instituições distintas, enquanto o memorando destina-se sobretudo ao trâmite interno.",
examTip: "Analisa sempre a função sintáctica antes de decidir crase, plural ou pontuação."
},

"Raciocínio Lógico e Quantitativo": {
duration: "30 min",
level: "Intermédio",
introduction: "O raciocínio lógico e quantitativo avalia capacidade de modelar relações, evitar falácias e calcular com precisão sob pressão de tempo. Em concursos, traduzir o enunciado para equações ou proposições vale mais do que decorar fórmulas.",
objectives: [
"Resolver percentagens sucessivas, proporções directas e inversas e juros simples",
"Calcular medidas de tendência central (média e mediana) com leitura crítica",
"Aplicar transitividade, equivalências e negações lógicas",
"Identificar armadilhas de leitura em gráficos e sequências"
],
sections: [
{
title: "Matemática financeira e proporcionalidade",
text: "Bases percentuais mudam após aumentos ou descontos; nunca some taxas em cadeia.",
points: [
"Percentagem: parte/todo × 100; variação acumulada usa multiplicadores (ex.: × 1,10 e depois × 0,90).",
"Proporcionalidade directa vs. inversa (ex.: mais trabalhadores reduzem o tempo, mantendo produtividade).",
"Juro simples: J = C × i × t (atenção à coerência de unidades de tempo e taxa)."
]
},
{
title: "Estatística descritiva essencial",
text: "A média pode ser distorcida por valores extremos; a mediana retrata melhor a posição central.",
points: [
"Média aritmética: soma dividida pela quantidade.",
"Mediana: valor central após ordenação (ou média dos dois centrais em quantidade par)."
]
},
{
title: "Lógica proposicional e argumentação",
text: "Quantificadores exigem negações precisas para não inverter o sentido lógico.",
points: [
"Transitividade: se A → B e B → C, então A → C (sem inverter setas indevidamente).",
"Negação de 'Todo A é B': 'Existe pelo menos um A que não é B'.",
"Diferença entre condição necessária e condição suficiente."
]
}
],
example: "Um valor sobe 10% num mês e cai 10% no seguinte.",
exampleSolution: "Com base 100: 100 × 1,10 = 110; 110 × 0,90 = 99. Houve queda líquida de 1%, não retorno a 100.",
summary: "Modelagem explícita, multiplicadores percentuais e negação exacta de quantificadores eliminam a maioria dos erros em provas.",
pitfalls: [
"Assumir que +p% seguido de -p% anula-se.",
"Tratar grandezas inversamente proporcionais como directas.",
"Negar 'Todos os A são B' como 'Nenhum A é B'."
],
question: "Qual é a negação lógica correcta de 'Todos os candidatos concluíram a inscrição'?",
answer: "Pelo menos um candidato não concluiu a inscrição.",
examTip: "Testa regras lógicas com conjuntos pequenos (ex.: 2 ou 3 elementos) durante a prova."
}

};
