import { VocabularyItem } from './types';

export const VOCABULARY_ITEMS: VocabularyItem[] = [
  {
    id: 'v1',
    es: 'Estar a solas',
    hy: 'Մենակ մնալ',
    category: 'Expresión',
    categoryHy: 'Արտահայտություն',
    definition: {
      es: 'Encontrarse sin la compañía de otras personas, generalmente de forma elegida y tranquila.',
      hy: 'Գտնվել առանց այլ մարդկանց ընկերակցության, սովորաբար գիտակցված և հանգիստ կերպով։',
    },
    examples: [
      {
        es: 'Necesito estar a solas media hora después del trabajo para ordenar mis ideas.',
        hy: 'Աշխատանքից հետո կես ժամ մենակ մնալու կարիք ունեմ՝ մտքերս կարգի բերելու համար։',
      },
      {
        es: 'A muchas personas creativas les resulta muy productivo estar a solas.',
        hy: 'Շատ ստեղծագործ մարդկանց համար մենակ մնալը շատ արդյունավետ է։',
      },
    ],
    synonyms: ['estar solo', 'quedarse a solas'],
    antonyms: ['estar acompañado', 'estar rodeado de gente'],
  },
  {
    id: 'v2',
    es: 'La inteligencia',
    hy: 'Ինտելեկտ',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Facultad de la mente que permite aprender, comprender, razonar y resolver problemas complejos.',
      hy: 'Մտքի ունակություն, որը թույլ է տալիս սովորել, հասկանալ, դատողություն անել և բարդ խնդիրներ լուծել։',
    },
    examples: [
      {
        es: 'La inteligencia no se mide únicamente por los resultados académicos.',
        hy: 'Ինտելեկտը միայն ուսումնական արդյունքներով չի չափվում։',
      },
      {
        es: 'La inteligencia emocional es tan valiosa como el razonamiento lógico.',
        hy: 'Հուզական ինտելեկտը նույնքան արժեքավոր է, որքան տրամաբանական մտածողությունը։',
      },
    ],
    synonyms: ['intelecto', 'capacidad mental', 'ingenio'],
    antonyms: ['torpeza', 'ignorancia'],
  },
  {
    id: 'v3',
    es: 'La soledad',
    hy: 'Մենակություն',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Estado de estar solo; puede ser una elección serena para reflexionar o una sensación de aislamiento.',
      hy: 'Մենակ լինելու վիճակ. այն կարող է լինել մտորելու գիտակցված ընտրություն կամ մեկուսացման զգացողություն։',
    },
    examples: [
      {
        es: 'Cuando la soledad es elegida, puede convertirse en un espacio de calma.',
        hy: 'Երբ մենակությունը գիտակցված ընտրություն է, այն կարող է վերածվել հանգստության տարածքի։',
      },
      {
        es: 'El vídeo reflexiona sobre la relación entre la soledad y la concentración.',
        hy: 'Տեսանյութը մտորում է մենակության և կենտրոնացման կապի մասին։',
      },
    ],
    synonyms: ['aislamiento', 'recogimiento', 'intimidad'],
    antonyms: ['compañía', 'convivencia'],
  },
  {
    id: 'v4',
    es: 'La timidez',
    hy: 'Ամաչկոտություն',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Sentimiento de inseguridad o vergüenza al relacionarse con desconocidos o hablar en público.',
      hy: 'Անվստահության կամ ամոթի զգացում անծանոթների հետ շփվելիս կամ հանրության առջև խոսելիս։',
    },
    examples: [
      {
        es: 'Preferir el silencio no siempre es señal de timidez.',
        hy: 'Լռությունը նախընտրելը միշտ չէ, որ ամաչկոտության նշան է։',
      },
      {
        es: 'Con los años aprendió a superar su timidez en las reuniones.',
        hy: 'Տարիների ընթացքում նա սովորեց հաղթահարել իր ամաչկոտությունը հանդիպումների ժամանակ։',
      },
    ],
    synonyms: ['vergüenza', 'retraimiento', 'reserva'],
    antonyms: ['seguridad', 'desenvoltura', 'extroversión'],
  },
  {
    id: 'v5',
    es: 'El cerebro',
    hy: 'Ուղեղ',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Órgano principal del sistema nervioso que coordina el pensamiento, la memoria y las emociones.',
      hy: 'Նյարդային համակարգի գլխավոր օրգանը, որը համակարգում է մտածողությունը, հիշողությունը և զգացմունքները։',
    },
    examples: [
      {
        es: 'El cerebro necesita descansos regulares para consolidar lo que aprende.',
        hy: 'Ուղեղը կանոնավոր հանգստի կարիք ունի՝ սովորածն ամրապնդելու համար։',
      },
      {
        es: 'A su cerebro le encanta analizar situaciones desde diferentes ángulos.',
        hy: 'Նրա ուղեղը սիրում է վերլուծել իրավիճակները տարբեր տեսանկյուններից։',
      },
    ],
    synonyms: ['mente', 'encéfalo'],
    antonyms: [],
  },
  {
    id: 'v6',
    es: 'La cognición',
    hy: 'Ճանաչողություն',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Conjunto de procesos mentales mediante los cuales percibimos, procesamos y comprendemos la información.',
      hy: 'Մտավոր գործընթացների ամբողջություն, որոնց միջոցով մենք ընկալում, մշակում և հասկանում ենք տեղեկատվությունը։',
    },
    examples: [
      {
        es: 'La cognición introspectiva implica observar nuestros propios pensamientos.',
        hy: 'Ինքնավերլուծական ճանաչողությունը ենթադրում է սեփական մտքերին հետևել։',
      },
      {
        es: 'El sueño insuficiente afecta directamente a la cognición y a la memoria.',
        hy: 'Անբավարար քունը անմիջականորեն ազդում է ճանաչողության և հիշողության վրա։',
      },
    ],
    synonyms: ['conocimiento', 'percepción', 'entendimiento'],
    antonyms: ['desconocimiento'],
  },
  {
    id: 'v7',
    es: 'La dopamina',
    hy: 'Դոպամին',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Neurotransmisor asociado a la motivación, el placer y el sistema de recompensa del cerebro.',
      hy: 'Նեյրոմեդիատոր, որը կապված է մոտիվացիայի, հաճույքի և ուղեղի պարգևատրման համակարգի հետ։',
    },
    examples: [
      {
        es: 'Resolver un problema complejo puede generar una liberación de dopamina.',
        hy: 'Բարդ խնդիր լուծելը կարող է դոպամինի արտազատում առաջացնել։',
      },
      {
        es: 'Algunas personas experimentan un aumento de dopamina al conversar en grupo.',
        hy: 'Որոշ մարդիկ խմբային զրույցների ժամանակ դոպամինի աճ են զգում։',
      },
    ],
    synonyms: ['neurotransmisor de la motivación'],
    antonyms: [],
  },
  {
    id: 'v8',
    es: 'La recompensa',
    hy: 'Պարգև, պարգևատրում',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Satisfacción, beneficio o premio que se recibe como resultado de un esfuerzo o una acción.',
      hy: 'Բավարարվածություն, օգուտ կամ պարգև, որը ստացվում է ջանքի կամ գործողության արդյունքում։',
    },
    examples: [
      {
        es: 'Terminar un texto difícil ofrece una gran recompensa intelectual.',
        hy: 'Բարդ տեքստն ավարտելը մեծ մտավոր պարգևատրում է տալիս։',
      },
      {
        es: 'Cuantas menos distracciones tiene, mayor es la recompensa que siente.',
        hy: 'Որքան քիչ են շեղող գործոնները, այնքան մեծ է նրա զգացած պարգևատրումը։',
      },
    ],
    synonyms: ['premio', 'gratificación', 'satisfacción'],
    antonyms: ['castigo', 'frustración'],
  },
  {
    id: 'v9',
    es: 'El coeficiente intelectual',
    hy: 'Ինտելեկտի գործակից',
    category: 'Locución nominal',
    categoryHy: 'Գոյականական կապակցություն',
    definition: {
      es: 'Puntuación obtenida en pruebas estandarizadas que evalúan ciertas habilidades cognitivas.',
      hy: 'Ստանդարտացված թեստերում ստացված ցուցանիշ, որը գնահատում է որոշակի ճանաչողական ունակություններ։',
    },
    examples: [
      {
        es: 'El vídeo habla sobre personas con un coeficiente intelectual alto.',
        hy: 'Տեսանյութը պատմում է ինտելեկտի բարձր գործակից ունեցող մարդկանց մասին։',
      },
      {
        es: 'Muchos especialistas señalan que el coeficiente intelectual no lo explica todo.',
        hy: 'Շատ մասնագետներ նշում են, որ ինտելեկտի գործակիցն ամեն ինչ չի բացատրում։',
      },
    ],
    synonyms: ['cociente intelectual', 'CI'],
    antonyms: [],
  },
  {
    id: 'v10',
    es: 'El patrón',
    hy: 'Օրինաչափություն',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Estructura, modelo o regularidad que se repite en datos, conductas o fenómenos.',
      hy: 'Կառուցվածք, մոդել կամ կանոնավորություն, որը կրկնվում է տվյալների, վարքի կամ երևույթների մեջ։',
    },
    examples: [
      {
        es: 'Descubrir un patrón oculto en los datos resulta muy estimulante.',
        hy: 'Տվյալների մեջ թաքնված օրինաչափություն հայտնաբերելը շատ խթանող է։',
      },
      {
        es: 'En el aprendizaje de idiomas, reconocer patrones gramaticales acelera el progreso.',
        hy: 'Լեզուներ սովորելիս քերականական օրինաչափությունները ճանաչելն արագացնում է առաջընթացը։',
      },
    ],
    synonyms: ['modelo', 'estructura', 'regularidad'],
    antonyms: ['caos', 'desorden'],
  },
  {
    id: 'v11',
    es: 'El rompecabezas',
    hy: 'Գլուխկոտրուկ',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Juego de piezas o problema mental ingenioso que exige paciencia y lógica para resolverse.',
      hy: 'Խաղ կամ հնարամիտ մտավոր խնդիր, որը լուծելու համար համբերություն և տրամաբանություն է պահանջվում։',
    },
    examples: [
      {
        es: 'Para ella, organizar un proyecto complejo es como armar un rompecabezas.',
        hy: 'Նրա համար բարդ նախագիծ կազմակերպելը գլուխկոտրուկ հավաքելու նման է։',
      },
      {
        es: 'Algunas mentes obtienen placer resolviendo rompecabezas durante horas.',
        hy: 'Որոշ մարդիկ հաճույք են ստանում ժամերով գլուխկոտրուկներ լուծելով։',
      },
    ],
    synonyms: ['acertijo', 'enigma', 'puzle'],
    antonyms: ['evidencia', 'obviedad'],
  },
  {
    id: 'v12',
    es: 'La charla superficial',
    hy: 'Մակերեսային զրույց',
    category: 'Locución nominal',
    categoryHy: 'Գոյականական կապակցություն',
    definition: {
      es: 'Conversación breve y ligera sobre temas cotidianos sin entrar en reflexiones profundas.',
      hy: 'Կարճ և թեթև զրույց առօրյա թեմաների մասին՝ առանց խոր մտորումների մեջ մտնելու։',
    },
    examples: [
      {
        es: 'Después de una hora de charla superficial, suele sentirse agotado.',
        hy: 'Մեկ ժամ մակերեսային զրույցից հետո նա սովորաբար ուժասպառ է զգում իրեն։',
      },
      {
        es: 'La charla superficial sirve para romper el hielo, pero no siempre satisface.',
        hy: 'Մակերեսային զրույցն օգնում է սառույցը կոտրել, բայց միշտ չէ, որ բավարարում է։',
      },
    ],
    synonyms: ['conversación trivial', 'charla ligera'],
    antonyms: ['conversación profunda', 'diálogo reflexivo'],
  },
  {
    id: 'v13',
    es: 'Concentrarse',
    hy: 'Կենտրոնանալ',
    category: 'Verbo pronominal',
    categoryHy: 'Դերանվանական բայ',
    definition: {
      es: 'Dirigir toda la atención y los recursos mentales hacia una única tarea o idea.',
      hy: 'Ամբողջ ուշադրությունն ու մտավոր ռեսուրսներն ուղղել մեկ խնդրի կամ գաղափարի վրա։',
    },
    examples: [
      {
        es: 'Me cuesta concentrarme cuando hay varias conversaciones al mismo tiempo.',
        hy: 'Ինձ համար դժվար է կենտրոնանալ, երբ միաժամանակ մի քանի զրույց է ընթանում։',
      },
      {
        es: 'Silenciar el teléfono ayuda enormemente a concentrarse en la lectura.',
        hy: 'Հեռախոսն անձայն դնելը մեծապես օգնում է կենտրոնանալ ընթերցանության վրա։',
      },
    ],
    synonyms: ['enfocarse', 'centrarse', 'atender'],
    antonyms: ['distraerse', 'dispersarse'],
  },
  {
    id: 'v14',
    es: 'La distracción',
    hy: 'Ուշադրությունը շեղող գործոն',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Cualquier estímulo, ruido o interrupción que desvía la atención de la actividad principal.',
      hy: 'Ցանկացած ազդակ, աղմուկ կամ ընդհատում, որը շեղում է ուշադրությունը հիմնական գործից։',
    },
    examples: [
      {
        es: 'Las notificaciones constantes son la mayor distracción en el trabajo diario.',
        hy: 'Անդադար ծանուցումներն առօրյա աշխատանքում ուշադրությունը շեղող ամենամեծ գործոնն են։',
      },
      {
        es: 'Trabajar sin ninguna distracción permite terminar en la mitad de tiempo.',
        hy: 'Առանց որևէ շեղող գործոնի աշխատելը թույլ է տալիս գործն ավարտել կես ժամանակում։',
      },
    ],
    synonyms: ['interrupción', 'despiste', 'desconcentración'],
    antonyms: ['concentración', 'foco', 'atención'],
  },
  {
    id: 'v15',
    es: 'Abarrotado',
    hy: 'Մարդաշատ, լեփ-լեցուն',
    category: 'Adjetivo',
    categoryHy: 'Ածական',
    definition: {
      es: 'Completamente lleno de personas o cosas, hasta el punto de resultar agobiante.',
      hy: 'Մարդկանցով կամ իրերով լիովին լցված՝ մինչև ծանրաբեռնվածության աստիճան։',
    },
    examples: [
      {
        es: 'Evito ir a cafeterías abarrotadas cuando necesito estudiar español.',
        hy: 'Ես խուսափում եմ մարդաշատ սրճարաններ գնալուց, երբ պետք է իսպաներեն սովորեմ։',
      },
      {
        es: 'El salón estaba abarrotado y casi no se podía escuchar al ponente.',
        hy: 'Դահլիճը լեփ-լեցուն էր, և գրեթե անհնար էր լսել բանախոսին։',
      },
    ],
    synonyms: ['lleno a rebosar', 'atestado', 'concurrido'],
    antonyms: ['vacío', 'despejado', 'desierto'],
  },
  {
    id: 'v16',
    es: 'Equivaler a',
    hy: 'Համարժեք լինել',
    category: 'Verbo con preposición',
    categoryHy: 'Նախդրավոր բայ',
    definition: {
      es: 'Tener el mismo valor, efecto o significado que otra cosa en una situación determinada.',
      hy: 'Որոշակի իրավիճակում ունենալ նույն արժեքը, ազդեցությունը կամ իմաստը, ինչ մեկ այլ բան։',
    },
    examples: [
      {
        es: 'Para algunas personas, una fiesta muy ruidosa equivale a una jornada agotadora.',
        hy: 'Որոշ մարդկանց համար շատ աղմկոտ խնջույքը համարժեք է հոգնեցուցիչ աշխատանքային օրվա։',
      },
      {
        es: 'Decir que no a un compromiso innecesario equivale a cuidar tu bienestar.',
        hy: 'Անհարկի պարտավորությանը «ոչ» ասելը համարժեք է սեփական բարեկեցության մասին հոգալուն։',
      },
    ],
    synonyms: ['corresponder a', 'significar', 'ser igual a'],
    antonyms: ['diferir de', 'oponerse a'],
  },
  {
    id: 'v17',
    es: 'La gestión energética',
    hy: 'Էներգիայի կառավարում',
    category: 'Locución nominal',
    categoryHy: 'Գոյականական կապակցություն',
    definition: {
      es: 'Capacidad de administrar conscientemente el esfuerzo mental, emocional y social para no agotarse.',
      hy: 'Մտավոր, հուզական և սոցիալական ուժերը գիտակցաբար բաշխելու կարողություն՝ չհյուծվելու համար։',
    },
    examples: [
      {
        es: 'Rechazar una invitación cuando estás cansado es una forma sana de gestión energética.',
        hy: 'Հոգնած ժամանակ հրավերից հրաժարվելը էներգիայի կառավարման առողջ ձև է։',
      },
      {
        es: 'Una buena gestión energética mejora tanto el rendimiento como el humor.',
        hy: 'Էներգիայի լավ կառավարումը բարելավում է թե՛ արդյունավետությունը, թե՛ տրամադրությունը։',
      },
    ],
    synonyms: ['administración de la energía', 'autocuidado mental'],
    antonyms: ['desgaste', 'agotamiento'],
  },
  {
    id: 'v18',
    es: 'La tortura',
    hy: 'Տանջանք',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'En sentido figurado, situación extremadamente molesta, pesada o difícil de soportar.',
      hy: 'Փոխաբերական իմաստով՝ ծայրահեղ տհաճ, ծանր կամ դժվար տանելի իրավիճակ։',
    },
    examples: [
      {
        es: 'Para alguien exhausto, tres horas de charla obligatoria pueden parecer una tortura.',
        hy: 'Ուժասպառ մարդու համար երեք ժամ պարտադիր զրույցը կարող է տանջանք թվալ։',
      },
      {
        es: 'Esperar sin nada que leer le parecía una auténtica tortura.',
        hy: 'Առանց որևէ ընթերցելու բանի սպասելը նրան իսկական տանջանք էր թվում։',
      },
    ],
    synonyms: ['suplicio', 'tormento', 'calvario'],
    antonyms: ['placer', 'deleite', 'alivio'],
  },
  {
    id: 'v19',
    es: 'La madrugada',
    hy: 'Լուսադեմից առաջ ընկած ժամեր',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Periodo de tiempo comprendido entre la medianoche y el amanecer.',
      hy: 'Կեսգիշերից մինչև արևածագ ընկած ժամանակահատվածը։',
    },
    examples: [
      {
        es: 'A veces las mejores ideas surgen en el silencio de la madrugada.',
        hy: 'Երբեմն լավագույն գաղափարները ծնվում են լուսադեմից առաջ տիրող լռության մեջ։',
      },
      {
        es: 'Se quedó escribiendo su ensayo hasta las tres de la madrugada.',
        hy: 'Նա մնաց իր շարադրությունը գրելու մինչև գիշերվա ժամը երեքը։',
      },
    ],
    synonyms: ['alba', 'horas nocturnas tardías'],
    antonyms: ['mediodía', 'atardecer'],
  },
  {
    id: 'v20',
    es: 'Evitar',
    hy: 'Խուսափել',
    category: 'Verbo transitivo',
    categoryHy: 'Անցողական բայ',
    definition: {
      es: 'Apartarse de algo o impedir que ocurra una situación no deseada.',
      hy: 'Հեռու մնալ ինչ-որ բանից կամ կանխել անցանկալի իրավիճակի առաջացումը։',
    },
    examples: [
      {
        es: 'No están evitando a la gente por desprecio, sino cuidando su concentración.',
        hy: 'Նրանք մարդկանցից չեն խուսափում արհամարհանքի պատճառով, այլ պահպանում են իրենց կենտրոնացումը։',
      },
      {
        es: 'Intento evitar revisar el móvil durante la primera hora de la mañana.',
        hy: 'Փորձում եմ խուսափել առավոտյան առաջին ժամին հեռախոսը ստուգելուց։',
      },
    ],
    synonyms: ['eludir', 'esquivar', 'prevenir'],
    antonyms: ['buscar', 'afrontar', 'provocar'],
  },
  {
    id: 'v21',
    es: 'Proteger',
    hy: 'Պաշտպանել',
    category: 'Verbo transitivo',
    categoryHy: 'Անցողական բայ',
    definition: {
      es: 'Cuidar o resguardar algo valioso para evitar que sufra daño o interrupciones.',
      hy: 'Խնամել կամ պահպանել որևէ արժեքավոր բան՝ վնասից կամ խանգարումներից զերծ պահելու համար։',
    },
    examples: [
      {
        es: 'Es fundamental proteger tus horas de trabajo profundo en la agenda.',
        hy: 'Կարևոր է օրակարգում պաշտպանել խոր աշխատանքի քո ժամերը։',
      },
      {
        es: 'Poner límites claros ayuda a proteger nuestra salud mental.',
        hy: 'Հստակ սահմաններ դնելն օգնում է պաշտպանել մեր հոգեկան առողջությունը։',
      },
    ],
    synonyms: ['resguardar', 'cuidar', 'defender'],
    antonyms: ['descuidar', 'exponer', 'abandonar'],
  },
  {
    id: 'v22',
    es: 'El estímulo',
    hy: 'Ազդակ',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Factor externo o interno que provoca una reacción sensorial, emocional o intelectual.',
      hy: 'Արտաքին կամ ներքին գործոն, որը զգայական, հուզական կամ մտավոր արձագանք է առաջացնում։',
    },
    examples: [
      {
        es: 'Vivimos rodeados de demasiados estímulos visuales y sonoros.',
        hy: 'Մենք ապրում ենք չափազանց շատ տեսողական և ձայնային ազդակներով շրջապատված։',
      },
      {
        es: 'Aprender a seleccionar los estímulos mejora notablemente la claridad mental.',
        hy: 'Ազդակներն ընտրել սովորելը նկատելիորեն բարելավում է մտքի հստակությունը։',
      },
    ],
    synonyms: ['impulso', 'incentivo', 'señal'],
    antonyms: ['apatía', 'freno'],
  },
  {
    id: 'v23',
    es: 'El reto',
    hy: 'Մարտահրավեր',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Objetivo o situación difícil que exige esfuerzo y permite crecer al superarlo.',
      hy: 'Դժվար նպատակ կամ իրավիճակ, որը ջանք է պահանջում և հաղթահարելիս զարգացում է ապահովում։',
    },
    examples: [
      {
        es: 'Dominar el subjuntivo en español es un reto apasionante en el nivel B2.',
        hy: 'Իսպաներենի ստորադասական եղանակին տիրապետելը B2 մակարդակում հետաքրքիր մարտահրավեր է։',
      },
      {
        es: 'El autor del vídeo aconseja decir sí a los retos que nos motivan.',
        hy: 'Տեսանյութի հեղինակը խորհուրդ է տալիս «այո» ասել մեզ ոգևորող մարտահրավերներին։',
      },
    ],
    synonyms: ['desafío', 'prueba', 'objetivo exigente'],
    antonyms: ['facilidad', 'rutina'],
  },
  {
    id: 'v24',
    es: 'La quedada',
    hy: 'Հանդիպում',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Reunión informal acordada entre amigos o conocidos para pasar un rato juntos.',
      hy: 'Ընկերների կամ ծանոթների միջև պայմանավորված ոչ պաշտոնական հանդիպում՝ միասին ժամանակ անցկացնելու համար։',
    },
    examples: [
      {
        es: 'A veces conviene decir no a una quedada si realmente necesitas descansar.',
        hy: 'Երբեմն արժե «ոչ» ասել հանդիպմանը, եթե իսկապես հանգստանալու կարիք ունես։',
      },
      {
        es: 'Organizamos una quedada tranquila el viernes para hablar sobre libros.',
        hy: 'Ուրբաթ օրը հանգիստ հանդիպում կազմակերպեցինք՝ գրքերի մասին խոսելու համար։',
      },
    ],
    synonyms: ['reunión informal', 'encuentro', 'cita con amigos'],
    antonyms: ['desencuentro'],
  },
  {
    id: 'v25',
    es: 'Brillante',
    hy: 'Փայլուն',
    category: 'Adjetivo',
    categoryHy: 'Ածական',
    definition: {
      es: 'Que destaca extraordinariamente por su inteligencia, talento, claridad o lucidez.',
      hy: 'Ով կամ ինչն առանձնապես աչքի է ընկնում իր ինտելեկտով, տաղանդով, հստակությամբ կամ պայծառ մտքով։',
    },
    examples: [
      {
        es: 'Prefiere conversar con dos personas brillantes que responder a cien mensajes.',
        hy: 'Նա նախընտրում է զրուցել երկու փայլուն մտքի տեր մարդու հետ, քան պատասխանել հարյուր հաղորդագրության։',
      },
      {
        es: 'Presentó una idea brillante durante el debate sobre la creatividad.',
        hy: 'Ստեղծագործականության մասին բանավեճի ընթացքում նա փայլուն գաղափար ներկայացրեց։',
      },
    ],
    synonyms: ['lúcido', 'sobresaliente', 'genial'],
    antonyms: ['mediocre', 'opaco'],
  },
  {
    id: 'v26',
    es: 'En lugar de',
    hy: 'Փոխարեն',
    category: 'Locución preposicional',
    categoryHy: 'Նախդրական կապակցություն',
    definition: {
      es: 'Expresión que indica sustitución o preferencia de una opción frente a otra.',
      hy: 'Արտահայտություն, որը ցույց է տալիս մեկ տարբերակի փոխարինումը կամ նախընտրությունը մյուսի համեմատ։',
    },
    examples: [
      {
        es: 'Elige leer un buen ensayo en lugar de navegar sin rumbo por las redes.',
        hy: 'Ընտրիր լավ էսսե կարդալ՝ սոցիալական ցանցերում աննպատակ թերթելու փոխարեն։',
      },
      {
        es: 'En lugar de aceptar todos los planes, selecciona los que te aporten valor.',
        hy: 'Բոլոր առաջարկներն ընդունելու փոխարեն՝ ընտրիր նրանք, որոնք քեզ արժեք են տալիս։',
      },
    ],
    synonyms: ['en vez de', 'por oposición a'],
    antonyms: ['además de', 'junto con'],
  },
  {
    id: 'v27',
    es: 'Disfrutar de',
    hy: 'Վայելել',
    category: 'Verbo con preposición',
    categoryHy: 'Նախդրավոր բայ',
    definition: {
      es: 'Sentir placer, alegría o plenitud al experimentar una actividad o un momento.',
      hy: 'Հաճույք, ուրախություն կամ լիարժեքություն զգալ որևէ գործունեություն կամ պահ ապրելիս։',
    },
    examples: [
      {
        es: 'Aprende a disfrutar de tu propia compañía sin sentir culpa.',
        hy: 'Սովորիր վայելել քո սեփական ընկերակցությունը՝ առանց մեղքի զգացումի։',
      },
      {
        es: 'Disfrutamos mucho de la conversación porque ambos escuchábamos con atención.',
        hy: 'Մենք շատ վայելեցինք զրույցը, քանի որ երկուսս էլ ուշադիր լսում էինք։',
      },
    ],
    synonyms: ['gozar de', 'saborear', 'aprovechar'],
    antonyms: ['sufrir', 'padecer', 'detestar'],
  },
  {
    id: 'v28',
    es: 'Establecer límites',
    hy: 'Սահմաններ դնել',
    category: 'Expresión',
    categoryHy: 'Արտահայտություն',
    definition: {
      es: 'Comunicar de forma respetuosa y firme hasta dónde estamos dispuestos a llegar con nuestro tiempo o energía.',
      hy: 'Հարգալից և հաստատակամ կերպով հաղորդել, թե որքանով ենք պատրաստ տրամադրել մեր ժամանակն ու էներգիան։',
    },
    examples: [
      {
        es: 'Establecer límites claros fortalece las relaciones sinceras a largo plazo.',
        hy: 'Հստակ սահմաններ դնելը երկարաժամկետ հեռանկարում ամրապնդում է անկեղծ հարաբերությունները։',
      },
      {
        es: 'Al principio me costaba establecer límites, pero ahora me siento más sereno.',
        hy: 'Սկզբում ինձ համար դժվար էր սահմաններ դնել, բայց հիմա ինձ ավելի հանգիստ եմ զգում։',
      },
    ],
    synonyms: ['poner límites', 'marcar fronteras saludables'],
    antonyms: ['ceder siempre', 'no saber decir no'],
  },
  {
    id: 'v29',
    es: 'Recuperar la energía',
    hy: 'Վերականգնել էներգիան',
    category: 'Expresión',
    categoryHy: 'Արտահայտություն',
    definition: {
      es: 'Recobrar el vigor físico, mental y emocional tras un periodo de esfuerzo o mucha interacción.',
      hy: 'Վերագտնել ֆիզիկական, մտավոր և հուզական ուժերը ջանքից կամ շատ շփումից հետո։',
    },
    examples: [
      {
        es: 'Un paseo tranquilo en silencio me ayuda a recuperar la energía rápidamente.',
        hy: 'Լռության մեջ հանգիստ զբոսանքն օգնում է ինձ արագ վերականգնել էներգիան։',
      },
      {
        es: 'Cada persona tiene su propia manera de recuperar la energía al final del día.',
        hy: 'Յուրաքանչյուր մարդ օրվա վերջում էներգիան վերականգնելու իր ձևն ունի։',
      },
    ],
    synonyms: ['recargar pilas', 'reponer fuerzas'],
    antonyms: ['agotarse', 'desgastarse'],
  },
  {
    id: 'v30',
    es: 'La confianza',
    hy: 'Վստահություն',
    category: 'Sustantivo',
    categoryHy: 'Գոյական',
    definition: {
      es: 'Seguridad firme que se tiene en la sinceridad, lealtad o capacidad de alguien o de uno mismo.',
      hy: 'Ամուր վստահություն մեկի կամ սեփական անձի անկեղծության, հավատարմության կամ կարողության նկատմամբ։',
    },
    examples: [
      {
        es: 'Prefiero tener tres amigos de plena confianza que cincuenta conocidos.',
        hy: 'Ես նախընտրում եմ ունենալ լիակատար վստահության արժանի երեք ընկեր, քան հիսուն ծանոթ։',
      },
      {
        es: 'La confianza se construye poco a poco con coherencia y escucha activa.',
        hy: 'Վստահությունը կառուցվում է աստիճանաբար՝ հետևողականությամբ և ուշադիր լսելով։',
      },
    ],
    synonyms: ['seguridad', 'fe', 'credibilidad'],
    antonyms: ['desconfianza', 'recelo', 'duda'],
  },
];
