// Base de direitos do Direito Fácil.
// Cada item tem: tema, título, explicação simples, artigo, texto original da lei,
// o que fazer se o direito for violado e palavras-chave para a busca.

const DIREITOS = [
  // ---------- ABORDAGEM POLICIAL ----------
  {
    tema: "Abordagem policial",
    titulo: "Ninguém pode te bater",
    simples: "Polícia nenhuma pode te agredir, torturar ou te humilhar, nem na rua, nem na viatura, nem na delegacia. Mesmo se você estiver preso, seu corpo e sua dignidade têm que ser respeitados.",
    artigo: "Constituição Federal, art. 5º, III e XLIX; Lei 13.869/2019 (Abuso de Autoridade)",
    original: "ninguém será submetido a tortura nem a tratamento desumano ou degradante;",
    oQueFazer: "Se te agrediram, faz exame de corpo de delito o quanto antes, guarda fotos e nomes de testemunhas. Denuncia na Corregedoria ou Ouvidoria da polícia, no Disque 100 ou na Defensoria Pública.",
    palavras: ["bater", "bateu", "apanhei", "apanhar", "agressao", "agrediu", "tapa", "soco", "chute", "espancado", "tortura", "violencia", "humilhacao", "humilhou", "abuso"]
  },
  {
    tema: "Abordagem policial",
    titulo: "Seu celular: podem levar, mas não podem fuçar",
    simples: "Se você for preso, a polícia pode até levar seu celular como prova. Mas mexer nele (ver conversas, fotos, WhatsApp) só se você deixar ou se um juiz autorizar. Você não é obrigado a passar a senha.",
    artigo: "Constituição Federal, art. 5º, X e XII; STF, Tema 977 (2025)",
    original: "é inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, no último caso, por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal;",
    oQueFazer: "Fala com calma que não autoriza o acesso. Se mexeram sem permissão, conta isso pro seu advogado ou pra Defensoria: a prova pode ser anulada.",
    palavras: ["celular", "telefone", "whatsapp", "senha", "desbloquear", "mensagens", "conversas", "fotos", "zap", "fucar", "mexer no celular", "pegaram meu celular"]
  },
  {
    tema: "Abordagem policial",
    titulo: "Revista só com motivo de verdade",
    simples: "A polícia só pode te revistar sem ordem de juiz se tiver uma suspeita concreta, tipo ter visto algo. A Justiça já decidiu que não vale suspeitar só pela sua roupa, seu jeito, o bairro ou a cor da sua pele.",
    artigo: "Código de Processo Penal, art. 244",
    original: "A busca pessoal independerá de mandado, no caso de prisão ou quando houver fundada suspeita de que a pessoa esteja na posse de arma proibida ou de objetos ou papéis que constituam corpo de delito, ou quando a medida for determinada no curso de busca domiciliar.",
    oQueFazer: "Não resiste na hora, pra não se colocar em risco. Depois, se achar que foi abuso, procura a Ouvidoria da polícia ou a Defensoria Pública.",
    palavras: ["revista", "revistado", "revistar", "baculejo", "enquadro", "geral", "dura", "abordagem", "abordado", "parado", "suspeito", "suspeita", "parou"]
  },
  {
    tema: "Abordagem policial",
    titulo: "Direito de ficar calado",
    simples: "Se te prenderem, você pode ficar de boca fechada e não precisa responder nada. Também pode chamar sua família e um advogado.",
    artigo: "Constituição Federal, art. 5º, LXIII",
    original: "o preso será informado de seus direitos, entre os quais o de permanecer calado, sendo-lhe assegurada a assistência da família e de advogado;",
    oQueFazer: "Pede pra falar com um advogado ou com a Defensoria antes de responder qualquer coisa.",
    palavras: ["preso", "prisao", "calado", "silencio", "delegacia", "interrogatorio", "advogado", "depoimento", "perguntas"]
  },
  {
    tema: "Abordagem policial",
    titulo: "Sua família tem que ser avisada",
    simples: "Se te prenderem, a polícia tem que avisar logo o juiz e sua família (ou alguém que você escolher), dizendo onde você está.",
    artigo: "Constituição Federal, art. 5º, LXII",
    original: "a prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente ao juiz competente e à família do preso ou à pessoa por ele indicada;",
    oQueFazer: "Diz o nome e o telefone de alguém de confiança pra ser avisado.",
    palavras: ["familia", "avisar", "avisada", "ligacao", "ligar", "preso", "onde esta", "sumiu", "desaparecido", "mae"]
  },
  {
    tema: "Abordagem policial",
    titulo: "Você pode saber quem te prendeu",
    simples: "Você tem o direito de saber o nome dos policiais que te prenderam ou te interrogaram.",
    artigo: "Constituição Federal, art. 5º, LXIV",
    original: "o preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial;",
    oQueFazer: "Pergunta com calma o nome e repara na identificação da farda. Anota assim que puder.",
    palavras: ["nome", "identificacao", "identificar", "quem prendeu", "policial", "farda", "sem identificacao"]
  },
  {
    tema: "Abordagem policial",
    titulo: "Algema só quando precisa",
    simples: "Algema não é pra todo mundo. Só pode usar se a pessoa resistir, se tiver risco real de fuga ou de alguém se machucar. E o policial tem que justificar por escrito.",
    artigo: "STF, Súmula Vinculante nº 11",
    original: "Só é lícito o uso de algemas em casos de resistência e de fundado receio de fuga ou de perigo à integridade física própria ou alheia, por parte do preso ou de terceiros, justificada a excepcionalidade por escrito (...)",
    oQueFazer: "Se foi algemado sem motivo, conta pro seu advogado ou pra Defensoria: isso pode anular a prisão.",
    palavras: ["algema", "algemas", "algemado", "algemaram", "algemar"]
  },
  {
    tema: "Abordagem policial",
    titulo: "Ninguém te prende sem motivo legal",
    simples: "Só podem te prender se te pegarem cometendo um crime na hora (flagrante) ou se um juiz mandar, por escrito e explicando o porquê.",
    artigo: "Constituição Federal, art. 5º, LXI",
    original: "ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar, definidos em lei;",
    oQueFazer: "Se a prisão foi ilegal, sua família pode procurar a Defensoria ou um advogado pra pedir habeas corpus.",
    palavras: ["preso", "prisao", "levado", "detido", "mandado de prisao", "flagrante", "sem motivo", "me prenderam"]
  },
  {
    tema: "Abordagem policial",
    titulo: "Sua casa é sua",
    simples: "Ninguém entra na sua casa sem você deixar. As exceções são: flagrante de crime, desastre, pra prestar socorro ou, de dia, com ordem de um juiz.",
    artigo: "Constituição Federal, art. 5º, XI",
    original: "a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial;",
    oQueFazer: "Se entraram de forma ilegal, procura a Defensoria Pública ou a Ouvidoria da polícia do seu estado.",
    palavras: ["casa", "entrar", "entrou", "invadiu", "invasao", "residencia", "lar", "mandado judicial", "porta", "arrombou"]
  },
  {
    tema: "Abordagem policial",
    titulo: "Habeas corpus",
    simples: "Se alguém tá preso ou ameaçado de ser preso de forma ilegal, dá pra pedir um habeas corpus na Justiça pra garantir a liberdade.",
    artigo: "Constituição Federal, art. 5º, LXVIII",
    original: "conceder-se-á habeas corpus sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder;",
    oQueFazer: "Procura a Defensoria Pública ou um advogado pra fazer o pedido.",
    palavras: ["habeas corpus", "prisao ilegal", "liberdade", "soltar", "liberar", "tirar da cadeia"]
  },

  // ---------- IGUALDADE E LIBERDADE ----------
  {
    tema: "Igualdade e liberdade",
    titulo: "Racismo é crime",
    simples: "Racismo é crime pesado: quem pratica não pode pagar fiança pra sair, e o crime não \"vence\", pode ser punido a qualquer tempo.",
    artigo: "Constituição Federal, art. 5º, XLII",
    original: "a prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão, nos termos da lei;",
    oQueFazer: "Na hora, liga 190. Depois, faz boletim de ocorrência. Também dá pra denunciar no Disque 100.",
    palavras: ["racismo", "racista", "preconceito", "discriminacao", "cor", "raca", "injuria", "ofensa", "xingamento", "xingou"]
  },
  {
    tema: "Igualdade e liberdade",
    titulo: "Pode falar o que pensa",
    simples: "Você pode dar sua opinião numa boa. Só não pode se esconder no anonimato, e responde pelo que disser.",
    artigo: "Constituição Federal, art. 5º, IV",
    original: "é livre a manifestação do pensamento, sendo vedado o anonimato;",
    oQueFazer: "Se tentarem te calar de forma ilegal, procura a Defensoria Pública ou o Ministério Público.",
    palavras: ["opiniao", "expressao", "censura", "pensamento", "protesto", "manifestacao", "postar"]
  },

  // ---------- TRABALHO ----------
  {
    tema: "Trabalho",
    titulo: "Férias pagas com 1/3 a mais",
    simples: "Trabalhou 12 meses? Ganhou 30 dias de férias pagas, e ainda recebe 1/3 a mais em cima do salário.",
    artigo: "Constituição Federal, art. 7º, XVII; CLT, art. 130",
    original: "gozo de férias anuais remuneradas com, pelo menos, um terço a mais do que o salário normal;",
    oQueFazer: "Conversa com o RH. Se não resolver, chama o sindicato, a Defensoria ou a Justiça do Trabalho.",
    palavras: ["ferias", "descanso", "folga", "terco", "um terco", "patrao", "empresa"]
  },
  {
    tema: "Trabalho",
    titulo: "13º salário",
    simples: "Todo fim de ano, quem tem carteira assinada recebe um salário a mais: o famoso 13º.",
    artigo: "Constituição Federal, art. 7º, VIII",
    original: "décimo terceiro salário com base na remuneração integral ou no valor da aposentadoria;",
    oQueFazer: "Não pagaram? Procura o sindicato, a Defensoria ou a Justiça do Trabalho.",
    palavras: ["13", "decimo terceiro", "13o", "salario extra", "fim de ano", "gratificacao", "natal"]
  },
  {
    tema: "Trabalho",
    titulo: "Aviso prévio",
    simples: "Te mandaram embora sem justa causa? A empresa tem que te avisar com pelo menos 30 dias, ou pagar esse tempo. Quanto mais tempo de casa, maior o aviso (até 90 dias).",
    artigo: "Constituição Federal, art. 7º, XXI; Lei 12.506/2011",
    original: "aviso prévio proporcional ao tempo de serviço, sendo no mínimo de trinta dias, nos termos da lei;",
    oQueFazer: "Confere os valores da rescisão. Ficou na dúvida? Sindicato ou Defensoria.",
    palavras: ["demitido", "demissao", "mandado embora", "mandaram embora", "despedido", "aviso", "aviso previo", "rescisao", "dispensa", "patrao"]
  },
  {
    tema: "Trabalho",
    titulo: "Jornada de trabalho",
    simples: "O normal é trabalhar no máximo 8 horas por dia e 44 por semana. Passou disso, tem que pagar.",
    artigo: "Constituição Federal, art. 7º, XIII",
    original: "duração do trabalho normal não superior a oito horas diárias e quarenta e quatro semanais, facultada a compensação de horários e a redução da jornada, mediante acordo ou convenção coletiva de trabalho;",
    oQueFazer: "Anota seus horários. Se tá trabalhando além disso sem receber, chama o sindicato ou a Justiça do Trabalho.",
    palavras: ["jornada", "horas", "horario", "carga horaria", "trabalho", "expediente", "muito tempo", "trabalho demais"]
  },
  {
    tema: "Trabalho",
    titulo: "Hora extra",
    simples: "Cada hora que você trabalha além do normal vale, no mínimo, 50% a mais.",
    artigo: "Constituição Federal, art. 7º, XVI",
    original: "remuneração do serviço extraordinário superior, no mínimo, em cinqüenta por cento à do normal;",
    oQueFazer: "Guarda provas (foto do ponto, mensagens). Depois procura o sindicato ou a Justiça do Trabalho.",
    palavras: ["hora extra", "horas extras", "extra", "fiquei ate tarde", "alem do horario", "nao pagou"]
  },
  {
    tema: "Trabalho",
    titulo: "Licença-maternidade",
    simples: "Grávida que trabalha tem direito a 120 dias de licença, sem perder o emprego e sem perder o salário.",
    artigo: "Constituição Federal, art. 7º, XVIII",
    original: "licença à gestante, sem prejuízo do emprego e do salário, com a duração de cento e vinte dias;",
    oQueFazer: "Avisa a empresa com o atestado médico. Deu problema? Sindicato ou Defensoria.",
    palavras: ["gravida", "gravidez", "gestante", "maternidade", "licenca", "bebe", "parto"]
  },
  {
    tema: "Trabalho",
    titulo: "FGTS",
    simples: "Com carteira assinada, a empresa tem que depositar todo mês um dinheiro numa conta no seu nome: é o FGTS.",
    artigo: "Constituição Federal, art. 7º, III",
    original: "fundo de garantia do tempo de serviço;",
    oQueFazer: "Confere os depósitos no app do FGTS. Tá faltando? Sindicato ou Justiça do Trabalho.",
    palavras: ["fgts", "fundo de garantia", "deposito", "saque", "carteira assinada"]
  },

  // ---------- CONSUMIDOR ----------
  {
    tema: "Consumidor",
    titulo: "Se arrependeu da compra? 7 dias",
    simples: "Comprou pela internet, telefone ou fora da loja e se arrependeu? Você pode desistir em até 7 dias depois de receber, sem precisar explicar o motivo.",
    artigo: "Código de Defesa do Consumidor, art. 49",
    original: "O consumidor pode desistir do contrato, no prazo de 7 dias a contar de sua assinatura ou do ato de recebimento do produto ou serviço, sempre que a contratação de fornecimento de produtos e serviços ocorrer fora do estabelecimento comercial, especialmente por telefone ou a domicílio.",
    oQueFazer: "Fala com a loja por escrito (e-mail, chat). Não resolveu? Procon ou consumidor.gov.br.",
    palavras: ["arrependimento", "arrependi", "desistir", "devolver", "devolucao", "compra", "internet", "online", "site", "comprei"]
  },
  {
    tema: "Consumidor",
    titulo: "Cobraram errado? Devolve em dobro",
    simples: "Pagou uma cobrança errada? Você tem direito de receber de volta o dobro do que pagou a mais, a não ser que tenha sido um erro justificável.",
    artigo: "Código de Defesa do Consumidor, art. 42, parágrafo único",
    original: "O consumidor cobrado em quantia indevida tem direito à repetição do indébito, por valor igual ao dobro do que pagou em excesso, acrescido de correção monetária e juros legais, salvo hipótese de engano justificável.",
    oQueFazer: "Guarda os comprovantes e reclama na empresa. Depois: Procon, consumidor.gov.br ou Juizado Especial.",
    palavras: ["cobranca", "cobrado", "cobraram", "indevida", "errada", "conta", "fatura", "boleto", "dobro", "paguei a mais"]
  },
  {
    tema: "Consumidor",
    titulo: "Produto com defeito",
    simples: "Veio com defeito? A loja ou a fábrica tem até 30 dias pra consertar. Se não consertar, você escolhe: trocar, receber o dinheiro de volta ou pagar menos.",
    artigo: "Código de Defesa do Consumidor, art. 18, § 1º",
    original: "Não sendo o vício sanado no prazo máximo de trinta dias, pode o consumidor exigir, alternativamente e à sua escolha: I - a substituição do produto por outro da mesma espécie, em perfeitas condições de uso; II - a restituição imediata da quantia paga (...); III - o abatimento proporcional do preço.",
    oQueFazer: "Leva na assistência e pede comprovante. Passou de 30 dias? Procon.",
    palavras: ["defeito", "quebrado", "quebrou", "estragado", "nao funciona", "troca", "trocar", "garantia", "conserto", "produto"]
  },

  // ---------- SAÚDE ----------
  {
    tema: "Saúde",
    titulo: "Saúde é direito de todo mundo",
    simples: "Todo mundo tem direito de ser atendido pelo SUS, de graça e sem diferença entre as pessoas.",
    artigo: "Constituição Federal, art. 196",
    original: "A saúde é direito de todos e dever do Estado, garantido mediante políticas sociais e econômicas que visem à redução do risco de doença e de outros agravos e ao acesso universal e igualitário às ações e serviços para sua promoção, proteção e recuperação.",
    oQueFazer: "Negaram atendimento? Liga pra Ouvidoria do SUS (136) ou procura a Defensoria Pública.",
    palavras: ["saude", "sus", "hospital", "posto", "medico", "atendimento", "remedio", "doente", "upa", "consulta", "cirurgia"]
  },

  // ---------- EDUCAÇÃO ----------
  {
    tema: "Educação",
    titulo: "Escola pública e de graça",
    simples: "Dos 4 aos 17 anos, toda criança e jovem tem direito a escola pública e gratuita. E quem não estudou na idade certa também tem esse direito.",
    artigo: "Constituição Federal, art. 208, I",
    original: "educação básica obrigatória e gratuita dos 4 (quatro) aos 17 (dezessete) anos de idade, assegurada inclusive sua oferta gratuita para todos os que a ela não tiveram acesso na idade própria;",
    oQueFazer: "Faltou vaga? Procura a Secretaria de Educação, o Conselho Tutelar ou o Ministério Público.",
    palavras: ["escola", "vaga", "matricula", "estudar", "educacao", "ensino", "crianca", "filho", "colegio", "eja"]
  },

  // ---------- DIREITOS SOCIAIS ----------
  {
    tema: "Direitos sociais",
    titulo: "O básico que é seu por direito",
    simples: "A Constituição garante pra todo mundo: educação, saúde, comida, trabalho, moradia, transporte, lazer, segurança, previdência, proteção pra mães e crianças e ajuda pra quem precisa.",
    artigo: "Constituição Federal, art. 6º",
    original: "São direitos sociais a educação, a saúde, a alimentação, o trabalho, a moradia, o transporte, o lazer, a segurança, a previdência social, a proteção à maternidade e à infância, a assistência aos desamparados, na forma desta Constituição.",
    oQueFazer: "Procura o CRAS da sua cidade pra saber dos programas sociais.",
    palavras: ["moradia", "comida", "alimentacao", "fome", "transporte", "lazer", "seguranca", "ajuda", "beneficio", "cras"]
  },
  {
    tema: "Direitos sociais",
    titulo: "Advogado de graça",
    simples: "Não tem dinheiro pra pagar advogado? O Estado tem que te ajudar de graça, pela Defensoria Pública.",
    artigo: "Constituição Federal, art. 5º, LXXIV",
    original: "o Estado prestará assistência jurídica integral e gratuita aos que comprovarem insuficiência de recursos;",
    oQueFazer: "Vai na Defensoria Pública do seu estado com documento e comprovante de renda.",
    palavras: ["advogado", "gratis", "gratuito", "defensoria", "nao tenho dinheiro", "processo", "justica", "ajuda juridica"]
  }
];
