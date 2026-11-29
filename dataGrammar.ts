import { GrammarTopic } from './types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'g1',
    number: 1,
    title: {
      es: 'No porque + subjuntivo, sino porque + indicativo',
      hy: 'No porque + ստորադասական եղանակ, sino porque + սահմանական եղանակ',
    },
    formula: 'No porque + [Presente / Imperfecto de Subjuntivo], sino porque + [Indicativo]',
    explanation: {
      es: 'Usamos esta estructura para rechazar una causa falsa o supuesta y presentar inmediatamente la causa verdadera. Con «no porque» el verbo va siempre en subjuntivo («sean», no «son») porque negamos esa explicación; en cambio, tras «sino porque» afirmamos un hecho real, por lo que usamos indicativo («están»).',
      hy: 'Այս կառուցվածքն օգտագործվում է ենթադրյալ կամ սխալ պատճառը մերժելու և անմիջապես իրական պատճառը ներկայացնելու համար։ «No porque»-ից հետո բայը միշտ դրվում է ստորադասական եղանակով («sean», այլ ոչ «son»), քանի որ մերժում ենք այդ բացատրությունը, մինչդեռ «sino porque»-ից հետո հաստատում ենք իրական փաստ, ուստի օգտագործվում է սահմանական եղանակ («están»)։',
    },
    videoExamples: [
      {
        es: 'Y no porque sean tímidas, sino porque sus cerebros están programados de manera diferente.',
        hy: 'Եվ ոչ թե այն պատճառով, որ նրանք ամաչկոտ են, այլ որովհետև նրանց ուղեղն այլ կերպ է ծրագրավորված։',
        fromVideo: true,
      },
    ],
    extraExamples: [
      {
        es: 'Rechazó la invitación no porque esté enfadado, sino porque necesita descansar.',
        hy: 'Նա մերժեց հրավերը ոչ թե այն պատճառով, որ զայրացած է, այլ որովհետև հանգստանալու կարիք ունի։',
      },
      {
        es: 'Estudio de noche no porque tenga insomnio, sino porque hay silencio absoluto.',
        hy: 'Գիշերն եմ սովորում ոչ թե այն պատճառով, որ անքնություն ունեմ, այլ որովհետև լիակատար լռություն է։',
      },
    ],
    mistakes: [
      {
        wrong: 'No porque son tímidas, sino porque prefieren el silencio.',
        right: 'No porque sean tímidas, sino porque prefieren el silencio.',
        explanation: {
          es: 'Tras «no porque» es obligatorio el subjuntivo («sean») para expresar que esa causa no es real.',
          hy: '«No porque»-ից հետո պարտադիր է ստորադասական եղանակը («sean»)՝ ցույց տալու համար, որ այդ պատճառն իրական չէ։',
        },
      },
      {
        wrong: 'No porque sea tímido, pero porque valora su espacio.',
        right: 'No porque sea tímido, sino porque valora su espacio.',
        explanation: {
          es: 'Para contraponer la causa real a la causa negada se usa «sino porque», no «pero porque».',
          hy: 'Իրական պատճառը մերժված պատճառին հակադրելու համար օգտագործվում է «sino porque», այլ ոչ թե «pero porque»։',
        },
      },
    ],
    exercises: [
      {
        id: 'g1_e1',
        type: 'choice',
        prompt: {
          es: 'Se queda en casa no porque ______ cansada, sino porque tiene que terminar un proyecto.',
          hy: 'Նա տանն է մնում ոչ թե այն պատճառով, որ հոգնած է, այլ որովհետև պետք է նախագիծ ավարտի։',
        },
        options: ['está', 'esté', 'estaba', 'estará'],
        correctAnswer: 'esté',
        explanation: {
          es: '«No porque» introduce una causa negada y exige presente de subjuntivo: «esté».',
          hy: '«No porque»-ն ներկայացնում է մերժված պատճառ և պահանջում է ստորադասական ներկա՝ «esté»։',
        },
      },
      {
        id: 'g1_e2',
        type: 'choice',
        prompt: {
          es: 'No hablan mucho no porque no ______ nada que decir, sino porque prefieren escuchar.',
          hy: 'Նրանք շատ չեն խոսում ոչ թե այն պատճառով, որ ասելիք չունեն, այլ որովհետև նախընտրում են լսել։',
        },
        options: ['tienen', 'tengan', 'tendrán', 'tenían'],
        correctAnswer: 'tengan',
        explanation: {
          es: 'Con «no porque» necesitamos el subjuntivo del verbo tener: «tengan».',
          hy: '«No porque»-ի հետ անհրաժեշտ է tener բայի ստորադասական ձևը՝ «tengan»։',
        },
      },
      {
        id: 'g1_e3',
        type: 'choice',
        prompt: {
          es: 'No porque sean frías, ______ porque protegen su energía.',
          hy: 'Ոչ թե այն պատճառով, որ սառն են, այլ որովհետև պաշտպանում են իրենց էներգիան։',
        },
        options: ['pero', 'sino', 'aunque', 'como'],
        correctAnswer: 'sino',
        explanation: {
          es: 'El contraste correctivo después de una negación se construye con «sino porque».',
          hy: 'Ժխտումից հետո ուղղիչ հակադրությունը կազմվում է «sino porque»-ով։',
        },
      },
      {
        id: 'g1_e4',
        type: 'input',
        prompt: {
          es: 'Completa con el verbo «ser»: Y no porque ______ (ser, ellas) tímidas, sino porque sus cerebros funcionan así.',
          hy: 'Լրացրու «ser» բայով. Եվ ոչ թե այն պատճառով, որ նրանք ամաչկոտ են, այլ որովհետև նրանց ուղեղն այդպես է աշխատում։',
        },
        correctAnswer: 'sean',
        acceptedAnswers: ['sean'],
        explanation: {
          es: 'La forma correcta del presente de subjuntivo de «ser» para ellas es «sean».',
          hy: '«Ser» բայի ստորադասական ներկայի ճիշտ ձևը նրանց համար «sean»-ն է։',
        },
      },
      {
        id: 'g1_e5',
        type: 'choice',
        prompt: {
          es: 'Apaga el teléfono no porque odie hablar, sino porque ______ concentrarse.',
          hy: 'Նա անջատում է հեռախոսը ոչ թե այն պատճառով, որ ատում է խոսել, այլ որովհետև ուզում է կենտրոնանալ։',
        },
        options: ['quiera', 'quiere', 'quisiera', 'queriendo'],
        correctAnswer: 'quiere',
        explanation: {
          es: 'Tras «sino porque» expresamos la causa real y afirmada: indicativo («quiere»).',
          hy: '«Sino porque»-ից հետո արտահայտում ենք իրական պատճառը՝ սահմանական եղանակով («quiere»)։',
        },
      },
    ],
  },
  {
    id: 'g2',
    number: 2,
    title: {
      es: 'No es que + subjuntivo',
      hy: 'No es que + ստորադասական եղանակ',
    },
    formula: 'No es que + [Subjuntivo], (es que / sino que + [Indicativo])',
    explanation: {
      es: '«No es que» se emplea para negar una interpretación, suposición o excusa que otra persona podría pensar. Como se niega esa idea, siempre rige subjuntivo. Si añadimos la explicación real con «es que», volvemos al indicativo.',
      hy: '«No es que» արտահայտությունն օգտագործվում է մեկ այլ մարդու հնարավոր ենթադրությունը կամ մեկնաբանությունը մերժելու համար։ Քանի որ միտքը ժխտվում է, միշտ պահանջվում է ստորադասական եղանակ։ Իսկ «es que»-ով իրական բացատրությունը տալիս վերադառնում ենք սահմանական եղանակին։',
    },
    videoExamples: [
      {
        es: 'Y no es que sean asociales. Es simplemente gestión energética.',
        hy: 'Եվ այնպես չէ, որ նրանք չեն սիրում շփվել։ Նրանք պարզապես կառավարում են իրենց էներգիան։',
        fromVideo: true,
      },
    ],
    extraExamples: [
      {
        es: 'No es que no me gusten mis amigos; es que hoy necesito silencio.',
        hy: 'Այնպես չէ, որ չեմ սիրում ընկերներիս. պարզապես այսօր լռության կարիք ունեմ։',
      },
      {
        es: 'No es que tenga miedo al reto, sino que quiero prepararme bien.',
        hy: 'Այնպես չէ, որ վախենում եմ մարտահրավերից, այլ ուզում եմ լավ պատրաստվել։',
      },
    ],
    mistakes: [
      {
        wrong: 'No es que son asociales.',
        right: 'No es que sean asociales.',
        explanation: {
          es: '«No es que» nunca va con indicativo; siempre exige subjuntivo («sean»).',
          hy: '«No es que»-ն երբեք չի գործածվում սահմանական եղանակի հետ. միշտ պահանջում է ստորադասական («sean»)։',
        },
      },
    ],
    exercises: [
      {
        id: 'g2_e1',
        type: 'choice',
        prompt: {
          es: 'No es que yo ______ estar siempre solo, es que valoro mi descanso.',
          hy: 'Այնպես չէ, որ ես ուզում եմ միշտ մենակ լինել, պարզապես գնահատում եմ իմ հանգիստը։',
        },
        options: ['quiero', 'quiera', 'quería', 'querré'],
        correctAnswer: 'quiera',
        explanation: {
          es: '«No es que» requiere presente de subjuntivo: «quiera».',
          hy: '«No es que»-ն պահանջում է ստորադասական ներկա՝ «quiera»։',
        },
      },
      {
        id: 'g2_e2',
        type: 'choice',
        prompt: {
          es: 'No es que me ______ la gente, es que el ruido excesivo me agota.',
          hy: 'Այնպես չէ, որ մարդիկ ինձ նյարդայնացնում են, պարզապես ավելորդ աղմուկն ինձ հոգնեցնում է։',
        },
        options: ['molesta', 'moleste', 'molestó', 'molestará'],
        correctAnswer: 'moleste',
        explanation: {
          es: '«La gente» es singular; en subjuntivo el verbo molestar es «moleste».',
          hy: '«La gente»-ն եզակի թիվ է, ստորադասականում բայը դառնում է «moleste»։',
        },
      },
      {
        id: 'g2_e3',
        type: 'input',
        prompt: {
          es: 'Completa con «ser»: No es que nosotros ______ (ser) antipáticos.',
          hy: 'Լրացրու «ser» բայով. Այնպես չէ, որ մենք տհաճ մարդիկ ենք։',
        },
        correctAnswer: 'seamos',
        acceptedAnswers: ['seamos'],
        explanation: {
          es: 'Primera persona del plural en presente de subjuntivo de «ser»: «seamos».',
          hy: '«Ser» բայի ստորադասական ներկայի առաջին դեմք հոգնակին «seamos»-ն է։',
        },
      },
      {
        id: 'g2_e4',
        type: 'choice',
        prompt: {
          es: 'No es que no te valore; es que esta semana ______ saturado de trabajo.',
          hy: 'Այնպես չէ, որ քեզ չեմ գնահատում. պարզապես այս շաբաթ աշխատանքով ծանրաբեռնված եմ։',
        },
        options: ['esté', 'estoy', 'estuviera', 'estar'],
        correctAnswer: 'estoy',
        explanation: {
          es: 'Después de «es que» (en afirmativo) usamos indicativo: «estoy».',
          hy: 'Հաստատական «es que»-ից հետո օգտագործվում է սահմանական եղանակ՝ «estoy»։',
        },
      },
      {
        id: 'g2_e5',
        type: 'choice',
        prompt: {
          es: 'No es que las charlas breves ______ malas, pero prefiero conversaciones profundas.',
          hy: 'Այնպես չէ, որ կարճ զրույցները վատն են, բայց նախընտրում եմ խոր զրույցներ։',
        },
        options: ['son', 'sean', 'fueron', 'serán'],
        correctAnswer: 'sean',
        explanation: {
          es: 'Negación de la valoración con «no es que» → subjuntivo «sean».',
          hy: '«No es que»-ով գնահատականի ժխտում → ստորադասական «sean»։',
        },
      },
    ],
  },
  {
    id: 'g3',
    number: 3,
    title: {
      es: 'Cuanto más / Cuanto menos',
      hy: 'Որքան շատ / Որքան քիչ (Cuanto más / Cuanto menos)',
    },
    formula: 'Cuanto/a/os/as + más/menos (+ sustantivo/verbo), más/menos/mayor/menor/mejor/peor...',
    explanation: {
      es: 'Expresa una relación proporcional entre dos hechos. Cuando acompaña a un verbo, «cuanto» es invariable («Cuanto más practico...»). Cuando acompaña a un sustantivo, concuerda en género y número («Cuantas menos distracciones, mayor recompensa»). En la segunda parte nunca se usa «tanto más».',
      hy: 'Արտահայտում է երկու երևույթների համեմատական կապ։ Երբ ուղեկցում է բային, «cuanto»-ն անփոփոխ է («Cuanto más practico...»)։ Երբ ուղեկցում է գոյականին, համաձայնեցվում է սեռով և թվով («Cuantas menos distracciones...»)։ Երկրորդ մասում չի օգտագործվում «tanto más»։',
    },
    videoExamples: [
      {
        es: 'Cuantas menos distracciones, mayor recompensa.',
        hy: 'Որքան քիչ են ուշադրությունը շեղող գործոնները, այնքան մեծ է ստացվող հաճույքը։',
        fromVideo: true,
      },
    ],
    extraExamples: [
      {
        es: 'Cuanto más practico, mejor hablo.',
        hy: 'Որքան շատ եմ պարապում, այնքան ավելի լավ եմ խոսում։',
      },
      {
        es: 'Cuanto menos ruido hay, mejor me concentro.',
        hy: 'Որքան քիչ աղմուկ կա, այնքան ավելի լավ եմ կենտրոնանում։',
      },
    ],
    mistakes: [
      {
        wrong: 'Cuanto menos distracciones, mayor recompensa.',
        right: 'Cuantas menos distracciones, mayor recompensa.',
        explanation: {
          es: '«Distracciones» es femenino plural, así que debe concordar: «cuantas menos».',
          hy: '«Distracciones»-ը իգական հոգնակի է, ուստի պետք է համաձայնեցնել՝ «cuantas menos»։',
        },
      },
      {
        wrong: 'Más leo, más aprendo.',
        right: 'Cuanto más leo, más aprendo.',
        explanation: {
          es: 'En español estándar culto B1–B2 se emplea «cuanto más... más...», no «más... más...».',
          hy: 'Գրական B1–B2 իսպաներենում օգտագործվում է «cuanto más... más...», այլ ոչ թե «más... más...»։',
        },
      },
    ],
    exercises: [
      {
        id: 'g3_e1',
        type: 'choice',
        prompt: {
          es: '______ menos interrupciones tengo, más rápido termino el informe.',
          hy: 'Որքան քիչ ընդհատումներ ունեմ, այնքան ավելի արագ եմ ավարտում զեկույցը։',
        },
        options: ['Cuanto', 'Cuanta', 'Cuantos', 'Cuantas'],
        correctAnswer: 'Cuantas',
        explanation: {
          es: '«Interrupciones» es femenino plural → «Cuantas».',
          hy: '«Interrupciones»-ը իգական հոգնակի է → «Cuantas»։',
        },
      },
      {
        id: 'g3_e2',
        type: 'choice',
        prompt: {
          es: '______ más duermo bien, mayor claridad mental siento por la mañana.',
          hy: 'Որքան ավելի լավ եմ քնում, այնքան ավելի մեծ մտքի հստակություն եմ զգում առավոտյան։',
        },
        options: ['Cuanto', 'Cuanta', 'Cuantos', 'Cuantas'],
        correctAnswer: 'Cuanto',
        explanation: {
          es: 'Aquí modifica al verbo «duermo», por lo tanto es invariable: «Cuanto».',
          hy: 'Այստեղ այն վերաբերում է «duermo» բային, հետևաբար անփոփոխ է՝ «Cuanto»։',
        },
      },
      {
        id: 'g3_e3',
        type: 'choice',
        prompt: {
          es: '______ más retos aceptas, más confianza desarrollas.',
          hy: 'Որքան շատ մարտահրավերներ ես ընդունում, այնքան ավելի շատ վստահություն ես զարգացնում։',
        },
        options: ['Cuanto', 'Cuanta', 'Cuantos', 'Cuantas'],
        correctAnswer: 'Cuantos',
        explanation: {
          es: '«Retos» es masculino plural → «Cuantos más retos».',
          hy: '«Retos»-ը արական հոգնակի է → «Cuantos más retos»։',
        },
      },
      {
        id: 'g3_e4',
        type: 'input',
        prompt: {
          es: 'Completa la palabra que falta: ______ menos ruido hay, mejor me concentro.',
          hy: 'Լրացրու բաց թողնված բառը. Որքան քիչ աղմուկ կա, այնքան ավելի լավ եմ կենտրոնանում։',
        },
        correctAnswer: 'Cuanto',
        acceptedAnswers: ['Cuanto', 'cuanto'],
        explanation: {
          es: '«Ruido» es masculino singular, por lo que usamos «Cuanto».',
          hy: '«Ruido»-ն արական եզակի է, ուստի օգտագործում ենք «Cuanto»։',
        },
      },
      {
        id: 'g3_e5',
        type: 'choice',
        prompt: {
          es: 'Cuanta más tranquilidad hay en la habitación, ______ ideas creativas surgen.',
          hy: 'Որքան շատ հանգստություն կա սենյակում, այնքան շատ ստեղծագործ գաղափարներ են ծնվում։',
        },
        options: ['más', 'tanto más', 'cuanto más', 'muy'],
        correctAnswer: 'más',
        explanation: {
          es: 'En la segunda proposición basta con «más» (o «mejor/mayor/menor»).',
          hy: 'Երկրորդ նախադասության մեջ բավական է «más» (կամ «mejor/mayor/menor»)։',
        },
      },
    ],
  },
  {
    id: 'g4',
    number: 4,
    title: {
      es: 'Estar + gerundio',
      hy: 'Estar + դերբայ (ընթացիկ գործողություն)',
    },
    formula: 'Estar (conjugado) + Gerundio (-ando / -iendo)',
    explanation: {
      es: 'Esta perífrasis verbal destaca una acción en pleno desarrollo o un proceso activo en el momento actual. En el vídeo sirve para reinterpretar una conducta presente: «No están evitando a la gente. Están protegiendo su foco».',
      hy: 'Այս բայական կառուցվածքն ընդգծում է տվյալ պահին ընթացքի մեջ գտնվող գործողությունը կամ ակտիվ գործընթացը։ Տեսանյութում այն օգնում է վերաիմաստավորել վարքագիծը. «Նրանք չեն խուսափում մարդկանցից։ Նրանք պահպանում են իրենց կենտրոնացումը»։',
    },
    videoExamples: [
      {
        es: 'No están evitando a la gente.',
        hy: 'Նրանք չեն խուսափում մարդկանցից։',
        fromVideo: true,
      },
      {
        es: 'Están protegiendo su foco.',
        hy: 'Նրանք պահպանում են իրենց կենտրոնացումը։',
        fromVideo: true,
      },
    ],
    extraExamples: [
      {
        es: 'Últimamente estoy aprendiendo a establecer límites más claros.',
        hy: 'Վերջերս սովորում եմ ավելի հստակ սահմաններ դնել։',
      },
      {
        es: '¿Estás trabajando en un proyecto complejo esta semana?',
        hy: 'Այս շաբաթ բարդ նախագծի վրա՞ ես աշխատում։',
      },
    ],
    mistakes: [
      {
        wrong: 'Están proteger su foco.',
        right: 'Están protegiendo su foco.',
        explanation: {
          es: 'Tras «estar» para acción en progreso se usa el gerundio (-ando / -iendo), nunca el infinitivo.',
          hy: 'Ընթացիկ գործողության համար «estar»-ից հետո օգտագործվում է դերբայ (-ando / -iendo), այլ ոչ անորոշ ձևը։',
        },
      },
    ],
    exercises: [
      {
        id: 'g4_e1',
        type: 'choice',
        prompt: {
          es: 'Ahora mismo ______ (yo, intentar) concentrarme sin mirar el móvil.',
          hy: 'Հենց հիմա փորձում եմ կենտրոնանալ՝ առանց հեռախոսին նայելու։',
        },
        options: ['estoy intentando', 'estoy intentar', 'soy intentando', 'están intentando'],
        correctAnswer: 'estoy intentando',
        explanation: {
          es: 'Presente de «estar» (estoy) + gerundio de «intentar» (intentando).',
          hy: '«Estar»-ի ներկա (estoy) + «intentar» բայի դերբայ (intentando)։',
        },
      },
      {
        id: 'g4_e2',
        type: 'input',
        prompt: {
          es: 'Escribe el gerundio de «proteger»: Ellos están ______ su concentración.',
          hy: 'Գրիր «proteger» բայի դերբայը. Նրանք պաշտպանում են իրենց կենտրոնացումը։',
        },
        correctAnswer: 'protegiendo',
        acceptedAnswers: ['protegiendo'],
        explanation: {
          es: 'Los verbos en -er forman el gerundio en -iendo: proteger → protegiendo.',
          hy: '-er վերջավորությամբ բայերը դերբայը կազմում են -iendo-ով՝ protegiendo։',
        },
      },
      {
        id: 'g4_e3',
        type: 'choice',
        prompt: {
          es: 'Ella está ______ (leer) un ensayo sobre la cognición introspectiva.',
          hy: 'Նա ինքնավերլուծական ճանաչողության մասին էսսե է կարդում։',
        },
        options: ['leiendo', 'leyendo', 'leando', 'leído'],
        correctAnswer: 'leyendo',
        explanation: {
          es: 'En «leer», la «i» intervocálica se transforma en «y»: «leyendo».',
          hy: '«Leer» բայում ձայնավորների միջև «i»-ն դառնում է «y»՝ «leyendo»։',
        },
      },
      {
        id: 'g4_e4',
        type: 'choice',
        prompt: {
          es: 'No estamos ______ a nuestros amigos, simplemente descansamos hoy.',
          hy: 'Մենք չենք խուսափում մեր ընկերներից, պարզապես այսօր հանգստանում ենք։',
        },
        options: ['evitando', 'evitar', 'evitado', 'evitiendo'],
        correctAnswer: 'evitando',
        explanation: {
          es: 'Verbo en -ar: evitar → evitando.',
          hy: '-ar խոնարհման բայ՝ evitar → evitando։',
        },
      },
      {
        id: 'g4_e5',
        type: 'choice',
        prompt: {
          es: 'Últimamente estoy ______ (dormir) mejor porque desconecto las notificaciones.',
          hy: 'Վերջերս ավելի լավ եմ քնում, որովհետև անջատում եմ ծանուցումները։',
        },
        options: ['dormiendo', 'durmiendo', 'dormando', 'duermiendo'],
        correctAnswer: 'durmiendo',
        explanation: {
          es: '«Dormir» tiene cambio vocálico o → u en el gerundio: «durmiendo».',
          hy: '«Dormir» բայը դերբայում ունի o → u հնչյունափոխություն՝ «durmiendo»։',
        },
      },
    ],
  },
  {
    id: 'g5',
    number: 5,
    title: {
      es: 'Hacer + infinitivo',
      hy: 'Hacer + անորոշ բայ (ստիպել / առաջացնել զգացողություն)',
    },
    formula: '[Sujeto / Causa] + pronombre (me/te/le/nos/os/les) + hacer + infinitivo',
    explanation: {
      es: 'La construcción «hacer + infinitivo» tiene valor causativo: indica que algo o alguien provoca una emoción, sensación o acción en una persona. Atención: cuando el verbo siguiente es «sentir», se suele omitir el «se» («les hace sentir vivos»).',
      hy: '«Hacer + infinitivo» կառուցվածքն ունի պատճառական նշանակություն. ցույց է տալիս, որ ինչ-որ բան կամ մեկը որոշակի զգացողություն կամ գործողություն է առաջացնում մարդու մոտ։ Ուշադրություն. «sentir» բայի դեպքում «se»-ն սովորաբար զեղչվում է («les hace sentir vivos»)։',
    },
    videoExamples: [
      {
        es: 'Trabajar en un proyecto complicado a las tres de la madrugada les hace sentir vivos.',
        hy: 'Գիշերվա ժամը երեքին բարդ նախագծի վրա աշխատելը ստիպում է նրանց զգալ, որ իսկապես ապրում են։',
        fromVideo: true,
      },
    ],
    extraExamples: [
      {
        es: 'La música me hace sentir mejor.',
        hy: 'Երաժշտությունն ինձ ավելի լավ է զգացնել տալիս։',
      },
      {
        es: 'Ese libro nos hizo reflexionar sobre el valor del silencio.',
        hy: 'Այդ գիրքը մեզ ստիպեց մտորել լռության արժեքի մասին։',
      },
    ],
    mistakes: [
      {
        wrong: 'La música me hace siento mejor.',
        right: 'La música me hace sentir mejor.',
        explanation: {
          es: 'Después de «hacer» el segundo verbo va siempre en infinitivo («sentir»), nunca conjugado.',
          hy: '«Hacer»-ից հետո երկրորդ բայը միշտ անորոշ ձևով է («sentir»), երբեք խոնարհված չէ։',
        },
      },
    ],
    exercises: [
      {
        id: 'g5_e1',
        type: 'choice',
        prompt: {
          es: 'Resolver un rompecabezas difícil me hace ______ muy capaz.',
          hy: 'Բարդ գլուխկոտրուկ լուծելն ինձ ստիպում է ինձ շատ ընդունակ զգալ։',
        },
        options: ['siento', 'sentir', 'sintiendo', 'sentido'],
        correctAnswer: 'sentir',
        explanation: {
          es: 'Tras «hacer» utilizamos el infinitivo: «sentir».',
          hy: '«Hacer»-ից հետո օգտագործվում է անորոշ ձևը՝ «sentir»։',
        },
      },
      {
        id: 'g5_e2',
        type: 'choice',
        prompt: {
          es: 'Las preguntas profundas ______ hacen pensar durante horas.',
          hy: 'Խոր հարցերը մեզ ժամերով մտածելու տեղիք են տալիս։',
        },
        options: ['nos', 'nosotros', 'nuestro', 'se'],
        correctAnswer: 'nos',
        explanation: {
          es: 'El pronombre átono de objeto para «nosotros» es «nos».',
          hy: '«Nosotros»-ի համար օգտագործվում է «nos» անշեշտ դերանունը։',
        },
      },
      {
        id: 'g5_e3',
        type: 'input',
        prompt: {
          es: 'Completa con «hacer» en presente: Una charla honesta me ______ (hacer) ver las cosas con claridad.',
          hy: 'Լրացրու «hacer» բայի ներկայով. Անկեղծ զրույցն ինձ օգնում է իրերը պարզ տեսնել։',
        },
        correctAnswer: 'hace',
        acceptedAnswers: ['hace'],
        explanation: {
          es: 'El sujeto es singular («Una charla honesta»), por lo que usamos «hace».',
          hy: 'Ենթական եզակի է («Una charla honesta»), հետևաբար օգտագործվում է «hace»։',
        },
      },
      {
        id: 'g5_e4',
        type: 'choice',
        prompt: {
          es: 'Trabajar en un proyecto apasionante ______ hace sentir vivos.',
          hy: 'Ոգևորող նախագծի վրա աշխատելը նրանց ստիպում է իրենց կենդանի զգալ։',
        },
        options: ['les', 'ellos', 'su', 'lo'],
        correctAnswer: 'les',
        explanation: {
          es: 'Con «hacer sentir + adjetivo» para ellos se usa «les» (o «los»). En el vídeo aparece «les hace sentir vivos».',
          hy: 'Նրանց համար օգտագործվում է «les»՝ «les hace sentir vivos»։',
        },
      },
      {
        id: 'g5_e5',
        type: 'choice',
        prompt: {
          es: 'El exceso de notificaciones te hace ______ el hilo de tus ideas.',
          hy: 'Ծանուցումների ավելցուկը ստիպում է քեզ կորցնել մտքերիդ թելը։',
        },
        options: ['pierdes', 'perder', 'perdiendo', 'perdido'],
        correctAnswer: 'perder',
        explanation: {
          es: 'Estructura causativa: hacer + infinitivo («perder»).',
          hy: 'Պատճառական կառուցվածք՝ hacer + անորոշ բայ («perder»)։',
        },
      },
    ],
  },
  {
    id: 'g6',
    number: 6,
    title: {
      es: 'El imperativo afirmativo y negativo',
      hy: 'Հրամայական եղանակ (հաստատական և ժխտական)',
    },
    formula: 'Afirmativo (tú): 3.ª pers. sing. presente (irregulares: di, haz, pon, ten, ven, sal, ve, sé) | Negativo (tú): No + presente de subjuntivo',
    explanation: {
      es: 'En la parte final del vídeo, el autor usa una serie de imperativos afirmativos en «tú» para dar consejos directos. Recuerda que «decir» es irregular («di») y que el imperativo negativo cambia siempre al presente de subjuntivo («no pierdas», «no aceptes»).',
      hy: 'Տեսանյութի վերջնամասում հեղինակն օգտագործում է «tú» դեմքի հաստատական հրամայականների շարք՝ ուղիղ խորհուրդներ տալու համար։ Հիշիր, որ «decir» բայն անկանոն է («di»), իսկ ժխտական հրամայականը միշտ կազմվում է ստորադասական ներկայով («no pierdas», «no aceptes»)։',
    },
    videoExamples: [
      { es: 'Selecciona los estímulos.', hy: 'Ընտրողաբար մոտեցիր արտաքին ազդակներին։', fromVideo: true },
      { es: 'Protege tus horas de trabajo profundo.', hy: 'Պահպանիր խոր կենտրոնացում պահանջող աշխատանքիդ ժամերը։', fromVideo: true },
      { es: 'Programa descansos. Di sí a los retos.', hy: 'Նախապես պլանավորիր հանգստի ընդմիջումները։ «Այո՛» ասա մարտահրավերներին։', fromVideo: true },
      { es: 'Elige a pocas personas. Disfruta de estar solo.', hy: 'Ընտրիր քիչ թվով մարդկանց։ Վայելիր մենակությունը։', fromVideo: true },
    ],
    extraExamples: [
      { es: 'No pierdas el tiempo en charlas que te agotan.', hy: 'Մի՛ վատնիր ժամանակդ քեզ հոգնեցնող զրույցների վրա։' },
      { es: 'No te sientas culpable por necesitar silencio.', hy: 'Քեզ մեղավոր մի՛ զգա լռության կարիք ունենալու համար։' },
    ],
    mistakes: [
      {
        wrong: 'No pierdes el tiempo con distracciones.',
        right: 'No pierdas el tiempo con distracciones.',
        explanation: {
          es: 'El imperativo negativo siempre emplea el presente de subjuntivo: «no pierdas».',
          hy: 'Ժխտական հրամայականը միշտ պահանջում է ստորադասական ներկա՝ «no pierdas»։',
        },
      },
      {
        wrong: 'Dice sí a los retos.',
        right: 'Di sí a los retos.',
        explanation: {
          es: 'El imperativo afirmativo de «decir» (tú) es irregular: «di».',
          hy: '«Decir» բայի հաստատական հրամայականը (tú) անկանոն է՝ «di»։',
        },
      },
    ],
    exercises: [
      {
        id: 'g6_e1',
        type: 'choice',
        prompt: {
          es: '______ (decir, tú) sí a los proyectos que despiertan tu curiosidad.',
          hy: '«Այո՛» ասա այն նախագծերին, որոնք արթնացնում են քո հետաքրքրասիրությունը։',
        },
        options: ['Dice', 'Di', 'Digas', 'Decir'],
        correctAnswer: 'Di',
        explanation: {
          es: 'Imperativo afirmativo irregular de «decir» para «tú»: «Di».',
          hy: '«Decir» բայի անկանոն հաստատական հրամայականը՝ «Di»։',
        },
      },
      {
        id: 'g6_e2',
        type: 'choice',
        prompt: {
          es: 'No ______ (perder, tú) tus horas más productivas mirando redes sociales.',
          hy: 'Մի՛ կորցրու քո ամենաարդյունավետ ժամերը սոցիալական ցանցերը նայելով։',
        },
        options: ['pierdes', 'pierde', 'pierdas', 'perder'],
        correctAnswer: 'pierdas',
        explanation: {
          es: 'Imperativo negativo = no + subjuntivo: «no pierdas».',
          hy: 'Ժխտական հրամայական = no + ստորադասական՝ «no pierdas»։',
        },
      },
      {
        id: 'g6_e3',
        type: 'input',
        prompt: {
          es: 'Completa en imperativo afirmativo (tú): ______ (elegir) a pocas personas brillantes.',
          hy: 'Լրացրու հաստատական հրամայականով (tú). Ընտրիր մի քանի փայլուն մարդկանց։',
        },
        correctAnswer: 'Elige',
        acceptedAnswers: ['Elige', 'elige'],
        explanation: {
          es: '«Elegir» cambia e → i en la 3.ª persona del singular: «Elige».',
          hy: '«Elegir» բայն ունի e → i հնչյունափոխություն՝ «Elige»։',
        },
      },
      {
        id: 'g6_e4',
        type: 'choice',
        prompt: {
          es: 'No ______ (aceptar, tú) todas las quedadas si necesitas recuperar energía.',
          hy: 'Մի՛ ընդունիր բոլոր հանդիպումները, եթե էներգիա վերականգնելու կարիք ունես։',
        },
        options: ['aceptas', 'acepta', 'aceptes', 'aceptando'],
        correctAnswer: 'aceptes',
        explanation: {
          es: 'Para dar un consejo negativo con «tú», usamos subjuntivo: «no aceptes».',
          hy: '«Tú» դեմքի ժխտական խորհրդի համար օգտագործվում է ստորադասականը՝ «no aceptes»։',
        },
      },
      {
        id: 'g6_e5',
        type: 'choice',
        prompt: {
          es: '______ (proteger, tú) tus bloques de silencio cada mañana.',
          hy: 'Պաշտպանիր քո լռության ժամերը ամեն առավոտ։',
        },
        options: ['Protege', 'Protejas', 'Proteges', 'Proteger'],
        correctAnswer: 'Protege',
        explanation: {
          es: 'Imperativo afirmativo regular (tú) de proteger: «Protege».',
          hy: '«Proteger» բայի հաստատական հրամայականը (tú) «Protege»-ն է։',
        },
      },
    ],
  },
  {
    id: 'g7',
    number: 7,
    title: {
      es: 'Verbos con preposición (y régimen verbal)',
      hy: 'Նախդրավոր բայեր և բայական կառավարում',
    },
    formula: 'Disfrutar de + sust./inf. | Equivaler a + sust. | Confiar en + pers./cosa | Evitar + sust./inf. (sin preposición)',
    explanation: {
      es: 'Muchos verbos en español exigen una preposición fija para introducir su complemento. «Disfrutar» lleva «de» («disfrutar de estar solo»), «equivaler» lleva «a» («equivale a ruido»), «confiar» lleva «en» («confiar en un amigo»). En cambio, «evitar» va directo sin preposición («evitar distracciones», «evitar hablar»), aunque lleva «a» personal ante personas («evitar a la gente»).',
      hy: 'Իսպաներենում շատ բայեր պահանջում են կայուն նախդիր։ «Disfrutar»-ը գործածվում է «de» նախդրով, «equivaler»-ը՝ «a»-ով, «confiar»-ը՝ «en»-ով։ Իսկ «evitar» բայը գործածվում է առանց նախդրի իրերի ու գործողությունների հետ («evitar distracciones»), բայց մարդկանց հետ ստանում է անձնական «a» («evitar a la gente»)։',
    },
    videoExamples: [
      { es: 'Una sala abarrotada equivale a ruido.', hy: 'Մարդաշատ սենյակը պարզապես աղմուկի է համարժեք։', fromVideo: true },
      { es: 'No están evitando a la gente.', hy: 'Նրանք չեն խուսափում մարդկանցից։', fromVideo: true },
      { es: 'Disfruta de estar solo el tiempo que lo necesites.', hy: 'Վայելիր մենակությունը այնքան ժամանակ, որքան դրա կարիքն ունես։', fromVideo: true },
    ],
    extraExamples: [
      { es: 'Confío plenamente en mis dos amigos más cercanos.', hy: 'Ես լիովին վստահում եմ իմ երկու ամենամտերիմ ընկերներին։' },
      { es: 'Intento evitar revisar los mensajes por la noche.', hy: 'Փորձում եմ խուսափել գիշերը հաղորդագրություններ ստուգելուց։' },
    ],
    mistakes: [
      {
        wrong: 'Confío a mi intuición.',
        right: 'Confío en mi intuición.',
        explanation: {
          es: 'El verbo «confiar» siempre rige la preposición «en».',
          hy: '«Confiar» բայը միշտ պահանջում է «en» նախդիրը։',
        },
      },
      {
        wrong: 'Evito de perder mi foco.',
        right: 'Evito perder mi foco.',
        explanation: {
          es: '«Evitar» se construye directamente con infinitivo, sin «de».',
          hy: '«Evitar» բայից հետո անորոշ բայը դրվում է ուղղակիորեն՝ առանց «de»-ի։',
        },
      },
    ],
    exercises: [
      {
        id: 'g7_e1',
        type: 'choice',
        prompt: {
          es: 'Para él, una fiesta ruidosa equivale ______ perder toda su energía.',
          hy: 'Նրա համար աղմկոտ խնջույքը համարժեք է իր ամբողջ էներգիան կորցնելուն։',
        },
        options: ['en', 'de', 'a', 'con'],
        correctAnswer: 'a',
        explanation: {
          es: '«Equivaler» rige siempre la preposición «a».',
          hy: '«Equivaler» բայը միշտ գործածվում է «a» նախդրով։',
        },
      },
      {
        id: 'g7_e2',
        type: 'choice',
        prompt: {
          es: 'Hoy quiero disfrutar ______ una tarde tranquila de lectura.',
          hy: 'Այսօր ուզում եմ վայելել ընթերցանության հանգիստ երեկոն։',
        },
        options: ['de', 'en', 'a', 'por'],
        correctAnswer: 'de',
        explanation: {
          es: '«Disfrutar de» es la forma más natural y culta usada en el vídeo.',
          hy: '«Disfrutar de»-ն տեսանյութում օգտագործված բնական ձևն է։',
        },
      },
      {
        id: 'g7_e3',
        type: 'choice',
        prompt: {
          es: 'Solo confío ______ las personas que saben escuchar con respeto.',
          hy: 'Ես վստահում եմ միայն այն մարդկանց, ովքեր կարողանում են հարգանքով լսել։',
        },
        options: ['a', 'de', 'en', 'sobre'],
        correctAnswer: 'en',
        explanation: {
          es: 'El régimen preposicional correcto es «confiar en».',
          hy: 'Ճիշտ նախդրավոր կապակցությունը «confiar en»-ն է։',
        },
      },
      {
        id: 'g7_e4',
        type: 'choice',
        prompt: {
          es: 'Cuando preparo una clase importante, evito ______ notificaciones.',
          hy: 'Երբ կարևոր դաս եմ պատրաստում, խուսափում եմ ծանուցումներ կարդալուց։',
        },
        options: ['de leer', 'a leer', 'leer', 'en leer'],
        correctAnswer: 'leer',
        explanation: {
          es: '«Evitar» + infinitivo no lleva preposición.',
          hy: '«Evitar» + անորոշ բայ կառուցվածքում նախդիր չի դրվում։',
        },
      },
      {
        id: 'g7_e5',
        type: 'input',
        prompt: {
          es: 'Escribe la preposición adecuada: No están evitando ______ la gente.',
          hy: 'Գրիր համապատասխան նախդիրը. Նրանք չեն խուսափում մարդկանցից։',
        },
        correctAnswer: 'a',
        acceptedAnswers: ['a'],
        explanation: {
          es: 'Ante un complemento directo de persona («la gente»), el español exige la «a» personal.',
          hy: 'Անձ ցույց տվող ուղիղ խնդրից առաջ («la gente») իսպաներենում պարտադիր է «a» նախդիրը։',
        },
      },
    ],
  },
  {
    id: 'g8',
    number: 8,
    title: {
      es: 'En lugar de + sustantivo o infinitivo',
      hy: 'En lugar de + գոյական կամ անորոշ բայ (փոխարեն)',
    },
    formula: 'En lugar de + [Sustantivo / Infinitivo]',
    explanation: {
      es: 'Sirve para expresar sustitución, contraste o preferencia de una opción frente a otra. Puede ir seguida directamente de un sustantivo («en lugar de cien mensajes») o de un verbo en infinitivo («en lugar de mirar el móvil»). Nunca se usa un gerundio ni un verbo conjugado después.',
      hy: 'Ծառայում է մեկ տարբերակի փոխարեն մեկ այլ տարբերակի ընտրությունը կամ նախընտրությունը արտահայտելու համար։ Կարող է ունենալ գոյական («en lugar de cien mensajes») կամ անորոշ բայ («en lugar de mirar el móvil»)։ Հետո երբեք չի դրվում խոնարհված բայ կամ դերբայ։',
    },
    videoExamples: [
      {
        es: 'Pocas personas brillantes en lugar de cien mensajes.',
        hy: 'Մի քանի փայլուն մտքի տեր մարդիկ՝ հարյուրավոր հաղորդագրությունների փոխարեն։',
        fromVideo: true,
      },
    ],
    extraExamples: [
      {
        es: 'Prefiero leer en lugar de mirar el móvil.',
        hy: 'Նախընտրում եմ կարդալ՝ հեռախոսին նայելու փոխարեն։',
      },
      {
        es: 'En lugar de aceptar por compromiso, explica con amabilidad que necesitas descansar.',
        hy: 'Պարտավորվածությունից ելնելով համաձայնելու փոխարեն՝ քաղաքավարի բացատրիր, որ հանգստի կարիք ունես։',
      },
    ],
    mistakes: [
      {
        wrong: 'Prefiero caminar en lugar de mirando la pantalla.',
        right: 'Prefiero caminar en lugar de mirar la pantalla.',
        explanation: {
          es: 'Tras una preposición («de») el verbo en español debe ir en infinitivo («mirar»).',
          hy: 'Նախդրից («de») հետո իսպաներենում բայը պետք է լինի անորոշ ձևով («mirar»)։',
        },
      },
    ],
    exercises: [
      {
        id: 'g8_e1',
        type: 'choice',
        prompt: {
          es: 'Prefiero tener una charla profunda en lugar de ______ mensajes todo el día.',
          hy: 'Նախընտրում եմ խոր զրույց ունենալ՝ ամբողջ օրը հաղորդագրություններ ուղարկելու փոխարեն։',
        },
        options: ['enviar', 'enviando', 'envío', 'enviado'],
        correctAnswer: 'enviar',
        explanation: {
          es: '«En lugar de» + infinitivo: «enviar».',
          hy: '«En lugar de»-ից հետո դրվում է անորոշ բայ՝ «enviar»։',
        },
      },
      {
        id: 'g8_e2',
        type: 'choice',
        prompt: {
          es: 'Eligió el silencio de la biblioteca ______ el ruido de la cafetería.',
          hy: 'Նա ընտրեց գրադարանի լռությունը՝ սրճարանի աղմուկի փոխարեն։',
        },
        options: ['en lugar de', 'a pesar de', 'en lugar que', 'porque de'],
        correctAnswer: 'en lugar de',
        explanation: {
          es: 'La locución preposicional correcta ante sustantivo es «en lugar de».',
          hy: 'Գոյականից առաջ ճիշտ կապակցությունը «en lugar de»-ն է։',
        },
      },
      {
        id: 'g8_e3',
        type: 'input',
        prompt: {
          es: 'Completa la locución (3 palabras): Pocas personas brillantes ______ cien mensajes.',
          hy: 'Լրացրու կապակցությունը (3 բառ). Մի քանի փայլուն մարդիկ՝ հարյուր հաղորդագրության փոխարեն։',
        },
        correctAnswer: 'en lugar de',
        acceptedAnswers: ['en lugar de', 'en vez de'],
        explanation: {
          es: '«En lugar de» (sinónimo de «en vez de») expresa sustitución o preferencia.',
          hy: '«En lugar de»-ն («en vez de»-ի հոմանիշը) արտահայտում է փոխարինում կամ նախընտրություն։',
        },
      },
      {
        id: 'g8_e4',
        type: 'choice',
        prompt: {
          es: 'En lugar de ______ a todos los planes, selecciona los que realmente disfrutes.',
          hy: 'Բոլոր առաջարկներին համաձայնելու փոխարեն՝ ընտրիր նրանք, որոնք իսկապես վայելում ես։',
        },
        options: ['dices sí', 'decir sí', 'diciendo sí', 'dicho sí'],
        correctAnswer: 'decir sí',
        explanation: {
          es: 'Después de «en lugar de» siempre empleamos infinitivo («decir sí»).',
          hy: '«En lugar de»-ից հետո միշտ օգտագործվում է անորոշ բայ («decir sí»)։',
        },
      },
      {
        id: 'g8_e5',
        type: 'choice',
        prompt: {
          es: 'Esta noche leeré un libro ______ ver televisión sin atención.',
          hy: 'Այս գիշեր գիրք կկարդամ՝ անուշադիր հեռուստացույց դիտելու փոխարեն։',
        },
        options: ['en lugar de', 'en lugar a', 'en lugar por', 'sin lugar de'],
        correctAnswer: 'en lugar de',
        explanation: {
          es: 'La forma fija invariable es «en lugar de».',
          hy: 'Կայուն և անփոփոխ ձևը «en lugar de»-ն է։',
        },
      },
    ],
  },
  {
    id: 'g9',
    number: 9,
    title: {
      es: 'Verbos de tipo gustar (encantar, parecer, importar)',
      hy: 'Gustar տիպի բայեր (encantar, parecer, importar)',
    },
    formula: '(A + persona) + me/te/le/nos/os/les + verbo (3.ª pers. sing. o pl.) + sujeto',
    explanation: {
      es: 'Con verbos como «encantar», «gustar» o «parecer», la persona que experimenta la sensación es el objeto indirecto («a las personas... les...», «a su cerebro... le...»). El verbo concuerda con lo que causa la sensación: singular si es un infinitivo o sustantivo singular («les encanta estar solas»), plural si es un sustantivo plural («las horas sociales les parecen una tortura»).',
      hy: '«Encantar», «gustar» կամ «parecer» բայերի դեպքում զգացողությունն ապրող անձը անուղղակի խնդիր է («a las personas... les...»)։ Բայը համաձայնեցվում է զգացողությունն առաջացնող երևույթի հետ՝ եզակի՝ անորոշ բայի կամ եզակի գոյականի դեպքում («les encanta estar solas»), հոգնակի՝ հոգնակի գոյականի դեպքում («las horas sociales les parecen»)։',
    },
    videoExamples: [
      { es: 'A las personas muy inteligentes les encanta estar solas.', hy: 'Շատ խելացի մարդիկ սիրում են մենակ մնալ։', fromVideo: true },
      { es: 'A su cerebro le encanta concentrarse.', hy: 'Նրանց ուղեղը սիրում է կենտրոնանալ։', fromVideo: true },
      { es: 'A ellos las horas sociales les parecen una tortura.', hy: 'Երկարատև սոցիալական շփումները նրանց համար տանջանք են թվում։', fromVideo: true },
    ],
    extraExamples: [
      { es: 'A mí me interesan mucho las conversaciones sobre psicología.', hy: 'Ինձ շատ են հետաքրքրում հոգեբանության մասին զրույցները։' },
      { es: '¿A ti te molestan las notificaciones constantes?', hy: 'Քեզ խանգարո՞ւմ են անդադար ծանուցումները։' },
    ],
    mistakes: [
      {
        wrong: 'Las personas inteligentes les encanta estar solas.',
        right: 'A las personas inteligentes les encanta estar solas.',
        explanation: {
          es: 'No olvides la preposición «a» delante de la persona cuando la mencionas al principio.',
          hy: 'Մի՛ մոռացիր «a» նախդիրը անձից առաջ, երբ այն հիշատակվում է նախադասության սկզբում։',
        },
      },
      {
        wrong: 'A ellos las horas sociales les parece una tortura.',
        right: 'A ellos las horas sociales les parecen una tortura.',
        explanation: {
          es: 'El sujeto es plural («las horas sociales»), por eso el verbo debe ir en plural: «parecen».',
          hy: 'Ենթական հոգնակի է («las horas sociales»), այդ պատճառով բայը պետք է լինի հոգնակի՝ «parecen»։',
        },
      },
    ],
    exercises: [
      {
        id: 'g9_e1',
        type: 'choice',
        prompt: {
          es: '______ su cerebro le encanta concentrarse en un solo problema.',
          hy: 'Նրա ուղեղը սիրում է կենտրոնանալ մեկ խնդրի վրա։',
        },
        options: ['A', 'De', 'En', 'Por'],
        correctAnswer: 'A',
        explanation: {
          es: 'El complemento indirecto duplicado se introduce siempre con «A».',
          hy: 'Կրկնված անուղղակի խնդիրը միշտ ներմուծվում է «A» նախդրով։',
        },
      },
      {
        id: 'g9_e2',
        type: 'choice',
        prompt: {
          es: 'A mí me ______ los retos intelectuales bien planteados.',
          hy: 'Ինձ շատ են դուր գալիս լավ ձևակերպված մտավոր մարտահրավերները։',
        },
        options: ['encanta', 'encantan', 'encanto', 'encantamos'],
        correctAnswer: 'encantan',
        explanation: {
          es: 'El sujeto es plural («los retos intelectuales») → «encantan».',
          hy: 'Ենթական հոգնակի է («los retos intelectuales») → «encantan»։',
        },
      },
      {
        id: 'g9_e3',
        type: 'choice',
        prompt: {
          es: 'A muchas personas les ______ trabajar de noche porque hay más calma.',
          hy: 'Շատ մարդիկ սիրում են գիշերն աշխատել, որովհետև ավելի հանգիստ է։',
        },
        options: ['gusta', 'gustan', 'gusto', 'gustamos'],
        correctAnswer: 'gusta',
        explanation: {
          es: 'Cuando el sujeto es un infinitivo («trabajar»), el verbo va siempre en singular: «gusta».',
          hy: 'Երբ ենթական անորոշ բայ է («trabajar»), բայը միշտ եզակի է՝ «gusta»։',
        },
      },
      {
        id: 'g9_e4',
        type: 'input',
        prompt: {
          es: 'Completa con el verbo «parecer»: A ellos las charlas superficiales les ______ (parecer) agotadoras.',
          hy: 'Լրացրու «parecer» բայով. Նրանց համար մակերեսային զրույցները հոգնեցուցիչ են թվում։',
        },
        correctAnswer: 'parecen',
        acceptedAnswers: ['parecen'],
        explanation: {
          es: 'Concuerda en plural con «las charlas superficiales»: «parecen».',
          hy: 'Հոգնակի թվով համաձայնեցվում է «las charlas superficiales»-ի հետ՝ «parecen»։',
        },
      },
      {
        id: 'g9_e5',
        type: 'choice',
        prompt: {
          es: 'A nosotros ______ importa más la calidad de los amigos que la cantidad.',
          hy: 'Մեզ համար ընկերների որակն ավելի կարևոր է, քան քանակը։',
        },
        options: ['les', 'nos', 'se', 'me'],
        correctAnswer: 'nos',
        explanation: {
          es: 'El pronombre correspondiente a «a nosotros» es «nos».',
          hy: '«A nosotros»-ին համապատասխանող դերանունը «nos»-ն է։',
        },
      },
    ],
  },
  {
    id: 'g10',
    number: 10,
    title: {
      es: 'El tiempo que + subjuntivo',
      hy: 'El tiempo que + ստորադասական եղանակ (այնքան ժամանակ, որքան...)',
    },
    formula: '[Imperativo / Futuro / Presente] + el tiempo que + [Presente de Subjuntivo]',
    explanation: {
      es: 'Cuando hablamos de una duración futura, indeterminada o abierta (que todavía no sabemos cuánto durará exactamente), después de «el tiempo que» usamos subjuntivo: «el tiempo que lo necesites», «el tiempo que quieras». En cambio, para hechos pasados ya conocidos, usaríamos indicativo («el tiempo que necesité ayer»).',
      hy: 'Երբ խոսում ենք ապագա, անորոշ կամ բաց տևողության մասին (որը դեռ հստակ հայտնի չէ), «el tiempo que»-ից հետո օգտագործվում է ստորադասական եղանակ՝ «el tiempo que lo necesites», «el tiempo que quieras»։ Մինչդեռ արդեն հայտնի անցյալ փաստերի համար օգտագործվում է սահմանական եղանակ։',
    },
    videoExamples: [
      {
        es: 'Y por último, disfruta de estar solo el tiempo que lo necesites.',
        hy: 'Եվ վերջապես, վայելիր մենակությունը այնքան ժամանակ, որքան դրա կարիքն ունես։',
        fromVideo: true,
      },
    ],
    extraExamples: [
      {
        es: 'Quédate aquí el tiempo que quieras.',
        hy: 'Մնա այստեղ այնքան ժամանակ, որքան կուզես։',
      },
      {
        es: 'Tómate el tiempo que haga falta para reflexionar antes de responder.',
        hy: 'Վերցրու այնքան ժամանակ, որքան անհրաժեշտ է՝ պատասխանելուց առաջ մտածելու համար։',
      },
    ],
    mistakes: [
      {
        wrong: 'Disfruta de estar solo el tiempo que lo necesitas.',
        right: 'Disfruta de estar solo el tiempo que lo necesites.',
        explanation: {
          es: 'Al referirse a una duración abierta y futura tras un consejo, exige subjuntivo: «necesites».',
          hy: 'Խորհրդից հետո անորոշ և ապագա տևողության համար պահանջվում է ստորադասական եղանակ՝ «necesites»։',
        },
      },
    ],
    exercises: [
      {
        id: 'g10_e1',
        type: 'choice',
        prompt: {
          es: 'Quédate en silencio el tiempo que ______ (querer, tú).',
          hy: 'Մնա լռության մեջ այնքան ժամանակ, որքան կուզես։',
        },
        options: ['quieres', 'quieras', 'querías', 'querrás'],
        correctAnswer: 'quieras',
        explanation: {
          es: 'Duración indeterminada orientada al futuro → subjuntivo «quieras».',
          hy: 'Դեպի ապագան ուղղված անորոշ տևողություն → ստորադասական «quieras»։',
        },
      },
      {
        id: 'g10_e2',
        type: 'input',
        prompt: {
          es: 'Completa con «necesitar» (tú): Disfruta de estar solo el tiempo que lo ______.',
          hy: 'Լրացրու «necesitar» բայով (tú). Վայելիր մենակությունը այնքան ժամանակ, որքան դրա կարիքն ունես։',
        },
        correctAnswer: 'necesites',
        acceptedAnswers: ['necesites'],
        explanation: {
          es: 'Presente de subjuntivo (tú) de necesitar: «necesites».',
          hy: '«Necesitar» բայի ստորադասական ներկան (tú) «necesites»-ն է։',
        },
      },
      {
        id: 'g10_e3',
        type: 'choice',
        prompt: {
          es: 'Descansa todo el tiempo que ______ (ser) necesario para recuperar fuerzas.',
          hy: 'Հանգստացիր այնքան ժամանակ, որքան անհրաժեշտ է ուժերը վերականգնելու համար։',
        },
        options: ['es', 'sea', 'fue', 'será'],
        correctAnswer: 'sea',
        explanation: {
          es: 'Con «todo el tiempo que + ser necesario» referido al futuro usamos subjuntivo: «sea».',
          hy: 'Ապագային վերաբերող «todo el tiempo que» կառուցվածքում օգտագործվում է ստորադասական՝ «sea»։',
        },
      },
      {
        id: 'g10_e4',
        type: 'choice',
        prompt: {
          es: 'Puedes usar esta sala de estudio el tiempo que ______ (preferir, tú).',
          hy: 'Կարող ես օգտվել այս ընթերցասրահից այնքան ժամանակ, որքան կնախընտրես։',
        },
        options: ['prefieres', 'prefieras', 'preferiste', 'preferirás'],
        correctAnswer: 'prefieras',
        explanation: {
          es: 'La duración depende de una decisión futura y abierta → «prefieras».',
          hy: 'Տևողությունը կախված է ապագա անորոշ որոշումից → «prefieras»։',
        },
      },
      {
        id: 'g10_e5',
        type: 'choice',
        prompt: {
          es: 'Ayer trabajé solo todo el tiempo que ______ (poder, yo) sin interrupciones.',
          hy: 'Երեկ մենակ աշխատեցի այնքան ժամանակ, որքան կարողացա՝ առանց ընդհատումների։',
        },
        options: ['pueda', 'pude', 'podré', 'puedas'],
        correctAnswer: 'pude',
        explanation: {
          es: '¡Atención! «Ayer» indica un hecho pasado concreto y ya conocido, por eso usamos indicativo: «pude».',
          hy: 'Ուշադրություն. «Ayer»-ը ցույց է տալիս կոնկրետ, արդեն տեղի ունեցած անցյալ փաստ, ուստի օգտագործվում է սահմանական՝ «pude»։',
        },
      },
    ],
  },
];
