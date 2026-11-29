import {
  BilingualText,
  ListeningChoice,
  ListeningFill,
  ListeningOpenQuestion,
  ListeningSequenceTask,
  ListeningTrueFalse,
} from './types';

export const LISTENING_TRUE_FALSE: ListeningTrueFalse[] = [
  {
    id: 'tf1',
    statement: {
      es: 'Según el vídeo, las personas muy inteligentes prefieren estar solas porque son tímidas.',
      hy: 'Ըստ տեսանյութի՝ շատ խելացի մարդիկ նախընտրում են մենակ մնալ, որովհետև ամաչկոտ են։',
    },
    answer: false,
    explanation: {
      es: 'Falso. El vídeo dice explícitamente: «Y no porque sean tímidas, sino porque sus cerebros están programados de manera diferente».',
      hy: 'Սխալ է։ Տեսանյութն ուղիղ ասում է. «Եվ ոչ թե այն պատճառով, որ նրանք ամաչկոտ են, այլ որովհետև նրանց ուղեղն այլ կերպ է ծրագրավորված»։',
    },
  },
  {
    id: 'tf2',
    statement: {
      es: 'El concepto que menciona el narrador para describir este fenómeno es «cognición introspectiva».',
      hy: 'Հասկացությունը, որը հիշատակում է հեղինակն այս երևույթը նկարագրելու համար, «ինքնավերլուծական ճանաչողությունն» է։',
    },
    answer: true,
    explanation: {
      es: 'Verdadero. En el segundo 0:07 se menciona: «Los psicólogos lo llaman cognición introspectiva».',
      hy: 'Ճիշտ է։ 0:07 վայրկյանին նշվում է. «Հոգեբանները դա անվանում են ինքնավերլուծական ճանաչողություն»։',
    },
  },
  {
    id: 'tf3',
    statement: {
      es: 'Para la mayoría de las personas, la conexión social provoca un aumento de dopamina.',
      hy: 'Մարդկանց մեծամասնության համար սոցիալական շփումն առաջացնում է դոպամինի աճ։',
    },
    answer: true,
    explanation: {
      es: 'Verdadero. El texto afirma que la mayoría experimentan un aumento de dopamina con la conexión social.',
      hy: 'Ճիշտ է։ Տեքստը պնդում է, որ մեծամասնության մոտ սոցիալական շփման ընթացքում դոպամինի մակարդակը բարձրանում է։',
    },
  },
  {
    id: 'tf4',
    statement: {
      es: 'El narrador sostiene que una charla superficial ilumina más que el trabajo profundo.',
      hy: 'Պատմողը պնդում է, որ մակերեսային զրույցն ավելի է ոգևորում, քան խոր աշխատանքը։',
    },
    answer: false,
    explanation: {
      es: 'Falso. Dice exactamente lo contrario: «El trabajo profundo les ilumina mucho más que una charla superficial».',
      hy: 'Սխալ է։ Ասում է ճիշտ հակառակը. «Խոր կենտրոնացում պահանջող աշխատանքը նրանց շատ ավելի է ոգևորում, քան մակերեսային զրույցը»։',
    },
  },
  {
    id: 'tf5',
    statement: {
      es: 'En el vídeo, cuantas más distracciones hay, mayor es la recompensa mental.',
      hy: 'Տեսանյութում՝ որքան շատ են շեղող գործոնները, այնքան մեծ է մտավոր պարգևատրումը։',
    },
    answer: false,
    explanation: {
      es: 'Falso. La frase del vídeo es: «Cuantas menos distracciones, mayor recompensa».',
      hy: 'Սխալ է։ Տեսանյութի նախադասությունն է. «Որքան քիչ են ուշադրությունը շեղող գործոնները, այնքան մեծ է ստացվող հաճույքը»։',
    },
  },
  {
    id: 'tf6',
    statement: {
      es: 'Una pregunta difícil se compara metafóricamente con «música para sus oídos».',
      hy: 'Բարդ հարցը փոխաբերաբար համեմատվում է «իրենց ականջների համար երաժշտության» հետ։',
    },
    answer: true,
    explanation: {
      es: 'Verdadero. Frente a una sala abarrotada que equivale a ruido, una pregunta difícil «es música para sus oídos».',
      hy: 'Ճիշտ է։ Մարդաշատ սենյակի դիմաց, որը համարժեք է աղմուկի, բարդ հարցը «երաժշտություն է նրանց ականջների համար»։',
    },
  },
  {
    id: 'tf7',
    statement: {
      es: 'El vídeo afirma que estas personas son asociales y rechazan todo tipo de contacto humano.',
      hy: 'Տեսանյութը պնդում է, որ այս մարդիկ չեն սիրում շփվել և մերժում են ցանկացած մարդկային կապ։',
    },
    answer: false,
    explanation: {
      es: 'Falso. Aclara claramente: «Y no es que sean asociales. Es simplemente gestión energética».',
      hy: 'Սխալ է։ Հստակ բացատրում է. «Եվ այնպես չէ, որ նրանք չեն սիրում շփվել։ Նրանք պարզապես կառավարում են իրենց էներգիան»։',
    },
  },
  {
    id: 'tf8',
    statement: {
      es: 'Trabajar en un proyecto complicado a las tres de la madrugada les hace sentir vivos.',
      hy: 'Գիշերվա ժամը երեքին բարդ նախագծի վրա աշխատելը նրանց ստիպում է զգալ, որ իսկապես ապրում են։',
    },
    answer: true,
    explanation: {
      es: 'Verdadero. Aparece literalmente entre los segundos 0:44 y 0:49.',
      hy: 'Ճիշտ է։ Դա բառացիորեն հնչում է 0:44-ից 0:49 վայրկյանների միջև։',
    },
  },
  {
    id: 'tf9',
    statement: {
      es: 'Al final se recomienda aceptar todas las quedadas y responder a cien mensajes diarios.',
      hy: 'Վերջում խորհուրդ է տրվում ընդունել բոլոր հանդիպումները և օրական հարյուր հաղորդագրության պատասխանել։',
    },
    answer: false,
    explanation: {
      es: 'Falso. Recomienda dar más noes a las quedadas y elegir «pocas personas brillantes en lugar de cien mensajes».',
      hy: 'Սխալ է։ Խորհուրդ է տալիս ավելի հաճախ «ոչ» ասել հանդիպումներին և ընտրել «մի քանի փայլուն մտքի տեր մարդկանց՝ հարյուրավոր հաղորդագրությունների փոխարեն»։',
    },
  },
  {
    id: 'tf10',
    statement: {
      es: 'El último consejo del vídeo invita a disfrutar de estar solo el tiempo que sea necesario.',
      hy: 'Տեսանյութի վերջին խորհուրդը հրավիրում է վայելել մենակությունը այնքան ժամանակ, որքան անհրաժեշտ է։',
    },
    answer: true,
    explanation: {
      es: 'Verdadero. Cierra con: «Y por último, disfruta de estar solo el tiempo que lo necesites».',
      hy: 'Ճիշտ է։ Ավարտվում է հետևյալով. «Եվ վերջապես, վայելիր մենակությունը այնքան ժամանակ, որքան դրա կարիքն ունես»։',
    },
  },
];

export const LISTENING_MULTIPLE_CHOICE: ListeningChoice[] = [
  {
    id: 'mc1',
    question: {
      es: '¿De qué obtienen recompensa las personas con un alto coeficiente intelectual según el narrador?',
      hy: 'Ըստ հեղինակի՝ ինչի՞ց են պարգևատրում ստանում բարձր ինտելեկտի գործակից ունեցող մարդիկ։',
    },
    options: [
      { es: 'De las fiestas multitudinarias y la fama', hy: 'Մեծ խնջույքներից և փառքից' },
      { es: 'De los problemas, los patrones y los rompecabezas', hy: 'Խնդիրներից, օրինաչափություններից և գլուխկոտրուկներից' },
      { es: 'De las charlas breves sobre el tiempo', hy: 'Եղանակի մասին կարճ զրույցներից' },
      { es: 'De revisar las redes sociales cada minuto', hy: 'Ամեն րոպե սոցիալական ցանցերը ստուգելուց' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'En el fragmento 0:16 se menciona literalmente: «obtienen la misma recompensa de los problemas, de los patrones, de los rompecabezas».',
      hy: '0:16 հատվածում բառացի նշվում է. «նույն հաճույքն են ստանում խնդիրներ լուծելուց, օրինաչափություններ բացահայտելուց և գլուխկոտրուկներ լուծելուց»։',
    },
  },
  {
    id: 'mc2',
    question: {
      es: '¿A qué equivale una sala abarrotada según el vídeo?',
      hy: 'Ըստ տեսանյութի՝ ինչի՞ն է համարժեք մարդաշատ սենյակը։',
    },
    options: [
      { es: 'A inspiración inmediata', hy: 'Անմիջական ոգեշնչմանը' },
      { es: 'A descanso mental', hy: 'Մտավոր հանգստին' },
      { es: 'A ruido', hy: 'Աղմուկին' },
      { es: 'A música suave', hy: 'Մեղմ երաժշտությանը' },
    ],
    correctIndex: 2,
    explanation: {
      es: 'El narrador afirma: «Una sala abarrotada, por ejemplo, para gente con un alto coeficiente intelectual equivale a ruido».',
      hy: 'Պատմողը նշում է. «Օրինակ՝ բարձր ինտելեկտի գործակից ունեցող մարդկանց համար մարդաշատ սենյակը պարզապես աղմուկ է»։',
    },
  },
  {
    id: 'mc3',
    question: {
      es: '¿Cómo explica el vídeo que prefieran pasar tiempo a solas en vez de en reuniones largas?',
      hy: 'Ինչպե՞ս է տեսանյութը բացատրում, որ նրանք նախընտրում են մենակ մնալ՝ երկար հավաքույթների փոխարեն։',
    },
    options: [
      { es: 'Como simple gestión energética', hy: 'Որպես էներգիայի պարզ կառավարում' },
      { es: 'Como falta de educación social', hy: 'Որպես սոցիալական դաստիարակության պակաս' },
      { es: 'Como miedo al futuro', hy: 'Որպես վախ ապագայից' },
      { es: 'Como aburrimiento extremo', hy: 'Որպես ծայրահեղ ձանձրույթ' },
    ],
    correctIndex: 0,
    explanation: {
      es: 'El narrador subraya: «Y no es que sean asociales. Es simplemente gestión energética».',
      hy: 'Հեղինակն ընդգծում է. «Եվ այնպես չէ, որ նրանք չեն սիրում շփվել։ Նրանք պարզապես կառավարում են իրենց էներգիան»։',
    },
  },
  {
    id: 'mc4',
    question: {
      es: '¿Qué les parecen las largas horas sociales según el minuto 0:41?',
      hy: 'Ինչպիսի՞ն են նրանց թվում երկարատև սոցիալական ժամերը՝ ըստ 0:41 րոպեի։',
    },
    options: [
      { es: 'Una oportunidad de negocio', hy: 'Բիզնեսի հնարավորություն' },
      { es: 'Una tortura', hy: 'Տանջանք' },
      { es: 'Un juego divertido', hy: 'Զվարճալի խաղ' },
      { es: 'Una costumbre necesaria', hy: 'Անհրաժեշտ սովորություն' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'La frase exacta es: «Y por eso, a ellos las horas sociales les parecen una tortura».',
      hy: 'Ճշգրիտ նախադասությունն է. «Եվ հենց այդ պատճառով երկարատև սոցիալական շփումները նրանց համար տանջանք են թվում»։',
    },
  },
  {
    id: 'mc5',
    question: {
      es: '¿Qué están haciendo realmente cuando se retiran a trabajar solos?',
      hy: 'Ի՞նչ են նրանք իրականում անում, երբ առանձնանում են մենակ աշխատելու համար։',
    },
    options: [
      { es: 'Están evitando a la gente por enfado', hy: 'Զայրույթի պատճառով խուսափում են մարդկանցից' },
      { es: 'Están perdiendo el tiempo', hy: 'Ժամանակ են վատնում' },
      { es: 'Están protegiendo su foco', hy: 'Պահպանում են իրենց կենտրոնացումը' },
      { es: 'Están buscando fama', hy: 'Փառք են փնտրում' },
    ],
    correctIndex: 2,
    explanation: {
      es: 'El vídeo contrasta ambas ideas: «No están evitando a la gente. Están protegiendo su foco».',
      hy: 'Տեսանյութը հակադրում է երկու գաղափարները. «Նրանք չեն խուսափում մարդկանցից։ Նրանք պահպանում են իրենց կենտրոնացումը»։',
    },
  },
  {
    id: 'mc6',
    question: {
      es: '¿Cuál de estos consejos SÍ aparece en la parte final del vídeo?',
      hy: 'Հետևյալ խորհուրդներից ո՞րն է ԱՅՈ՝ հայտնվում տեսանյութի վերջնամասում։',
    },
    options: [
      { es: 'Trabaja sin descansar jamás', hy: 'Աշխատիր՝ երբեք չհանգստանալով' },
      { es: 'Programa descansos', hy: 'Նախապես պլանավորիր հանգստի ընդմիջումները' },
      { es: 'Borra todos tus contactos', hy: 'Ջնջիր քո բոլոր կոնտակտները' },
      { es: 'Evita los retos difíciles', hy: 'Խուսափիր բարդ մարտահրավերներից' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'En el segundo 0:58 se recomienda brevemente: «Programa descansos».',
      hy: '0:58 վայրկյանին համառոտ խորհուրդ է տրվում. «Նախապես պլանավորիր հանգստի ընդմիջումները»։',
    },
  },
  {
    id: 'mc7',
    question: {
      es: '¿A qué recomienda decir «sí» el narrador?',
      hy: 'Ինչի՞ն է հեղինակը խորհուրդ տալիս «այո» ասել։',
    },
    options: [
      { es: 'A todas las reuniones sociales', hy: 'Բոլոր սոցիալական հանդիպումներին' },
      { es: 'A las notificaciones nocturnas', hy: 'Գիշերային ծանուցումներին' },
      { es: 'A los retos', hy: 'Մարտահրավերներին' },
      { es: 'A las charlas superficiales', hy: 'Մակերեսային զրույցներին' },
    ],
    correctIndex: 2,
    explanation: {
      es: 'El consejo literal es: «Di sí a los retos. Y da muchos más noes a las quedadas».',
      hy: 'Բառացի խորհուրդն է. ««Այո՛» ասա մարտահրավերներին։ Եվ ավելի հաճախ «ո՛չ» ասա հանդիպումների առաջարկներին»։',
    },
  },
  {
    id: 'mc8',
    question: {
      es: '¿Qué sugiere elegir en lugar de cien mensajes?',
      hy: 'Ի՞նչ է առաջարկում ընտրել հարյուր հաղորդագրության փոխարեն։',
    },
    options: [
      { es: 'Cien llamadas telefónicas', hy: 'Հարյուր հեռախոսազանգ' },
      { es: 'Pocas personas brillantes', hy: 'Մի քանի փայլուն մտքի տեր մարդկանց' },
      { es: 'Un viaje en solitario de un año', hy: 'Մեկ տարվա միայնակ ճամփորդություն' },
      { es: 'Cinco redes sociales nuevas', hy: 'Հինգ նոր սոցիալական ցանց' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'En el minuto 1:04 dice: «Pocas personas brillantes en lugar de cien mensajes».',
      hy: '1:04 րոպեին ասում է. «Նախընտրիր մի քանի փայլուն մտքի տեր մարդկանց հետ շփումը՝ հարյուրավոր հաղորդագրությունների փոխարեն»։',
    },
  },
  {
    id: 'mc9',
    question: {
      es: '¿Qué verbo usa el vídeo para hablar de los estímulos?',
      hy: 'Ո՞ր բայն է օգտագործում տեսանյութը ազդակների մասին խոսելիս։',
    },
    options: [
      { es: 'Ignora los estímulos', hy: 'Անտեսիր ազդակները' },
      { es: 'Multiplica los estímulos', hy: 'Բազմապատկիր ազդակները' },
      { es: 'Selecciona los estímulos', hy: 'Ընտրողաբար մոտեցիր ազդակներին' },
      { es: 'Teme los estímulos', hy: 'Վախեցիր ազդակներից' },
    ],
    correctIndex: 2,
    explanation: {
      es: 'La instrucción exacta en el minuto 0:53 es: «Y si ese es tu caso, selecciona los estímulos».',
      hy: '0:53 րոպեի ճշգրիտ խորհուրդն է. «Եվ եթե դու նույնպես այդպիսին ես, ընտրողաբար մոտեցիր արտաքին ազդակներին»։',
    },
  },
  {
    id: 'mc10',
    question: {
      es: '¿Qué actividad nocturna pone el vídeo como ejemplo de vitalidad mental?',
      hy: 'Ո՞ր գիշերային գործունեությունն է տեսանյութը բերում որպես մտավոր կենսունակության օրինակ։',
    },
    options: [
      { es: 'Ver televisión hasta el amanecer', hy: 'Մինչև լուսաբաց հեռուստացույց դիտելը' },
      { es: 'Trabajar en un proyecto complicado a las tres de la madrugada', hy: 'Գիշերվա ժամը երեքին բարդ նախագծի վրա աշխատելը' },
      { es: 'Salir a cenar con veinte personas', hy: 'Քսան մարդու հետ ընթրիքի գնալը' },
      { es: 'Contestar correos electrónicos de publicidad', hy: 'Գովազդային էլեկտրոնային նամակներին պատասխանելը' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'Dice: «Pero trabajar en un proyecto complicado a las tres de la madrugada les hace sentir vivos».',
      hy: 'Ասում է. «Սակայն գիշերվա ժամը երեքին բարդ նախագծի վրա աշխատելը ստիպում է նրանց զգալ, որ իսկապես ապրում են»։',
    },
  },
];

export const LISTENING_FILL_BLANKS: ListeningFill[] = [
  {
    id: 'fb1',
    before: 'Y no porque sean ',
    after: ', sino porque sus cerebros están programados de manera diferente.',
    fullEs: 'Y no porque sean tímidas, sino porque sus cerebros están programados de manera diferente.',
    fullHy: 'Եվ ոչ թե այն պատճառով, որ նրանք ամաչկոտ են, այլ որովհետև նրանց ուղեղն այլ կերպ է ծրագրավորված։',
    answer: 'tímidas',
    accepted: ['tímidas', 'timidas'],
    hint: { es: 'Adjetivo femenino plural relacionado con la vergüenza social.', hy: 'Ամաչկոտության հետ կապված իգական հոգնակի ածական։' },
    explanation: { es: 'Se usa «tímidas» en femenino plural para concordar con «las personas».', hy: 'Օգտագործվում է «tímidas»՝ «las personas» բառի հետ համաձայնեցնելու համար։' },
  },
  {
    id: 'fb2',
    before: 'Los psicólogos lo llaman cognición ',
    after: '.',
    fullEs: 'Los psicólogos lo llaman cognición introspectiva.',
    fullHy: 'Հոգեբանները դա անվանում են ինքնավերլուծական ճանաչողություն։',
    answer: 'introspectiva',
    accepted: ['introspectiva'],
    hint: { es: 'Significa orientada a observar el propio mundo interior.', hy: 'Նշանակում է դեպի սեփական ներաշխարհն ուղղված։' },
    explanation: { es: '«Cognición introspectiva» es el término exacto usado en el segundo 0:07.', hy: '«Cognición introspectiva»-ն 0:07 վայրկյանին օգտագործված ճշգրիտ եզրույթն է։' },
  },
  {
    id: 'fb3',
    before: 'La mayoría de las personas experimentan un aumento de ',
    after: ' con la conexión social.',
    fullEs: 'La mayoría de las personas experimentan un aumento de dopamina con la conexión social.',
    fullHy: 'Մարդկանց մեծամասնության մոտ սոցիալական շփման ընթացքում դոպամինի մակարդակը բարձրանում է։',
    answer: 'dopamina',
    accepted: ['dopamina'],
    hint: { es: 'Neurotransmisor ligado a la recompensa y la motivación.', hy: 'Պարգևատրման և մոտիվացիայի հետ կապված նեյրոմեդիատոր։' },
    explanation: { es: 'El narrador relaciona la conexión social habitual con un aumento de dopamina.', hy: 'Պատմողը սովորական սոցիալական շփումը կապում է դոպամինի աճի հետ։' },
  },
  {
    id: 'fb4',
    before: 'El trabajo ',
    after: ' les ilumina mucho más que una charla superficial.',
    fullEs: 'El trabajo profundo les ilumina mucho más que una charla superficial.',
    fullHy: 'Խոր կենտրոնացում պահանջող աշխատանքը նրանց շատ ավելի է ոգևորում, քան մակերեսային զրույցը։',
    answer: 'profundo',
    accepted: ['profundo'],
    hint: { es: 'Antónimo de «superficial».', hy: '«Մակերեսային» բառի հականիշը։' },
    explanation: { es: '«Trabajo profundo» contrasta directamente con «charla superficial».', hy: '«Trabajo profundo» արտահայտությունն ուղղակիորեն հակադրվում է «charla superficial»-ին։' },
  },
  {
    id: 'fb5',
    before: 'Cuantas menos ',
    after: ', mayor recompensa.',
    fullEs: 'Cuantas menos distracciones, mayor recompensa.',
    fullHy: 'Որքան քիչ են ուշադրությունը շեղող գործոնները, այնքան մեծ է ստացվող հաճույքը։',
    answer: 'distracciones',
    accepted: ['distracciones'],
    hint: { es: 'Sustantivo femenino plural: aquello que interrumpe la atención.', hy: 'Իգական հոգնակի գոյական՝ այն ամենը, ինչ ընդհատում է ուշադրությունը։' },
    explanation: { es: '«Cuantas menos» concuerda en género y número con «distracciones».', hy: '«Cuantas menos»-ը սեռով և թվով համաձայնեցվում է «distracciones» բառի հետ։' },
  },
  {
    id: 'fb6',
    before: 'Una sala ',
    after: ', por ejemplo, para gente con un alto coeficiente intelectual equivale a ruido.',
    fullEs: 'Una sala abarrotada, por ejemplo, para gente con un alto coeficiente intelectual equivale a ruido.',
    fullHy: 'Օրինակ՝ ինտելեկտի բարձր գործակից ունեցող մարդկանց համար մարդաշատ սենյակը պարզապես աղմուկ է։',
    answer: 'abarrotada',
    accepted: ['abarrotada'],
    hint: { es: 'Adjetivo que significa muy llena de gente.', hy: 'Ածական, որը նշանակում է մարդկանցով լեփ-լեցուն։' },
    explanation: { es: '«Abarrotada» describe un espacio completamente lleno de personas.', hy: '«Abarrotada»-ն նկարագրում է մարդկանցով լիովին լցված տարածք։' },
  },
  {
    id: 'fb7',
    before: 'Y no es que sean asociales. Es simplemente gestión ',
    after: '.',
    fullEs: 'Y no es que sean asociales. Es simplemente gestión energética.',
    fullHy: 'Եվ այնպես չէ, որ նրանք չեն սիրում շփվել։ Նրանք պարզապես կառավարում են իրենց էներգիան։',
    answer: 'energética',
    accepted: ['energética', 'energetica'],
    hint: { es: 'Adjetivo derivado de «energía».', hy: '«Էներգիա» բառից կազմված ածական։' },
    explanation: { es: 'El vídeo utiliza la expresión «gestión energética» en el segundo 0:39.', hy: 'Տեսանյութը 0:39 վայրկյանին օգտագործում է «gestión energética» արտահայտությունը։' },
  },
  {
    id: 'fb8',
    before: 'No están evitando a la gente. Están protegiendo su ',
    after: '.',
    fullEs: 'No están evitando a la gente. Están protegiendo su foco.',
    fullHy: 'Նրանք չեն խուսափում մարդկանցից։ Նրանք պահպանում են իրենց կենտրոնացումը։',
    answer: 'foco',
    accepted: ['foco'],
    hint: { es: 'Palabra corta sinónima de «concentración».', hy: 'Կարճ բառ, որը «կենտրոնացում» բառի հոմանիշն է։' },
    explanation: { es: '«Proteger su foco» significa cuidar el nivel de atención profunda.', hy: '«Proteger su foco» նշանակում է պահպանել խոր ուշադրության մակարդակը։' },
  },
  {
    id: 'fb9',
    before: 'Di sí a los ',
    after: '. Y da muchos más noes a las quedadas.',
    fullEs: 'Di sí a los retos. Y da muchos más noes a las quedadas.',
    fullHy: '«Այո՛» ասա մարտահրավերներին։ Եվ ավելի հաճախ «ո՛չ» ասա հանդիպումների առաջարկներին։',
    answer: 'retos',
    accepted: ['retos'],
    hint: { es: 'Sinónimo de «desafíos».', hy: '«Մարտահրավերներ» բառի իսպաներեն համարժեքը։' },
    explanation: { es: '«Retos» aparece en el segundo 0:59 como impulso intelectual positivo.', hy: '«Retos» բառը 0:59 վայրկյանին հանդես է գալիս որպես դրական մտավոր խթան։' },
  },
  {
    id: 'fb10',
    before: 'Pocas personas ',
    after: ' en lugar de cien mensajes.',
    fullEs: 'Pocas personas brillantes en lugar de cien mensajes.',
    fullHy: 'Նախընտրիր մի քանի փայլուն մտքի տեր մարդկանց հետ շփումը՝ հարյուրավոր հաղորդագրությունների փոխարեն։',
    answer: 'brillantes',
    accepted: ['brillantes'],
    hint: { es: 'Adjetivo que describe a personas muy lúcidas y talentosas.', hy: 'Ածական, որը բնութագրում է շատ խելացի և փայլուն մարդկանց։' },
    explanation: { es: '«Pocas personas brillantes» sintetiza la preferencia por la calidad frente a la cantidad.', hy: '«Pocas personas brillantes» արտահայտությունն ամփոփում է որակի նախընտրությունը քանակի նկատմամբ։' },
  },
];

export const LISTENING_SEQUENCE_TASKS: ListeningSequenceTask[] = [
  {
    id: 'seq1',
    title: {
      es: 'Ordena las ideas iniciales del vídeo (0:00 – 0:20)',
      hy: 'Դասավորիր տեսանյութի սկզբնական գաղափարները (0:00 – 0:20)',
    },
    items: [
      { id: 'a', es: 'Los psicólogos lo llaman cognición introspectiva.', hy: 'Հոգեբանները դա անվանում են ինքնավերլուծական ճանաչողություն։' },
      { id: 'b', es: 'A las personas muy inteligentes les encanta estar solas.', hy: 'Շատ խելացի մարդիկ սիրում են մենակ մնալ։' },
      { id: 'c', es: 'Obtienen recompensa de problemas, patrones y rompecabezas.', hy: 'Նրանք հաճույք են ստանում խնդիրներից, օրինաչափություններից և գլուխկոտրուկներից։' },
      { id: 'd', es: 'La mayoría experimenta un aumento de dopamina con la conexión social.', hy: 'Մեծամասնության մոտ սոցիալական շփումից դոպամինը բարձրանում է։' },
    ],
    correctOrder: ['b', 'a', 'd', 'c'],
    explanation: {
      es: 'Primero presenta la premisa (0:00), luego el concepto (0:07), después la reacción habitual a la conexión social (0:09) y finalmente el contraste con los retos mentales (0:16).',
      hy: 'Նախ ներկայացնում է հիմնական միտքը (0:00), ապա հասկացությունը (0:07), այնուհետև սոցիալական շփման սովորական ազդեցությունը (0:09) և վերջում մտավոր խնդիրների հետ հակադրությունը (0:16)։',
    },
  },
  {
    id: 'seq2',
    title: {
      es: 'Ordena el contraste entre ruido y concentración (0:20 – 0:37)',
      hy: 'Դասավորիր աղմուկի և կենտրոնացման հակադրությունը (0:20 – 0:37)',
    },
    items: [
      { id: 'a', es: 'Pero una pregunta difícil es música para sus oídos.', hy: 'Իսկ բարդ հարցը երաժշտություն է նրանց ականջների համար։' },
      { id: 'b', es: 'El trabajo profundo les ilumina más que una charla superficial.', hy: 'Խոր աշխատանքը նրանց ավելի է ոգևորում, քան մակերեսային զրույցը։' },
      { id: 'c', es: 'Una sala abarrotada equivale a ruido.', hy: 'Մարդաշատ սենյակը պարզապես աղմուկ է։' },
      { id: 'd', es: 'Cuantas menos distracciones, mayor recompensa.', hy: 'Որքան քիչ են շեղող գործոնները, այնքան մեծ է հաճույքը։' },
    ],
    correctOrder: ['b', 'd', 'c', 'a'],
    explanation: {
      es: 'La progresión va desde el trabajo profundo (0:20) a la reducción de distracciones (0:26), luego la sala abarrotada (0:28) y culmina con la pregunta difícil (0:33).',
      hy: 'Հաջորդականությունը գնում է խոր աշխատանքից (0:20) դեպի շեղող գործոնների նվազեցում (0:26), ապա մարդաշատ սենյակ (0:28) և ավարտվում բարդ հարցով (0:33)։',
    },
  },
  {
    id: 'seq3',
    title: {
      es: 'Ordena la explicación sobre la gestión energética (0:37 – 0:53)',
      hy: 'Դասավորիր էներգիայի կառավարման բացատրությունը (0:37 – 0:53)',
    },
    items: [
      { id: 'a', es: 'Trabajar a las tres de la madrugada les hace sentir vivos.', hy: 'Գիշերվա ժամը երեքին աշխատելը ստիպում է նրանց կենդանի զգալ։' },
      { id: 'b', es: 'No están evitando a la gente; están protegiendo su foco.', hy: 'Նրանք չեն խուսափում մարդկանցից. պահպանում են իրենց կենտրոնացումը։' },
      { id: 'c', es: 'No es que sean asociales; es gestión energética.', hy: 'Այնպես չէ, որ չեն սիրում շփվել. դա էներգիայի կառավարում է։' },
      { id: 'd', es: 'Las horas sociales les parecen una tortura.', hy: 'Սոցիալական ժամերը նրանց տանջանք են թվում։' },
    ],
    correctOrder: ['c', 'd', 'a', 'b'],
    explanation: {
      es: 'Primero aclara que es gestión energética (0:37), explica el desgaste social (0:41), da el ejemplo nocturno (0:44) y concluye con la protección del foco (0:49).',
      hy: 'Նախ պարզաբանում է, որ դա էներգիայի կառավարում է (0:37), բացատրում է սոցիալական հոգնածությունը (0:41), բերում է գիշերային օրինակը (0:44) և եզրափակում կենտրոնացման պաշտպանությամբ (0:49)։',
    },
  },
  {
    id: 'seq4',
    title: {
      es: 'Ordena los primeros consejos prácticos (0:53 – 1:00)',
      hy: 'Դասավորիր առաջին գործնական խորհուրդները (0:53 – 1:00)',
    },
    items: [
      { id: 'a', es: 'Di sí a los retos.', hy: '«Այո՛» ասա մարտահրավերներին։' },
      { id: 'b', es: 'Programa descansos.', hy: 'Պլանավորիր ընդմիջումները։' },
      { id: 'c', es: 'Selecciona los estímulos.', hy: 'Ընտրողաբար մոտեցիր ազդակներին։' },
      { id: 'd', es: 'Protege tus horas de trabajo profundo.', hy: 'Պահպանիր խոր աշխատանքիդ ժամերը։' },
    ],
    correctOrder: ['c', 'd', 'b', 'a'],
    explanation: {
      es: 'El orden exacto de los imperativos es: selecciona (0:53) → protege (0:56) → programa (0:58) → di sí (0:59).',
      hy: 'Հրամայականների ճշգրիտ հերթականությունն է. ընտրիր (0:53) → պահպանիր (0:56) → պլանավորիր (0:58) → «այո» ասա (0:59)։',
    },
  },
  {
    id: 'seq5',
    title: {
      es: 'Ordena el cierre del vídeo (1:00 – 1:07)',
      hy: 'Դասավորիր տեսանյութի ավարտը (1:00 – 1:07)',
    },
    items: [
      { id: 'a', es: 'Disfruta de estar solo el tiempo que lo necesites.', hy: 'Վայելիր մենակությունը այնքան ժամանակ, որքան դրա կարիքն ունես։' },
      { id: 'b', es: 'Da muchos más noes a las quedadas.', hy: 'Ավելի հաճախ «ո՛չ» ասա հանդիպումներին։' },
      { id: 'c', es: 'Pocas personas brillantes en lugar de cien mensajes.', hy: 'Մի քանի փայլուն մարդ՝ հարյուր հաղորդագրության փոխարեն։' },
      { id: 'd', es: 'Elige a pocas personas.', hy: 'Ընտրիր քիչ թվով մարդկանց։' },
    ],
    correctOrder: ['b', 'd', 'c', 'a'],
    explanation: {
      es: 'Primero propone decir no a quedadas (1:00), luego elegir a pocas personas (1:03), matizar que sean brillantes (1:04) y cerrar disfrutando de la soledad (1:07).',
      hy: 'Նախ առաջարկում է «ոչ» ասել հանդիպումներին (1:00), հետո ընտրել քիչ մարդկանց (1:03), հստակեցնել՝ փայլուն մարդկանց (1:04), և եզրափակել մենակությունը վայելելով (1:07)։',
    },
  },
];

export const LISTENING_OPEN_QUESTIONS: ListeningOpenQuestion[] = [
  {
    id: 'op1',
    question: {
      es: '¿Cómo explica el vídeo la diferencia entre la mayoría de la gente y las personas con cognición introspectiva en relación con la dopamina?',
      hy: 'Ինչպե՞ս է տեսանյութը բացատրում մարդկանց մեծամասնության և ինքնավերլուծական ճանաչողություն ունեցողների տարբերությունը դոպամինի առումով։',
    },
    modelAnswer: {
      es: 'Según el vídeo, la mayoría experimenta un aumento de dopamina mediante la conexión social, mientras que las personas descritas obtienen esa misma recompensa resolviendo problemas, analizando patrones y enfrentándose a rompecabezas.',
      hy: 'Ըստ տեսանյութի՝ մեծամասնության մոտ դոպամինի աճ է առաջանում սոցիալական շփման միջոցով, մինչդեռ նկարագրված մարդիկ նույն պարգևատրումը ստանում են խնդիրներ լուծելով, օրինաչափություններ վերլուծելով և գլուխկոտրուկներով զբաղվելով։',
    },
    keyIdeas: [
      { es: 'Conexión social → dopamina', hy: 'Սոցիալական շփում → դոպամին' },
      { es: 'Problemas, patrones y rompecabezas → misma recompensa', hy: 'Խնդիրներ, օրինաչափություններ և գլուխկոտրուկներ → նույն պարգևատրում' },
    ],
  },
  {
    id: 'op2',
    question: {
      es: '¿Qué contraste utiliza el narrador para mostrar lo que desgasta y lo que motiva a este tipo de mente?',
      hy: 'Ի՞նչ հակադրություն է օգտագործում պատմողը՝ ցույց տալու համար, թե ինչն է հոգնեցնում և ինչն է ոգևորում այս տեսակի մտքին։',
    },
    modelAnswer: {
      es: 'Contrasta una sala abarrotada y las largas horas sociales —que equivalen a ruido o a una tortura— con una pregunta difícil o un proyecto complicado de madrugada, que les resulta estimulante y les hace sentir vivos.',
      hy: 'Նա հակադրում է մարդաշատ սենյակն ու երկար սոցիալական ժամերը, որոնք համարժեք են աղմուկի կամ տանջանքի, բարդ հարցին կամ գիշերային բարդ նախագծին, որը նրանց խթանում է և ստիպում կենդանի զգալ։',
    },
    keyIdeas: [
      { es: 'Sala abarrotada = ruido / horas sociales = tortura', hy: 'Մարդաշատ սենյակ = աղմուկ / սոցիալական ժամեր = տանջանք' },
      { es: 'Pregunta difícil = música / proyecto complicado = sentirse vivo', hy: 'Բարդ հարց = երաժշտություն / բարդ նախագիծ = կենդանի զգալ' },
    ],
  },
  {
    id: 'op3',
    question: {
      es: '¿Por qué insiste el vídeo en que estas personas no son asociales?',
      hy: 'Ինչո՞ւ է տեսանյութը պնդում, որ այս մարդիկ անհաղորդակից (ասոցիալ) չեն։',
    },
    modelAnswer: {
      es: 'Porque no rechazan a las personas por desprecio ni timidez; simplemente practican la gestión energética y protegen su concentración eligiendo relaciones más selectivas y profundas.',
      hy: 'Որովհետև նրանք չեն մերժում մարդկանց արհամարհանքի կամ ամաչկոտության պատճառով, այլ պարզապես կառավարում են իրենց էներգիան և պահպանում կենտրոնացումը՝ ընտրելով ավելի ընտրողական ու խոր հարաբերություններ։',
    },
    keyIdeas: [
      { es: 'No es timidez ni rechazo social', hy: 'Դա ամաչկոտություն կամ մարդկանց մերժում չէ' },
      { es: 'Es gestión energética y protección del foco', hy: 'Դա էներգիայի կառավարում և կենտրոնացման պաշտպանություն է' },
    ],
  },
  {
    id: 'op4',
    question: {
      es: 'Enumera al menos cuatro consejos concretos que propone el narrador al final del vídeo.',
      hy: 'Թվարկիր առնվազն չորս կոնկրետ խորհուրդ, որոնք հեղինակն առաջարկում է տեսանյութի վերջում։',
    },
    modelAnswer: {
      es: 'Seleccionar los estímulos, proteger las horas de trabajo profundo, programar descansos, decir sí a los retos, decir más veces no a las quedadas, elegir a pocas personas brillantes y disfrutar de la soledad el tiempo necesario.',
      hy: 'Ընտրել ազդակները, պահպանել խոր աշխատանքի ժամերը, պլանավորել հանգիստը, «այո» ասել մարտահրավերներին, ավելի հաճախ «ոչ» ասել հանդիպումներին, ընտրել քիչ, բայց փայլուն մարդկանց և վայելել մենակությունը։',
    },
    keyIdeas: [
      { es: 'Seleccionar estímulos y proteger el trabajo profundo', hy: 'Ընտրել ազդակները և պահպանել խոր աշխատանքը' },
      { es: 'Programar descansos, elegir pocas personas y disfrutar la soledad', hy: 'Պլանավորել ընդմիջումներ, ընտրել քիչ մարդկանց և վայելել մենակությունը' },
    ],
  },
  {
    id: 'op5',
    question: {
      es: 'Desde una mirada crítica, ¿qué matiz añadirías a la tesis principal del vídeo?',
      hy: 'Քննադատական տեսանկյունից՝ ի՞նչ նրբերանգ կավելացնեիր տեսանյութի հիմնական թեզին։',
    },
    modelAnswer: {
      es: 'Es útil recordar que la preferencia por la soledad también se relaciona con la introversión o las circunstancias personales, y que existen muchas personas muy inteligentes que disfrutan activamente de la vida social.',
      hy: 'Օգտակար է հիշել, որ մենակության նախընտրությունը կապված է նաև ինտրովերսիայի կամ անձնական հանգամանքների հետ, և կան շատ խելացի մարդիկ, ովքեր ակտիվորեն վայելում են սոցիալական կյանքը։',
    },
    keyIdeas: [
      { es: 'Distinguir entre inteligencia e introversión', hy: 'Տարբերակել ինտելեկտն ու ինտրովերսիան' },
      { es: 'Evitar generalizaciones absolutas', hy: 'Խուսափել բացարձակ ընդհանրացումներից' },
    ],
  },
];

export const SUMMARY_CHECKLIST: { id: string; keyword: string; label: BilingualText }[] = [
  { id: 'sum1', keyword: 'cognición', label: { es: 'Mencionar la «cognición introspectiva» o la forma de pensar', hy: 'Հիշատակել «ինքնավերլուծական ճանաչողությունը» կամ մտածելակերպը' } },
  { id: 'sum2', keyword: 'dopamina', label: { es: 'Explicar el papel de la dopamina o la recompensa', hy: 'Բացատրել դոպամինի կամ պարգևատրման դերը' } },
  { id: 'sum3', keyword: 'trabajo profundo', label: { es: 'Contrastar el trabajo profundo con la charla superficial o el ruido', hy: 'Հակադրել խոր աշխատանքը մակերեսային զրույցին կամ աղմուկին' } },
  { id: 'sum4', keyword: 'energ', label: { es: 'Incluir la idea de gestión energética y protección del foco', hy: 'Ներառել էներգիայի կառավարման և կենտրոնացման պաշտպանության գաղափարը' } },
  { id: 'sum5', keyword: 'consej', label: { es: 'Resumir algunos consejos finales (límites, descansos, retos, soledad)', hy: 'Ամփոփել վերջնական որոշ խորհուրդներ (սահմաններ, հանգիստ, մարտահրավերներ, մենակություն)' } },
];
