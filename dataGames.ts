import { BilingualText } from './types';

// Juego 1: El laberinto de la mente (5 habitaciones + salida)
export interface MazeRoom {
  id: number;
  name: BilingualText;
  clue: BilingualText;
  challenge: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export const MAZE_ROOMS: MazeRoom[] = [
  {
    id: 1,
    name: { es: 'Sala I · El umbral de la introspección', hy: 'Սրահ I · Ինքնավերլուծության շեմը' },
    clue: { es: 'Para abrir la primera puerta, distingue la causa negada de la causa real.', hy: 'Առաջին դուռը բացելու համար տարբերակիր մերժված պատճառը իրականից։' },
    challenge: { es: '«Prefieren estar solos no porque ______ tímidos, sino porque disfrutan pensando.»', hy: '«Նրանք նախընտրում են մենակ մնալ ոչ թե այն պատճառով, որ ամաչկոտ են, այլ որովհետև վայելում են մտածելը։»' },
    options: [
      { es: 'son', hy: 'են (սահմանական)' },
      { es: 'sean', hy: 'են (ստորադասական)' },
      { es: 'fueron', hy: 'էին (անցյալ)' },
      { es: 'serán', hy: 'կլինեն (ապագա)' },
    ],
    correctIndex: 1,
    explanation: { es: '«No porque» niega una causa y exige siempre presente de subjuntivo: «sean».', hy: '«No porque»-ն ժխտում է պատճառը և միշտ պահանջում է ստորադասական ներկա՝ «sean»։' },
  },
  {
    id: 2,
    name: { es: 'Sala II · La cámara de la dopamina', hy: 'Սրահ II · Դոպամինի սենյակը' },
    clue: { es: 'El guardián pregunta por el vocabulario exacto del vídeo.', hy: 'Պահապանը հարցնում է տեսանյութի ճշգրիտ բառապաշարի մասին։' },
    challenge: { es: '¿Qué palabra significa «lugar completamente lleno de gente»?', hy: 'Ո՞ր բառն է նշանակում «մարդկանցով լիովին լեցուն վայր»։' },
    options: [
      { es: 'Abarrotado', hy: 'Մարդաշատ, լեփ-լեցուն' },
      { es: 'Introspectivo', hy: 'Ինքնավերլուծական' },
      { es: 'Superficial', hy: 'Մակերեսային' },
      { es: 'Asocial', hy: 'Անհաղորդակից' },
    ],
    correctIndex: 0,
    explanation: { es: '«Una sala abarrotada» equivale a una habitación saturada de gente y ruido.', hy: '«Una sala abarrotada» նշանակում է մարդկանցով և աղմուկով լեփ-լեցուն սենյակ։' },
  },
  {
    id: 3,
    name: { es: 'Sala III · El corredor del silencio', hy: 'Սրահ III · Լռության միջանցքը' },
    clue: { es: 'Ajusta la proporción exacta para desbloquear el cerrojo dorado.', hy: 'Կարգավորիր ճշգրիտ համեմատությունը՝ ոսկե կողպեքը բացելու համար։' },
    challenge: { es: '«______ menos distracciones hay, mayor recompensa intelectual obtenemos.»', hy: '«Որքան քիչ են շեղող գործոնները, այնքան մեծ մտավոր պարգևատրում ենք ստանում։»' },
    options: [
      { es: 'Cuanto', hy: 'Cuanto (արական եզակի)' },
      { es: 'Cuantos', hy: 'Cuantos (արական հոգնակի)' },
      { es: 'Cuantas', hy: 'Cuantas (իգական հոգնակի)' },
      { es: 'Cuando', hy: 'Երբ' },
    ],
    correctIndex: 2,
    explanation: { es: '«Distracciones» es femenino plural, por lo que exige concordancia: «Cuantas menos distracciones».', hy: '«Distracciones»-ը իգական հոգնակի է, ուստի պահանջում է համաձայնեցում՝ «Cuantas menos distracciones»։' },
  },
  {
    id: 4,
    name: { es: 'Sala IV · El despacho de la madrugada', hy: 'Սրահ IV · Լուսադեմի աշխատասենյակը' },
    clue: { es: 'Reconoce la preposición correcta que rige cada verbo.', hy: 'Ճանաչիր յուրաքանչյուր բայի պահանջած ճիշտ նախդիրը։' },
    challenge: { es: '«Para una mente cansada, tres horas de ruido equivalen ______ una tortura.»', hy: '«Հոգնած մտքի համար երեք ժամ աղմուկը համարժեք է տանջանքի։»' },
    options: [
      { es: 'de', hy: 'de' },
      { es: 'en', hy: 'en' },
      { es: 'a', hy: 'a' },
      { es: 'por', hy: 'por' },
    ],
    correctIndex: 2,
    explanation: { es: 'El verbo «equivaler» se construye siempre con la preposición «a».', hy: '«Equivaler» բայը միշտ գործածվում է «a» նախդրով։' },
  },
  {
    id: 5,
    name: { es: 'Sala V · La puerta del foco', hy: 'Սրահ V · Կենտրոնացման դուռը' },
    clue: { es: 'Última llave: domina la cláusula temporal con valor futuro.', hy: 'Վերջին բանալին. տիրապետիր ապագային ուղղված ժամանակի նախադասությանը։' },
    challenge: { es: '«Disfruta de estar solo el tiempo que lo ______ .»', hy: '«Վայելիր մենակությունը այնքան ժամանակ, որքան դրա կարիքն ունես։»' },
    options: [
      { es: 'necesitas', hy: 'կարիք ունես (սահմանական)' },
      { es: 'necesites', hy: 'կարիք ունենաս (ստորադասական)' },
      { es: 'necesitaste', hy: 'կարիք ունեցար (անցյալ)' },
      { es: 'necesitar', hy: 'կարիք ունենալ (անորոշ)' },
    ],
    correctIndex: 1,
    explanation: { es: 'Tras «el tiempo que» referido a un futuro indeterminado se usa subjuntivo: «necesites».', hy: 'Անորոշ ապագայի համար «el tiempo que»-ից հետո օգտագործվում է ստորադասական՝ «necesites»։' },
  },
];

// Juego 2: El desafío de la concentración
export interface FocusWord {
  id: string;
  es: string;
  hy: string;
  fromVideo: boolean;
}

export const FOCUS_WORDS: FocusWord[] = [
  { id: 'fw1', es: 'Cognición introspectiva', hy: 'Ինքնավերլուծական ճանաչողություն', fromVideo: true },
  { id: 'fw2', es: 'Dopamina', hy: 'Դոպամին', fromVideo: true },
  { id: 'fw3', es: 'Trabajo profundo', hy: 'Խոր աշխատանք', fromVideo: true },
  { id: 'fw4', es: 'Sala abarrotada', hy: 'Մարդաշատ սենյակ', fromVideo: true },
  { id: 'fw5', es: 'Gestión energética', hy: 'Էներգիայի կառավարում', fromVideo: true },
  { id: 'fw6', es: 'Rompecabezas', hy: 'Գլուխկոտրուկ', fromVideo: true },
  { id: 'fw7', es: 'Estímulos', hy: 'Ազդակներ', fromVideo: true },
  { id: 'fw8', es: 'Charla superficial', hy: 'Մակերեսային զրույց', fromVideo: true },
  { id: 'fw9', es: 'Madrugada', hy: 'Լուսադեմից առաջ ժամեր', fromVideo: true },
  { id: 'fw10', es: 'Quedadas', hy: 'Հանդիպումներ', fromVideo: true },
  { id: 'fw11', es: 'Recompensa', hy: 'Պարգևատրում', fromVideo: true },
  { id: 'fw12', es: 'Proteger el foco', hy: 'Պաշտպանել կենտրոնացումը', fromVideo: true },
  { id: 'fw13', es: 'Coeficiente intelectual', hy: 'Ինտելեկտի գործակից', fromVideo: true },
  { id: 'fw14', es: 'Patrones', hy: 'Օրինաչափություններ', fromVideo: true },
  { id: 'fw15', es: 'Personas brillantes', hy: 'Փայլուն մարդիկ', fromVideo: true },
  // Distractors
  { id: 'fd1', es: 'Receta de cocina', hy: 'Խոհարարական բաղադրատոմս', fromVideo: false },
  { id: 'fd2', es: 'Tormenta tropical', hy: 'Արևադարձային փոթորիկ', fromVideo: false },
  { id: 'fd3', es: 'Billete de tren', hy: 'Գնացքի տոմս', fromVideo: false },
  { id: 'fd4', es: 'Partido de fútbol', hy: 'Ֆուտբոլային խաղ', fromVideo: false },
  { id: 'fd5', es: 'Maleta facturada', hy: 'Գրանցված ճամպրուկ', fromVideo: false },
  { id: 'fd6', es: 'Puente colgante', hy: 'Կախովի կամուրջ', fromVideo: false },
  { id: 'fd7', es: 'Semáforo en rojo', hy: 'Կարմիր լուսացույց', fromVideo: false },
  { id: 'fd8', es: 'Jardín botánico', hy: 'Բուսաբանական այգի', fromVideo: false },
  { id: 'fd9', es: 'Concierto de ópera', hy: 'Օպերային համերգ', fromVideo: false },
  { id: 'fd10', es: 'Alquiler de coche', hy: 'Մեքենայի վարձույթ', fromVideo: false },
];

// Juego 3: ¿Quién quiere ser millonario? (15 niveles)
export interface MillionaireQuestion {
  level: number;
  prize: string;
  question: BilingualText;
  options: [BilingualText, BilingualText, BilingualText, BilingualText];
  correctIndex: number;
  friendHint: BilingualText;
  explanation: BilingualText;
}

export const MILLIONAIRE_QUESTIONS: MillionaireQuestion[] = [
  {
    level: 1,
    prize: '100 €',
    question: { es: '¿Cómo empieza exactamente el vídeo?', hy: 'Ինչպե՞ս է ճշգրտորեն սկսվում տեսանյութը։' },
    options: [
      { es: 'A las personas muy inteligentes les encanta estar solas.', hy: 'Շատ խելացի մարդիկ սիրում են մենակ մնալ։' },
      { es: 'A todo el mundo le gusta ir a fiestas.', hy: 'Բոլորը սիրում են խնջույքների գնալ։' },
      { es: 'La soledad siempre produce tristeza.', hy: 'Մենակությունը միշտ տխրություն է առաջացնում։' },
      { es: 'El silencio es imposible hoy en día.', hy: 'Լռությունն այսօր անհնար է։' },
    ],
    correctIndex: 0,
    friendHint: { es: 'Recuerda el primer segundo (0:00): habla de personas muy inteligentes y estar solas.', hy: 'Հիշիր առաջին վայրկյանը (0:00). խոսում է շատ խելացի մարդկանց և մենակ մնալու մասին։' },
    explanation: { es: 'La frase inicial es «A las personas muy inteligentes les encanta estar solas».', hy: 'Առաջին նախադասությունն է՝ «A las personas muy inteligentes les encanta estar solas»։' },
  },
  {
    level: 2,
    prize: '200 €',
    question: { es: '¿Qué significa la palabra «la madrugada»?', hy: 'Ի՞նչ է նշանակում «la madrugada» բառը։' },
    options: [
      { es: 'La hora de la comida', hy: 'Ճաշի ժամը' },
      { es: 'Las horas entre medianoche y amanecer', hy: 'Կեսգիշերից մինչև լուսաբաց ընկած ժամերը' },
      { es: 'El final de la tarde', hy: 'Երեկոյի վերջը' },
      { es: 'Un descanso de diez minutos', hy: 'Տասը րոպեանոց ընդմիջում' },
    ],
    correctIndex: 1,
    friendHint: { es: 'En el vídeo dice «a las tres de la madrugada».', hy: 'Տեսանյութում ասվում է «a las tres de la madrugada»։' },
    explanation: { es: '«La madrugada» corresponde a las horas previas al amanecer.', hy: '«La madrugada»-ն լուսադեմից առաջ ընկած ժամերն են։' },
  },
  {
    level: 3,
    prize: '300 €',
    question: { es: '¿Qué neurotransmisor menciona el narrador?', hy: 'Ո՞ր նեյրոմեդիատորն է հիշատակում հեղինակը։' },
    options: [
      { es: 'Adrenalina', hy: 'Ադրենալին' },
      { es: 'Melatonina', hy: 'Մելատոնին' },
      { es: 'Dopamina', hy: 'Դոպամին' },
      { es: 'Insulina', hy: 'Ինսուլին' },
    ],
    correctIndex: 2,
    friendHint: { es: 'Habla de un aumento de dopamina con la conexión social.', hy: 'Խոսում է սոցիալական շփման ընթացքում դոպամինի աճի մասին։' },
    explanation: { es: 'El vídeo menciona la dopamina como parte del sistema de recompensa.', hy: 'Տեսանյութը հիշատակում է դոպամինը որպես պարգևատրման համակարգի մաս։' },
  },
  {
    level: 4,
    prize: '500 €',
    question: { es: '¿Cuál es el sinónimo más cercano de «el reto»?', hy: 'Ո՞րն է «el reto» բառի ամենամոտ հոմանիշը։' },
    options: [
      { es: 'El aburrimiento', hy: 'Ձանձրույթը' },
      { es: 'El desafío', hy: 'Մարտահրավերը' },
      { es: 'La rutina', hy: 'Առօրյան' },
      { es: 'El ruido', hy: 'Աղմուկը' },
    ],
    correctIndex: 1,
    friendHint: { es: '«Di sí a los retos» = acepta metas exigentes.', hy: '«Di sí a los retos» նշանակում է ընդունել բարդ նպատակներ։' },
    explanation: { es: '«Reto» y «desafío» son sinónimos directos en español.', hy: '«Reto» և «desafío» բառերը իսպաներենում ուղիղ հոմանիշներ են։' },
  },
  {
    level: 5,
    prize: '1.000 €',
    question: { es: 'Elige la opción gramaticalmente correcta:', hy: 'Ընտրիր քերականորեն ճիշտ տարբերակը.' },
    options: [
      { es: 'No es que son asociales.', hy: 'Սխալ (սահմանական)' },
      { es: 'No es que sean asociales.', hy: 'Ճիշտ (ստորադասական)' },
      { es: 'No es que estar asociales.', hy: 'Սխալ (անորոշ)' },
      { es: 'No es que siendo asociales.', hy: 'Սխալ (դերբայ)' },
    ],
    correctIndex: 1,
    friendHint: { es: '«No es que» siempre exige modo subjuntivo.', hy: '«No es que»-ն միշտ պահանջում է ստորադասական եղանակ։' },
    explanation: { es: 'Al negar la explicación con «no es que», el verbo va en subjuntivo: «sean».', hy: '«No es que»-ով բացատրությունը ժխտելիս բայը դրվում է ստորադասականով՝ «sean»։' },
  },
  {
    level: 6,
    prize: '2.000 €',
    question: { es: '¿Qué significa «una quedada» en español coloquial?', hy: 'Ի՞նչ է նշանակում «una quedada» առօրյա իսպաներենում։' },
    options: [
      { es: 'Una reunión informal entre amigos', hy: 'Ընկերների ոչ պաշտոնական հանդիպում' },
      { es: 'Una habitación vacía', hy: 'Դատարկ սենյակ' },
      { es: 'Una prueba matemática', hy: 'Մաթեմատիկական թեստ' },
      { es: 'Un libro antiguo', hy: 'Հին գիրք' },
    ],
    correctIndex: 0,
    friendHint: { es: 'En el vídeo dice «da muchos más noes a las quedadas».', hy: 'Տեսանյութում ասվում է «da muchos más noes a las quedadas»։' },
    explanation: { es: '«Quedada» proviene del verbo «quedar» (acordar una cita o encuentro).', hy: '«Quedada» բառն առաջացել է «quedar» (հանդիպում պայմանավորվել) բայից։' },
  },
  {
    level: 7,
    prize: '4.000 €',
    question: { es: 'Completa correctamente: «______ menos distracciones, mayor recompensa.»', hy: 'Ճիշտ լրացրու. «Որքան քիչ են շեղող գործոնները, այնքան մեծ է հաճույքը։»' },
    options: [
      { es: 'Cuanto', hy: 'Cuanto' },
      { es: 'Cuantos', hy: 'Cuantos' },
      { es: 'Cuanta', hy: 'Cuanta' },
      { es: 'Cuantas', hy: 'Cuantas' },
    ],
    correctIndex: 3,
    friendHint: { es: 'Fíjate en el género y número de «distracciones».', hy: 'Ուշադրություն դարձրու «distracciones» բառի սեռին ու թվին։' },
    explanation: { es: '«Distracciones» es femenino plural → «Cuantas menos distracciones».', hy: '«Distracciones»-ը իգական հոգնակի է → «Cuantas menos distracciones»։' },
  },
  {
    level: 8,
    prize: '8.000 €',
    question: { es: '¿Qué preposición exige el verbo «disfrutar» en «Disfruta ___ estar solo»?', hy: 'Ո՞ր նախդիրն է պահանջում «disfrutar» բայը «Disfruta ___ estar solo» արտահայտությունում։' },
    options: [
      { es: 'en', hy: 'en' },
      { es: 'a', hy: 'a' },
      { es: 'de', hy: 'de' },
      { es: 'con', hy: 'con' },
    ],
    correctIndex: 2,
    friendHint: { es: '«Disfrutar de» + sustantivo o infinitivo.', hy: '«Disfrutar de» + գոյական կամ անորոշ բայ։' },
    explanation: { es: 'En el cierre del vídeo aparece exactamente: «disfruta de estar solo».', hy: 'Տեսանյութի վերջում ճիշտ այդպես է՝ «disfruta de estar solo»։' },
  },
  {
    level: 9,
    prize: '16.000 €',
    question: { es: '¿Cómo describe el vídeo una pregunta difícil para este tipo de mente?', hy: 'Ինչպե՞ս է տեսանյութը նկարագրում բարդ հարցը այս տեսակի մտքի համար։' },
    options: [
      { es: 'Como una pérdida de tiempo', hy: 'Որպես ժամանակի կորուստ' },
      { es: 'Como música para sus oídos', hy: 'Որպես երաժշտություն նրանց ականջների համար' },
      { es: 'Como una sala abarrotada', hy: 'Որպես մարդաշատ սենյակ' },
      { es: 'Como una charla superficial', hy: 'Որպես մակերեսային զրույց' },
    ],
    correctIndex: 1,
    friendHint: { es: 'Es una metáfora musical que expresa agrado inmediato.', hy: 'Երաժշտական փոխաբերություն է, որը հաճույք է արտահայտում։' },
    explanation: { es: '«Pero una pregunta difícil... Eso es música para sus oídos.»', hy: '«Իսկ բարդ հարցը... Դա երաժշտություն է նրանց ականջների համար։»' },
  },
  {
    level: 10,
    prize: '32.000 €',
    question: { es: '¿Cuál es el imperativo negativo correcto de «perder» para «tú»?', hy: 'Ո՞րն է «perder» բայի ճիշտ ժխտական հրամայականը «tú» դեմքի համար։' },
    options: [
      { es: 'No pierdes el tiempo.', hy: 'Սխալ (սահմանական)' },
      { es: 'No pierde el tiempo.', hy: 'Սխալ (3-րդ դեմք)' },
      { es: 'No pierdas el tiempo.', hy: 'Ճիշտ (ստորադասական)' },
      { es: 'No perdieras el tiempo.', hy: 'Սխալ (անցյալ ստորադասական)' },
    ],
    correctIndex: 2,
    friendHint: { es: 'El imperativo negativo siempre usa el presente de subjuntivo.', hy: 'Ժխտական հրամայականը միշտ կազմվում է ստորադասական ներկայով։' },
    explanation: { es: 'Para aconsejar negativamente a «tú», se usa «no» + presente de subjuntivo: «no pierdas».', hy: '«Tú» դեմքով ժխտական խորհրդի համար օգտագործվում է «no» + ստորադասական ներկա՝ «no pierdas»։' },
  },
  {
    level: 11,
    prize: '64.000 €',
    question: { es: '¿Qué estructura sustituye correctamente a «en vez de»?', hy: 'Ո՞ր կառուցվածքն է ճիշտ փոխարինում «en vez de»-ին։' },
    options: [
      { es: 'En lugar de', hy: 'Փոխարեն' },
      { es: 'A causa de', hy: 'Պատճառով' },
      { es: 'A pesar de', hy: 'Չնայած' },
      { es: 'Por medio de', hy: 'Միջոցով' },
    ],
    correctIndex: 0,
    friendHint: { es: 'Aparece en «Pocas personas brillantes ___ cien mensajes».', hy: 'Հանդիպում է «Pocas personas brillantes ___ cien mensajes» նախադասության մեջ։' },
    explanation: { es: '«En lugar de» y «en vez de» expresan sustitución o preferencia.', hy: '«En lugar de» և «en vez de» արտահայտությունները ցույց են տալիս փոխարինում։' },
  },
  {
    level: 12,
    prize: '125.000 €',
    question: { es: 'Identifica la frase SIN errores con verbos de tipo «gustar»:', hy: 'Գտիր «gustar» տիպի բայով ԱՌԱՆՑ սխալի նախադասությունը.' },
    options: [
      { es: 'A ellos las horas sociales les parece una tortura.', hy: 'Սխալ՝ եզակի բայ հոգնակի ենթակայով' },
      { es: 'Ellos las horas sociales les parecen una tortura.', hy: 'Սխալ՝ բացակայում է «a»-ն' },
      { es: 'A ellos las horas sociales les parecen una tortura.', hy: 'Ճիշտ համաձայնեցում' },
      { es: 'A ellos las horas sociales se parecen una tortura.', hy: 'Սխալ դերանուն' },
    ],
    correctIndex: 2,
    friendHint: { es: 'Verifica la «a» inicial, el pronombre «les» y el verbo en plural.', hy: 'Ստուգիր սկզբի «a»-ն, «les» դերանունը և բայի հոգնակի թիվը։' },
    explanation: { es: '«A ellos» + «les» + «parecen» (concuerda con «las horas sociales»).', hy: '«A ellos» + «les» + «parecen» (համաձայնեցված է «las horas sociales»-ի հետ)։' },
  },
  {
    level: 13,
    prize: '250.000 €',
    question: { es: '¿Por qué lleva subjuntivo «el tiempo que lo necesites»?', hy: 'Ինչո՞ւ է «el tiempo que lo necesites» արտահայտությունում օգտագործվում ստորադասական եղանակ։' },
    options: [
      { es: 'Porque expresa una duración futura e indeterminada.', hy: 'Որովհետև արտահայտում է ապագա և անորոշ տևողություն։' },
      { es: 'Porque habla de un recuerdo de infancia.', hy: 'Որովհետև խոսում է մանկության հիշողության մասին։' },
      { es: 'Porque el verbo «necesitar» no tiene indicativo.', hy: 'Որովհետև «necesitar» բայը սահմանական չունի։' },
      { es: 'Porque siempre sigue a un sustantivo femenino.', hy: 'Որովհետև միշտ հաջորդում է իգական գոյականի։' },
    ],
    correctIndex: 0,
    friendHint: { es: 'Piensa si la duración ya es conocida o todavía está abierta al futuro.', hy: 'Մտածիր՝ տևողությունն արդեն հայտնի՞ է, թե՞ դեռ բաց է ապագայի համար։' },
    explanation: { es: 'Las oraciones relativas y temporales de duración abierta en futuro exigen subjuntivo.', hy: 'Ապագայի անորոշ տևողություն արտահայտող նախադասությունները պահանջում են ստորադասական։' },
  },
  {
    level: 14,
    prize: '500.000 €',
    question: { es: '¿Cuál de estas frases refleja una postura crítica equilibrada en un debate B2?', hy: 'Հետևյալ նախադասություններից ո՞րն է արտացոլում հավասարակշռված քննադատական դիրքորոշում B2 բանավեճում։' },
    options: [
      { es: 'El vídeo tiene razón en todo porque está en internet.', hy: 'Տեսանյութն ամեն ինչում ճիշտ է, որովհետև ինտերնետում է։' },
      { es: 'Estoy de acuerdo en parte; sin embargo, la necesidad de soledad depende más de la personalidad que del CI.', hy: 'Մասամբ համաձայն եմ, սակայն մենակության կարիքն ավելի շատ կախված է անհատականությունից, քան ինտելեկտի գործակցից։' },
      { es: 'Nunca nadie debería hablar con sus amigos.', hy: 'Երբեք ոչ ոք չպետք է խոսի իր ընկերների հետ։' },
      { es: 'Las personas extrovertidas no pueden resolver problemas.', hy: 'Էքստրավերտ մարդիկ չեն կարող խնդիրներ լուծել։' },
    ],
    correctIndex: 1,
    friendHint: { es: 'Busca matices, conectores contrastivos («sin embargo») y pensamiento crítico.', hy: 'Փնտրիր նրբերանգներ, հակադրական շաղկապ («sin embargo») և քննադատական միտք։' },
    explanation: { es: 'Argumentar con matices («estoy de acuerdo en parte; sin embargo...») es clave en nivel B2.', hy: 'Նրբերանգներով փաստարկելը («estoy de acuerdo en parte; sin embargo...») առանցքային է B2 մակարդակում։' },
  },
  {
    level: 15,
    prize: '1.000.000 €',
    question: { es: 'Elige la oración que combina correctamente «no porque + subjuntivo», «sino porque + indicativo» y «hacer + infinitivo»:', hy: 'Ընտրիր այն նախադասությունը, որը ճիշտ է համադրում «no porque + ստորադասական», «sino porque + սահմանական» և «hacer + անորոշ բայ» կառուցվածքները.' },
    options: [
      { es: 'Trabaja de noche no porque sea asocial, sino porque el silencio le hace sentir vivo.', hy: 'Նա գիշերն է աշխատում ոչ թե այն պատճառով, որ անհաղորդակից է, այլ որովհետև լռությունը նրան ստիպում է իրեն կենդանի զգալ։' },
      { es: 'Trabaja de noche no porque es asocial, sino porque el silencio le hace siente vivo.', hy: 'Սխալ՝ es և siente' },
      { es: 'Trabaja de noche no porque sea asocial, pero porque el silencio le hace sintiendo vivo.', hy: 'Սխալ՝ pero porque և sintiendo' },
      { es: 'Trabaja de noche no porque fuera asocial, sino porque el silencio le haga sentir vivo.', hy: 'Սխալ՝ ժամանակների և եղանակի անհամապատասխանություն' },
    ],
    correctIndex: 0,
    friendHint: { es: 'Revisa los tres puntos: «sea», «sino porque», «hace sentir».', hy: 'Ստուգիր երեք կետերը՝ «sea», «sino porque», «hace sentir»։' },
    explanation: { es: '¡Impecable! Cumple las tres reglas del nivel B2: no porque + subjuntivo (sea), sino porque + indicativo (hace) y hacer + infinitivo (sentir).', hy: 'Անթերի է։ Պահպանում է B2 մակարդակի բոլոր երեք կանոնները՝ sea, sino porque + hace և hacer + sentir։' },
  },
];

// Juego 4: La ruleta del debate (10 temas exactos)
export interface WheelTopic {
  id: string;
  label: string;
  labelHy: string;
  color: string;
  questions: BilingualText[];
  usefulExpressions: BilingualText[];
}

export const DEBATE_WHEEL_TOPICS: WheelTopic[] = [
  {
    id: 'w1',
    label: 'La inteligencia',
    labelHy: 'Ինտելեկտը',
    color: '#591424',
    questions: [
      { es: '¿Crees que existe un solo tipo de inteligencia o varias formas igualmente valiosas?', hy: 'Կարծո՞ւմ ես՝ կա ինտելեկտի մեկ տեսակ, թե՞ մի քանի հավասարապես արժեքավոր ձևեր։' },
      { es: '¿Puede una persona muy sociable ser igual de brillante intelectualmente?', hy: 'Կարո՞ղ է շատ շփվող մարդը լինել նույնքան փայլուն ինտելեկտուալ առումով։' },
    ],
    usefulExpressions: [
      { es: 'Desde mi punto de vista...', hy: 'Իմ տեսանկյունից...' },
      { es: 'No necesariamente...', hy: 'Ոչ պարտադիր...' },
    ],
  },
  {
    id: 'w2',
    label: 'La amistad',
    labelHy: 'Ընկերությունը',
    color: '#8A6222',
    questions: [
      { es: '¿Qué valoras más: hablar cada día con un amigo o poder retomar una charla profunda tras meses sin veros?', hy: 'Ի՞նչն ես ավելի շատ գնահատում՝ ամեն օր խոսե՞լ ընկերոջ հետ, թե՞ ամիսներ անց շարունակել խոր զրույցը։' },
      { es: '¿Es realista mantener más de cinco amistades verdaderamente profundas?', hy: 'Իրատեսակա՞ն է պահպանել հինգից ավելի իրապես խոր ընկերություն։' },
    ],
    usefulExpressions: [
      { es: 'En mi opinión...', hy: 'Իմ կարծիքով...' },
      { es: 'La verdad es que...', hy: 'Ճիշտն ասած...' },
    ],
  },
  {
    id: 'w3',
    label: 'La soledad',
    labelHy: 'Մենակությունը',
    color: '#6E1A2E',
    questions: [
      { es: '¿En qué momento la soledad deja de ser enriquecedora y se vuelve perjudicial?', hy: 'Ո՞ր պահից մենակությունը դադարում է հարստացնող լինել և դառնում վնասակար։' },
      { es: '¿Por qué a algunas personas les cuesta tanto pasar una tarde entera sin distracciones?', hy: 'Ինչո՞ւ է որոշ մարդկանց համար այդքան դժվար մի ամբողջ երեկո անցկացնել առանց շեղումների։' },
    ],
    usefulExpressions: [
      { es: 'Por un lado... por otro lado...', hy: 'Մի կողմից... մյուս կողմից...' },
      { es: 'Es un tema que da mucho que pensar.', hy: 'Սա թեմա է, որը շատ մտածելու տեղիք է տալիս։' },
    ],
  },
  {
    id: 'w4',
    label: 'La concentración',
    labelHy: 'Կենտրոնացումը',
    color: '#A87A30',
    questions: [
      { es: '¿Qué hábitos concretos te ayudan a proteger tu foco en un día lleno de tareas?', hy: 'Ի՞նչ կոնկրետ սովորություններ են օգնում պահպանել քո կենտրոնացումը ծանրաբեռնված օրը։' },
      { es: '¿Crees que la multitarea existe realmente o solo nos hace menos eficaces?', hy: 'Կարծո՞ւմ ես՝ բազմախնդրությունը իրականում գոյություն ունի, թե՞ միայն նվազեցնում է արդյունավետությունը։' },
    ],
    usefulExpressions: [
      { es: 'De hecho...', hy: 'Իրականում...' },
      { es: 'Cuanto menos ruido hay, mejor...', hy: 'Որքան քիչ աղմուկ կա, այնքան ավելի լավ...' },
    ],
  },
  {
    id: 'w5',
    label: 'Las emociones',
    labelHy: 'Զգացմունքները',
    color: '#4B101E',
    questions: [
      { es: '¿Cómo sabes cuándo estás emocionalmente saturado y necesitas una pausa?', hy: 'Ինչպե՞ս ես հասկանում, երբ հուզականորեն գերծանրաբեռնված ես և դադարի կարիք ունես։' },
      { es: '¿El silencio ayuda a entender las emociones o a veces nos hace darles demasiadas vueltas?', hy: 'Լռությունն օգնո՞ւմ է հասկանալ զգացմունքները, թե՞ երբեմն չափից շատ ենք ծանրութեթև անում։' },
    ],
    usefulExpressions: [
      { es: 'Depende de la persona.', hy: 'Կախված է մարդուց։' },
      { es: 'Sin embargo...', hy: 'Սակայն...' },
    ],
  },
  {
    id: 'w6',
    label: 'Las redes sociales',
    labelHy: 'Սոցիալական ցանցերը',
    color: '#966B27',
    questions: [
      { es: '¿Las redes sociales nos conectan más o multiplican las charlas superficiales?', hy: 'Սոցիալական ցանցերը մեզ ավելի՞ են կապում, թե՞ բազմապատկում են մակերեսային զրույցները։' },
      { es: '¿Serías capaz de pasar un mes sin revisar ninguna red social?', hy: 'Կկարողանայի՞ր մեկ ամիս անցկացնել առանց որևէ սոցիալական ցանց ստուգելու։' },
    ],
    usefulExpressions: [
      { es: 'A pesar de eso...', hy: 'Չնայած դրան...' },
      { es: 'Estoy de acuerdo en parte.', hy: 'Մասամբ համաձայն եմ։' },
    ],
  },
  {
    id: 'w7',
    label: 'Los límites personales',
    labelHy: 'Անձնական սահմանները',
    color: '#7A1F34',
    questions: [
      { es: '¿Cómo decir «no» a una quedada sin herir los sentimientos de un amigo cercano?', hy: 'Ինչպե՞ս «ոչ» ասել հանդիպմանը՝ առանց վիրավորելու մտերիմ ընկերոջ զգացմունքները։' },
      { es: '¿Por qué nos da miedo decepcionar a los demás cuando cuidamos nuestra energía?', hy: 'Ինչո՞ւ ենք վախենում հիասթափեցնել ուրիշներին, երբ հոգում ենք մեր էներգիայի մասին։' },
    ],
    usefulExpressions: [
      { es: 'No es que..., es que...', hy: 'Այնպես չէ, որ..., պարզապես...' },
      { es: 'Me identifico con lo que dice el vídeo.', hy: 'Ես ինձ տեսնում եմ տեսանյութում ասվածի մեջ։' },
    ],
  },
  {
    id: 'w8',
    label: 'La felicidad',
    labelHy: 'Երջանկությունը',
    color: '#B88A3C',
    questions: [
      { es: '¿La felicidad se encuentra más en la tranquilidad cotidiana o en grandes emociones compartidas?', hy: 'Երջանկությունն ավելի շատ առօրյա հանգստության մե՞ջ է, թե՞ մեծ համատեղ հույզերի։' },
      { es: '¿Qué papel tiene el trabajo con sentido en tu bienestar personal?', hy: 'Ի՞նչ դեր ունի իմաստալից աշխատանքը քո անձնական բարեկեցության մեջ։' },
    ],
    usefulExpressions: [
      { es: 'No creo que sea así.', hy: 'Չեմ կարծում, որ դա այդպես է։' },
      { es: '¿Y tú qué opinas al respecto?', hy: 'Իսկ դու ի՞նչ կարծիքի ես այս մասին։' },
    ],
  },
  {
    id: 'w9',
    label: 'La creatividad',
    labelHy: 'Ստեղծագործականությունը',
    color: '#5E1527',
    questions: [
      { es: '¿Tus mejores ideas nacen en soledad o conversando con otras personas?', hy: 'Քո լավագույն գաղափարները ծնվում են մենակությա՞ն մեջ, թե՞ ուրիշների հետ զրուցելիս։' },
      { es: '¿Por qué el aburrimiento sin pantallas suele despertar la imaginación?', hy: 'Ինչո՞ւ է առանց էկրանների ձանձրույթը հաճախ արթնացնում երևակայությունը։' },
    ],
    usefulExpressions: [
      { es: 'Nunca me lo había planteado.', hy: 'Երբեք այդ մասին չէի մտածել։' },
      { es: 'En lugar de...', hy: 'Փոխարեն...' },
    ],
  },
  {
    id: 'w10',
    label: 'La personalidad',
    labelHy: 'Անհատականությունը',
    color: '#82591D',
    questions: [
      { es: '¿Te consideras más introvertido, extrovertido o ambivertido? ¿Por qué?', hy: 'Քեզ ավելի շատ համարում ես ինտրովե՞րտ, էքստրավե՞րտ, թե՞ ամբիվերտ։ Ինչո՞ւ։' },
      { es: '¿Crees que nuestra necesidad de soledad cambia a lo largo de los años?', hy: 'Կարծո՞ւմ ես՝ մենակ մնալու մեր կարիքը փոխվում է տարիների ընթացքում։' },
    ],
    usefulExpressions: [
      { es: 'Estoy totalmente de acuerdo.', hy: 'Լիովին համաձայն եմ։' },
      { es: 'No estoy del todo de acuerdo.', hy: 'Ամբողջությամբ համաձայն չեմ։' },
    ],
  },
];

// Juego 5: Memory bilingüe
export const MEMORY_PAIRS: { id: string; es: string; hy: string }[] = [
  { id: 'm1', es: 'La soledad', hy: 'Մենակություն' },
  { id: 'm2', es: 'La timidez', hy: 'Ամաչկոտություն' },
  { id: 'm3', es: 'El cerebro', hy: 'Ուղեղ' },
  { id: 'm4', es: 'La recompensa', hy: 'Պարգևատրում' },
  { id: 'm5', es: 'El rompecabezas', hy: 'Գլուխկոտրուկ' },
  { id: 'm6', es: 'Abarrotado', hy: 'Մարդաշատ' },
  { id: 'm7', es: 'La madrugada', hy: 'Լուսադեմից առաջ' },
  { id: 'm8', es: 'El estímulo', hy: 'Ազդակ' },
  { id: 'm9', es: 'El reto', hy: 'Մարտահրավեր' },
  { id: 'm10', es: 'La quedada', hy: 'Հանդիպում' },
  { id: 'm11', es: 'Establecer límites', hy: 'Սահմաններ դնել' },
  { id: 'm12', es: 'La confianza', hy: 'Վստահություն' },
];

// Juego 6: Reconstruye la frase
export interface SentenceBuilderItem {
  id: string;
  words: string[];
  correctSentence: string;
  hy: string;
}

export const SENTENCE_BUILDER_ITEMS: SentenceBuilderItem[] = [
  {
    id: 'sb1',
    words: ['A', 'las', 'personas', 'muy', 'inteligentes', 'les', 'encanta', 'estar', 'solas.'],
    correctSentence: 'A las personas muy inteligentes les encanta estar solas.',
    hy: 'Շատ խելացի մարդիկ սիրում են մենակ մնալ։',
  },
  {
    id: 'sb2',
    words: ['Los', 'psicólogos', 'lo', 'llaman', 'cognición', 'introspectiva.'],
    correctSentence: 'Los psicólogos lo llaman cognición introspectiva.',
    hy: 'Հոգեբանները դա անվանում են ինքնավերլուծական ճանաչողություն։',
  },
  {
    id: 'sb3',
    words: ['Cuantas', 'menos', 'distracciones,', 'mayor', 'recompensa.'],
    correctSentence: 'Cuantas menos distracciones, mayor recompensa.',
    hy: 'Որքան քիչ են ուշադրությունը շեղող գործոնները, այնքան մեծ է ստացվող հաճույքը։',
  },
  {
    id: 'sb4',
    words: ['Y', 'no', 'es', 'que', 'sean', 'asociales.'],
    correctSentence: 'Y no es que sean asociales.',
    hy: 'Եվ այնպես չէ, որ նրանք չեն սիրում շփվել։',
  },
  {
    id: 'sb5',
    words: ['No', 'están', 'evitando', 'a', 'la', 'gente.', 'Están', 'protegiendo', 'su', 'foco.'],
    correctSentence: 'No están evitando a la gente. Están protegiendo su foco.',
    hy: 'Նրանք չեն խուսափում մարդկանցից։ Նրանք պահպանում են իրենց կենտրոնացումը։',
  },
  {
    id: 'sb6',
    words: ['Pocas', 'personas', 'brillantes', 'en', 'lugar', 'de', 'cien', 'mensajes.'],
    correctSentence: 'Pocas personas brillantes en lugar de cien mensajes.',
    hy: 'Նախընտրիր մի քանի փայլուն մտքի տեր մարդկանց հետ շփումը՝ հարյուրավոր հաղորդագրությունների փոխարեն։',
  },
  {
    id: 'sb7',
    words: ['Disfruta', 'de', 'estar', 'solo', 'el', 'tiempo', 'que', 'lo', 'necesites.'],
    correctSentence: 'Disfruta de estar solo el tiempo que lo necesites.',
    hy: 'Վայելիր մենակությունը այնքան ժամանակ, որքան դրա կարիքն ունես։',
  },
];

// Juego 7: Detective de errores
export interface ErrorCase {
  id: string;
  wrongSentence: string;
  wrongSegment: string;
  options: string[];
  correctReplacement: string;
  correctedSentence: string;
  hy: string;
  explanation: BilingualText;
}

export const ERROR_DETECTIVE_CASES: ErrorCase[] = [
  {
    id: 'ec1',
    wrongSentence: 'No es que son asociales, es gestión energética.',
    wrongSegment: 'son',
    options: ['sean', 'fueron', 'están'],
    correctReplacement: 'sean',
    correctedSentence: 'No es que sean asociales, es gestión energética.',
    hy: 'Այնպես չէ, որ նրանք անհաղորդակից են, դա էներգիայի կառավարում է։',
    explanation: {
      es: '«No es que» siempre rige presente de subjuntivo («sean») porque niega una suposición.',
      hy: '«No es que»-ն միշտ պահանջում է ստորադասական ներկա («sean»), քանի որ մերժում է ենթադրությունը։',
    },
  },
  {
    id: 'ec2',
    wrongSentence: 'Y no porque son tímidas, sino porque piensan de otro modo.',
    wrongSegment: 'son',
    options: ['sean', 'serán', 'eran'],
    correctReplacement: 'sean',
    correctedSentence: 'Y no porque sean tímidas, sino porque piensan de otro modo.',
    hy: 'Եվ ոչ թե այն պատճառով, որ նրանք ամաչկոտ են, այլ որովհետև այլ կերպ են մտածում։',
    explanation: {
      es: '«No porque» introduce la causa rechazada y requiere subjuntivo («sean»).',
      hy: '«No porque»-ն ներմուծում է մերժված պատճառը և պահանջում է ստորադասական («sean»)։',
    },
  },
  {
    id: 'ec3',
    wrongSentence: 'Cuanto menos distracciones, mayor recompensa.',
    wrongSegment: 'Cuanto',
    options: ['Cuantas', 'Cuantos', 'Cuando'],
    correctReplacement: 'Cuantas',
    correctedSentence: 'Cuantas menos distracciones, mayor recompensa.',
    hy: 'Որքան քիչ են շեղող գործոնները, այնքան մեծ է պարգևատրումը։',
    explanation: {
      es: 'Debe concordar en femenino plural con «distracciones»: «Cuantas menos distracciones».',
      hy: 'Պետք է իգական հոգնակիով համաձայնեցվի «distracciones» բառի հետ՝ «Cuantas menos distracciones»։',
    },
  },
  {
    id: 'ec4',
    wrongSentence: 'Trabajar en un proyecto difícil les hace sienten vivos.',
    wrongSegment: 'sienten',
    options: ['sentir', 'sintiendo', 'sentido'],
    correctReplacement: 'sentir',
    correctedSentence: 'Trabajar en un proyecto difícil les hace sentir vivos.',
    hy: 'Բարդ նախագծի վրա աշխատելը նրանց ստիպում է իրենց կենդանի զգալ։',
    explanation: {
      es: 'La perífrasis causativa es «hacer + infinitivo»: «les hace sentir vivos».',
      hy: 'Պատճառական կառուցվածքը «hacer + անորոշ բայ» է՝ «les hace sentir vivos»։',
    },
  },
  {
    id: 'ec5',
    wrongSentence: 'Disfruta de estar solo el tiempo que lo necesitas.',
    wrongSegment: 'necesitas',
    options: ['necesites', 'necesitaste', 'necesitarás'],
    correctReplacement: 'necesites',
    correctedSentence: 'Disfruta de estar solo el tiempo que lo necesites.',
    hy: 'Վայելիր մենակությունը այնքան ժամանակ, որքան դրա կարիքն ունես։',
    explanation: {
      es: 'Cuando «el tiempo que» expresa una duración futura indeterminada, exige subjuntivo: «necesites».',
      hy: 'Երբ «el tiempo que»-ն արտահայտում է անորոշ ապագա տևողություն, պահանջում է ստորադասական՝ «necesites»։',
    },
  },
  {
    id: 'ec6',
    wrongSentence: 'No pierdes el tiempo con cien mensajes innecesarios.',
    wrongSegment: 'pierdes',
    options: ['pierdas', 'pierde', 'perder'],
    correctReplacement: 'pierdas',
    correctedSentence: 'No pierdas el tiempo con cien mensajes innecesarios.',
    hy: 'Մի՛ վատնիր ժամանակդ հարյուր ավելորդ հաղորդագրությունների վրա։',
    explanation: {
      es: 'El imperativo negativo siempre emplea el presente de subjuntivo: «No pierdas».',
      hy: 'Ժխտական հրամայականը միշտ կազմվում է ստորադասական ներկայով՝ «No pierdas»։',
    },
  },
  {
    id: 'ec7',
    wrongSentence: 'A ellos las horas sociales les parece una tortura.',
    wrongSegment: 'parece',
    options: ['parecen', 'pareces', 'pareció'],
    correctReplacement: 'parecen',
    correctedSentence: 'A ellos las horas sociales les parecen una tortura.',
    hy: 'Սոցիալական ժամերը նրանց համար տանջանք են թվում։',
    explanation: {
      es: '«Las horas sociales» es el sujeto en plural, por eso el verbo concuerda en plural: «parecen».',
      hy: '«Las horas sociales»-ը հոգնակի ենթակա է, ուստի բայը պետք է լինի հոգնակի՝ «parecen»։',
    },
  },
  {
    id: 'ec8',
    wrongSentence: 'Prefiero leer en lugar de mirando el teléfono.',
    wrongSegment: 'mirando',
    options: ['mirar', 'miro', 'mirado'],
    correctReplacement: 'mirar',
    correctedSentence: 'Prefiero leer en lugar de mirar el teléfono.',
    hy: 'Նախընտրում եմ կարդալ՝ հեռախոսին նայելու փոխարեն։',
    explanation: {
      es: 'Tras la preposición «de» en «en lugar de», el verbo va siempre en infinitivo: «mirar».',
      hy: '«En lugar de»-ի «de» նախդրից հետո բայը միշտ դրվում է անորոշ ձևով՝ «mirar»։',
    },
  },
];

// Juego 8: Escucha y completa
export interface ListenCompleteItem {
  id: string;
  segmentId: number;
  startSec: number;
  endSec: number;
  before: string;
  blank: string;
  accepted: string[];
  after: string;
  fullEs: string;
  hy: string;
  hint: BilingualText;
}

export const LISTEN_COMPLETE_ITEMS: ListenCompleteItem[] = [
  {
    id: 'lc1',
    segmentId: 3,
    startSec: 7,
    endSec: 9.5,
    before: 'Los psicólogos lo llaman ',
    blank: 'cognición introspectiva',
    accepted: ['cognición introspectiva', 'cognicion introspectiva'],
    after: '.',
    fullEs: 'Los psicólogos lo llaman cognición introspectiva.',
    hy: 'Հոգեբանները դա անվանում են ինքնավերլուծական ճանաչողություն։',
    hint: { es: 'Dos palabras: empieza por «cogn... intro...».', hy: 'Երկու բառ. սկսվում է «cogn... intro...»-ով։' },
  },
  {
    id: 'lc2',
    segmentId: 7,
    startSec: 20,
    endSec: 23.5,
    before: 'El trabajo profundo les ilumina mucho más que una ',
    blank: 'charla superficial',
    accepted: ['charla superficial'],
    after: '.',
    fullEs: 'El trabajo profundo les ilumina mucho más que una charla superficial.',
    hy: 'Խոր կենտրոնացում պահանջող աշխատանքը նրանց շատ ավելի է ոգևորում, քան մակերեսային զրույցը։',
    hint: { es: 'Expresión de dos palabras que significa «conversación ligera».', hy: 'Երկու բառից կազմված արտահայտություն՝ «մակերեսային զրույց»։' },
  },
  {
    id: 'lc3',
    segmentId: 9,
    startSec: 26,
    endSec: 28.5,
    before: 'Cuantas menos distracciones, mayor ',
    blank: 'recompensa',
    accepted: ['recompensa'],
    after: '.',
    fullEs: 'Cuantas menos distracciones, mayor recompensa.',
    hy: 'Որքան քիչ են ուշադրությունը շեղող գործոնները, այնքան մեծ է ստացվող հաճույքը։',
    hint: { es: 'Sustantivo femenino sinónimo de «premio» o «gratificación».', hy: 'Իգական գոյական՝ «պարգևատրում»։' },
  },
  {
    id: 'lc4',
    segmentId: 15,
    startSec: 39,
    endSec: 41.5,
    before: 'Es simplemente ',
    blank: 'gestión energética',
    accepted: ['gestión energética', 'gestion energetica'],
    after: '.',
    fullEs: 'Es simplemente gestión energética.',
    hy: 'Նրանք պարզապես կառավարում են իրենց էներգիան։',
    hint: { es: 'Dos palabras relacionadas con administrar la energía.', hy: 'Երկու բառ՝ էներգիայի կառավարում։' },
  },
  {
    id: 'lc5',
    segmentId: 20,
    startSec: 50,
    endSec: 53,
    before: 'Están ',
    blank: 'protegiendo',
    accepted: ['protegiendo'],
    after: ' su foco.',
    fullEs: 'Están protegiendo su foco.',
    hy: 'Նրանք պահպանում են իրենց կենտրոնացումը։',
    hint: { es: 'Gerundio del verbo «proteger».', hy: '«Proteger» բայի դերբայը։' },
  },
  {
    id: 'lc6',
    segmentId: 25,
    startSec: 60,
    endSec: 63,
    before: 'Y da muchos más noes a las ',
    blank: 'quedadas',
    accepted: ['quedadas'],
    after: '.',
    fullEs: 'Y da muchos más noes a las quedadas.',
    hy: 'Եվ ավելի հաճախ «ո՛չ» ասա հանդիպումների առաջարկներին։',
    hint: { es: 'Sustantivo plural que significa «reuniones informales».', hy: 'Հոգնակի գոյական՝ «հանդիպումներ»։' },
  },
];

// Juego 9: El duelo intelectual
export interface DuelQuestion {
  id: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export const DUEL_QUESTIONS: DuelQuestion[] = [
  {
    id: 'dq1',
    question: { es: '¿Qué significa «abarrotado»?', hy: 'Ի՞նչ է նշանակում «abarrotado»։' },
    options: [
      { es: 'Lleno de gente hasta rebosar', hy: 'Մարդաշատ, լեփ-լեցուն' },
      { es: 'Silencioso y vacío', hy: 'Լուռ և դատարկ' },
      { es: 'Rápido y eficaz', hy: 'Արագ և արդյունավետ' },
    ],
    correctIndex: 0,
    explanation: { es: '«Una sala abarrotada» = muy llena de personas.', hy: '«Una sala abarrotada» նշանակում է մարդաշատ սենյակ։' },
  },
  {
    id: 'dq2',
    question: { es: 'Completa: «No porque ______ tímidos, sino porque se concentran mejor.»', hy: 'Լրացրու. «Ոչ թե այն պատճառով, որ ամաչկոտ են, այլ որովհետև ավելի լավ են կենտրոնանում։»' },
    options: [
      { es: 'son', hy: 'son' },
      { es: 'sean', hy: 'sean' },
      { es: 'eran', hy: 'eran' },
    ],
    correctIndex: 1,
    explanation: { es: '«No porque» exige presente de subjuntivo: «sean».', hy: '«No porque»-ն պահանջում է ստորադասական՝ «sean»։' },
  },
  {
    id: 'dq3',
    question: { es: '¿Qué preposición acompaña a «confiar»?', hy: 'Ո՞ր նախդիրն է ուղեկցում «confiar» բային։' },
    options: [
      { es: 'en', hy: 'en' },
      { es: 'de', hy: 'de' },
      { es: 'a', hy: 'a' },
    ],
    correctIndex: 0,
    explanation: { es: 'Siempre decimos «confiar en alguien / en algo».', hy: 'Միշտ ասում ենք «confiar en»։' },
  },
  {
    id: 'dq4',
    question: { es: '¿Cuál es el imperativo afirmativo de «decir» (tú)?', hy: 'Ո՞րն է «decir» բայի հաստատական հրամայականը (tú)։' },
    options: [
      { es: 'Dice', hy: 'Dice' },
      { es: 'Di', hy: 'Di' },
      { es: 'Diga', hy: 'Diga' },
    ],
    correctIndex: 1,
    explanation: { es: '«Di sí a los retos.»', hy: '«Di sí a los retos» («Այո՛» ասա մարտահրավերներին)։' },
  },
  {
    id: 'dq5',
    question: { es: '¿Cómo se dice «սահմաններ դնել» en español?', hy: 'Ինչպե՞ս է «սահմաններ դնել»-ը իսպաներեն։' },
    options: [
      { es: 'Establecer límites', hy: 'Սահմաններ դնել' },
      { es: 'Equivaler a', hy: 'Համարժեք լինել' },
      { es: 'Recuperar energía', hy: 'Վերականգնել էներգիան' },
    ],
    correctIndex: 0,
    explanation: { es: '«Establecer límites» es la expresión clave del vocabulario.', hy: '«Establecer límites»-ը բառապաշարի առանցքային արտահայտությունն է։' },
  },
  {
    id: 'dq6',
    question: { es: 'Completa: «El silencio me hace ______ mejor.»', hy: 'Լրացրու. «Լռությունն ինձ ստիպում է ավելի լավ մտածել։»' },
    options: [
      { es: 'pienso', hy: 'pienso' },
      { es: 'pensar', hy: 'pensar' },
      { es: 'pensando', hy: 'pensando' },
    ],
    correctIndex: 1,
    explanation: { es: 'Estructura causativa: hacer + infinitivo («pensar»).', hy: 'Պատճառական կառուցվածք՝ hacer + անորոշ բայ («pensar»)։' },
  },
  {
    id: 'dq7',
    question: { es: '¿Qué consejo cierra el vídeo en el minuto 1:07?', hy: 'Ո՞ր խորհուրդն է եզրափակում տեսանյութը 1:07 րոպեին։' },
    options: [
      { es: 'Responde a cien mensajes cada mañana.', hy: 'Ամեն առավոտ պատասխանիր հարյուր հաղորդագրության։' },
      { es: 'Disfruta de estar solo el tiempo que lo necesites.', hy: 'Վայելիր մենակությունը այնքան ժամանակ, որքան դրա կարիքն ունես։' },
      { es: 'Evita todos los retos difíciles.', hy: 'Խուսափիր բոլոր բարդ մարտահրավերներից։' },
    ],
    correctIndex: 1,
    explanation: { es: 'El cierre literal invita a disfrutar de la soledad el tiempo necesario.', hy: 'Վերջաբանը բառացի հրավիրում է վայելել մենակությունը անհրաժեշտ ժամանակով։' },
  },
  {
    id: 'dq8',
    question: { es: 'Completa: «Prefiero leer ______ mirar el móvil.»', hy: 'Լրացրու. «Նախընտրում եմ կարդալ՝ հեռախոսին նայելու փոխարեն։»' },
    options: [
      { es: 'en lugar de', hy: 'փոխարեն' },
      { es: 'sin embargo', hy: 'սակայն' },
      { es: 'a pesar de', hy: 'չնայած' },
    ],
    correctIndex: 0,
    explanation: { es: '«En lugar de + infinitivo» expresa preferencia o sustitución.', hy: '«En lugar de + անորոշ բայ» արտահայտում է նախընտրություն։' },
  },
];

// Juego 10: Escape Room: La habitación del silencio
export interface EscapePuzzle {
  id: 'books' | 'computer' | 'clock' | 'notes';
  objectLabel: BilingualText;
  digitPosition: number;
  digitValue: string;
  story: BilingualText;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  rewardMessage: BilingualText;
}

export const ESCAPE_PUZZLES: EscapePuzzle[] = [
  {
    id: 'books',
    objectLabel: { es: 'La estantería de libros', hy: 'Գրապահարանը' },
    digitPosition: 1,
    digitValue: '4',
    story: {
      es: 'Entre los volúmenes de psicología encuentras una nota oculta con una adivinanza léxica.',
      hy: 'Հոգեբանության հատորների արանքում գտնում ես բառապաշարային հանելուկով թաքնված գրություն։',
    },
    question: {
      es: '¿Cuál es el sinónimo exacto de «rompecabezas» y «reto» respectivamente?',
      hy: 'Որո՞նք են «rompecabezas» և «reto» բառերի համապատասխան հոմանիշները։',
    },
    options: [
      { es: 'Acertijo y desafío', hy: 'Հանելուկ և մարտահրավեր' },
      { es: 'Ruido y tortura', hy: 'Աղմուկ և տանջանք' },
      { es: 'Descanso y quedada', hy: 'Հանգիստ և հանդիպում' },
    ],
    correctIndex: 0,
    rewardMessage: {
      es: '¡Correcto! Detrás del lomo dorado aparece el primer dígito de la caja fuerte: 4.',
      hy: 'Ճիշտ է։ Ոսկե կազմի հետևում հայտնվում է չհրկիզվող պահարանի առաջին թվանշանը՝ 4։',
    },
  },
  {
    id: 'computer',
    objectLabel: { es: 'El ordenador cifrado', hy: 'Գաղտնագրված համակարգիչը' },
    digitPosition: 2,
    digitValue: '7',
    story: {
      es: 'La pantalla muestra una frase del vídeo con un error gramatical que bloquea el sistema.',
      hy: 'Էկրանին երևում է տեսանյութից մի նախադասություն՝ քերականական սխալով, որն արգելափակում է համակարգը։',
    },
    question: {
      es: 'Corrige la frase para desbloquear el archivo: «Y no es que son asociales; es gestión energética.»',
      hy: 'Ուղղիր նախադասությունը՝ ֆայլն ապակողպելու համար. «Y no es que son asociales; es gestión energética.»',
    },
    options: [
      { es: 'Y no es que sean asociales; es gestión energética.', hy: 'Ճիշտ՝ ստորադասական (sean)' },
      { es: 'Y no es que estar asociales; es gestión energética.', hy: 'Սխալ՝ անորոշ ձև' },
      { es: 'Y no es que eran asociales; es gestión energética.', hy: 'Սխալ՝ անցյալ սահմանական' },
    ],
    correctIndex: 0,
    rewardMessage: {
      es: '¡Archivo descifrado! En la consola aparece el segundo dígito del código: 7.',
      hy: 'Ֆայլը վերծանված է։ Էկրանին հայտնվում է գաղտնաբառի երկրորդ թվանշանը՝ 7։',
    },
  },
  {
    id: 'clock',
    objectLabel: { es: 'El reloj de latón', hy: 'Արույրե պատի ժամացույցը' },
    digitPosition: 3,
    digitValue: '3',
    story: {
      es: 'Las agujas del reloj están detenidas en la hora exacta que menciona el vídeo para el trabajo profundo nocturno.',
      hy: 'Ժամացույցի սլաքները կանգ են առել հենց այն ժամին, որը տեսանյութը նշում է գիշերային խոր աշխատանքի համար։',
    },
    question: {
      es: '¿A qué hora de la madrugada dice el vídeo que trabajar en un proyecto complicado les hace sentir vivos?',
      hy: 'Լուսադեմից առաջ ժամը քանիսի՞ն է տեսանյութն ասում, որ բարդ նախագծի վրա աշխատելը նրանց ստիպում է կենդանի զգալ։',
    },
    options: [
      { es: 'A la una de la madrugada', hy: 'Գիշերվա ժամը մեկին' },
      { es: 'A las tres de la madrugada', hy: 'Գիշերվա ժամը երեքին' },
      { es: 'A las seis de la madrugada', hy: 'Առավոտյան ժամը վեցին' },
    ],
    correctIndex: 1,
    rewardMessage: {
      es: '¡El péndulo suena tres veces! El tercer dígito del código es: 3.',
      hy: 'Ճոճանակը երեք անգամ զարկում է։ Գաղտնաբառի երրորդ թվանշանն է՝ 3։',
    },
  },
  {
    id: 'notes',
    objectLabel: { es: 'El cuaderno del escritorio', hy: 'Գրասեղանի նոթատետրը' },
    digitPosition: 4,
    digitValue: '9',
    story: {
      es: 'En la última página del cuaderno hay una frase incompleta sobre el tiempo en soledad.',
      hy: 'Նոթատետրի վերջին էջում մենակության ժամանակի մասին անավարտ նախադասություն կա։',
    },
    question: {
      es: 'Completa correctamente: «Disfruta de estar solo el tiempo que lo ______ .»',
      hy: 'Ճիշտ լրացրու. «Վայելիր մենակությունը այնքան ժամանակ, որքան դրա կարիքն ունես։»',
    },
    options: [
      { es: 'necesitas', hy: 'necesitas (սահմանական)' },
      { es: 'necesitar', hy: 'necesitar (անորոշ)' },
      { es: 'necesites', hy: 'necesites (ստորադասական)' },
    ],
    correctIndex: 2,
    rewardMessage: {
      es: '¡Tinta revelada! El cuarto y último dígito del código es: 9. ¡Ya puedes abrir la caja fuerte (4739)!',
      hy: 'Թանաքը բացահայտվեց։ Չորրորդ և վերջին թվանշանն է՝ 9։ Արդեն կարող ես բացել չհրկիզվող պահարանը (4739)։',
    },
  },
];

// Juego 11: El equilibrio de la vida (5 situaciones exactas)
export interface LifeScenario {
  id: string;
  title: BilingualText;
  situation: BilingualText;
  choices: {
    id: string;
    reaction: BilingualText;
    consequence: BilingualText;
    reflectionPrompt: BilingualText;
  }[];
}

export const LIFE_BALANCE_SCENARIOS: LifeScenario[] = [
  {
    id: 'lb1',
    title: { es: 'Situación 1 · Invitación tras una semana agotadora', hy: 'Իրավիճակ 1 · Հրավեր հոգնեցուցիչ շաբաթից հետո' },
    situation: {
      es: 'Tus amigos te invitan a una quedada muy animada el viernes por la noche, pero llevas cinco días sin parar y te sientes sin energía.',
      hy: 'Ընկերներդ քեզ հրավիրում են ուրբաթ երեկոյան շատ աշխույժ հանդիպման, բայց դու հինգ օր անդադար աշխատել ես և քեզ ուժասպառ ես զգում։',
    },
    choices: [
      {
        id: 'lb1_a',
        reaction: { es: 'Les digo con sinceridad que necesito descansar esta noche y propongo vernos el domingo para un café tranquilo.', hy: 'Անկեղծ ասում եմ, որ այս երեկո հանգստի կարիք ունեմ, և առաջարկում եմ կիրակի հանդիպել հանգիստ սուրճի համար։' },
        consequence: { es: 'Proteges tu recuperación energética y, al mismo tiempo, demuestras interés real en mantener el vínculo ofreciendo una alternativa.', hy: 'Պաշտպանում ես քո էներգիայի վերականգնումը և միաժամանակ իրական հետաքրքրություն ցույց տալիս՝ առաջարկելով այլընտրանք։' },
        reflectionPrompt: { es: '¿Sueles proponer una alternativa cuando rechazas una invitación?', hy: 'Սովորաբար այլընտրանք առաջարկո՞ւմ ես, երբ մերժում ես հրավերը։' },
      },
      {
        id: 'lb1_b',
        reaction: { es: 'Decido ir una hora para saludarles y compartir un rato, avisando desde el principio que me marcharé pronto.', hy: 'Որոշում եմ մեկ ժամով գնալ նրանց տեսնելու, նախապես զգուշացնելով, որ շուտ եմ գնալու։' },
        consequence: { es: 'Mantienes el contacto social sin sobrecargarte toda la noche, aunque exige firmeza para marcharte a la hora prevista.', hy: 'Պահպանում ես սոցիալական շփումը՝ առանց ամբողջ գիշեր ծանրաբեռնվելու, թեև պահանջվում է հաստատակամություն՝ ժամանակին հեռանալու համար։' },
        reflectionPrompt: { es: '¿Te resulta fácil marcharte pronto o te cuesta cortar la conversación?', hy: 'Հե՞շտ է քեզ համար շուտ հեռանալ, թե՞ դժվար է ընդհատել զրույցը։' },
      },
      {
        id: 'lb1_c',
        reaction: { es: 'Voy toda la noche para no decepcionar a nadie, aunque mañana esté exhausto.', hy: 'Գնում եմ ամբողջ գիշեր, որպեսզի ոչ մեկին չհիասթափեցնեմ, թեկուզ վաղը ուժասպառ լինեմ։' },
        consequence: { es: 'Evitas la incomodidad inmediata de decir no, pero corres el riesgo de acumular cansancio y disfrutar menos de la reunión.', hy: 'Խուսափում ես «ոչ» ասելու անմիջական անհարմարությունից, բայց ռիսկի ես դիմում կուտակել հոգնածություն և ավելի քիչ վայելել հանդիպումը։' },
        reflectionPrompt: { es: '¿En qué momentos sientes que vale la pena hacer un esfuerzo extra por estar presente?', hy: 'Ո՞ր պահերին ես զգում, որ արժե լրացուցիչ ջանք գործադրել՝ ներկա լինելու համար։' },
      },
    ],
  },
  {
    id: 'lb2',
    title: { es: 'Situación 2 · Proyecto importante y teléfono imparable', hy: 'Իրավիճակ 2 · Կարևոր նախագիծ և անդադար զանգող հեռախոս' },
    situation: {
      es: 'Estás inmerso en un proyecto complejo que exige toda tu atención, pero tu móvil no deja de sonar con mensajes y llamadas no urgentes.',
      hy: 'Դու խորասուզված ես բարդ նախագծի մեջ, որը պահանջում է քո ամբողջ ուշադրությունը, բայց հեռախոսդ չի դադարում զանգել ոչ հրատապ հաղորդագրություններով։',
    },
    choices: [
      {
        id: 'lb2_a',
        reaction: { es: 'Activo el modo «No molestar» durante dos horas y respondo a todos cuando termine este bloque de trabajo.', hy: 'Երկու ժամով միացնում եմ «Չանհանգստացնել» ռեժիմը և բոլորին պատասխանում եմ այս աշխատանքային հատվածն ավարտելուց հետո։' },
        consequence: { es: 'Mantienes el flujo de concentración profunda y terminas antes con mayor calidad, aunque quizá alguien espere un poco más por tu respuesta.', hy: 'Պահպանում ես խոր կենտրոնացման հոսքը և ավելի շուտ ու որակյալ ես ավարտում, թեև գուցե ինչ-որ մեկը մի փոքր ավելի սպասի պատասխանիդ։' },
        reflectionPrompt: { es: '¿Cuánto tiempo te cuesta recuperar el foco después de una interrupción?', hy: 'Որքա՞ն ժամանակ է քեզ պետք՝ ընդհատումից հետո կենտրոնացումը վերականգնելու համար։' },
      },
      {
        id: 'lb2_b',
        reaction: { es: 'Envío un mensaje breve avisando de que estoy ocupado hasta las 18:00 y dejo el móvil en otra habitación.', hy: 'Կարճ հաղորդագրություն եմ ուղարկում՝ տեղեկացնելով, որ զբաղված եմ մինչև 18:00-ն, և հեռախոսը թողնում եմ մյուս սենյակում։' },
        consequence: { es: 'Comunicas tus límites con claridad y tranquilidad, reduciendo la ansiedad tanto en ti como en quienes te escriben.', hy: 'Հստակ և հանգիստ հաղորդում ես քո սահմանները՝ նվազեցնելով լարվածությունը թե՛ քեզ, թե՛ քեզ գրողների համար։' },
        reflectionPrompt: { es: '¿Crees que hoy existe la presión de responder al instante?', hy: 'Կարծո՞ւմ ես՝ այսօր կա անմիջապես պատասխանելու ճնշում։' },
      },
      {
        id: 'lb2_c',
        reaction: { es: 'Respondo a cada mensaje a medida que llega para no acumular pendientes.', hy: 'Պատասխանում եմ ամեն հաղորդագրության հենց ստանալիս, որպեսզի չկուտակվեն։' },
        consequence: { es: 'Te mantienes disponible para los demás, pero fragmentas tu atención y el proyecto complejo puede llevarte mucho más tiempo.', hy: 'Մնում ես հասանելի մյուսների համար, բայց մասնատում ես ուշադրությունդ, և բարդ նախագիծը կարող է շատ ավելի երկար տևել։' },
        reflectionPrompt: { es: '¿Cuándo prefieres inmediatez y cuándo prefieres bloques sin interrupciones?', hy: 'Ե՞րբ ես նախընտրում անմիջական արձագանքը և ե՞րբ՝ առանց ընդհատումների ժամանակը։' },
      },
    ],
  },
  {
    id: 'lb3',
    title: { es: 'Situación 3 · Fin de semana en soledad', hy: 'Իրավիճակ 3 · Հանգստյան օրեր մենակության մեջ' },
    situation: {
      es: 'Deseas pasar todo el fin de semana a solas leyendo, paseando y reflexionando, pero tu familia te pregunta si te ocurre algo malo.',
      hy: 'Ցանկանում ես ամբողջ հանգստյան օրերն անցկացնել մենակ՝ կարդալով, զբոսնելով և մտորելով, բայց ընտանիքդ հարցնում է՝ արդյոք ինչ-որ վատ բան է պատահել։',
    },
    choices: [
      {
        id: 'lb3_a',
        reaction: { es: 'Les explico con cariño que estoy muy bien y que pasar tiempo a solas es mi manera de recargar energía.', hy: 'Ջերմությամբ բացատրում եմ, որ ինձ մոտ ամեն ինչ կարգին է, և մենակ ժամանակ անցկացնելն իմ էներգիան վերականգնելու ձևն է։' },
        consequence: { es: 'Ayudas a tu entorno a comprender que la soledad elegida no significa tristeza ni rechazo, fortaleciendo la confianza mutua.', hy: 'Օգնում ես շրջապատիդ հասկանալ, որ ընտրված մենակությունը չի նշանակում տխրություն կամ մերժում՝ ամրապնդելով փոխադարձ վստահությունը։' },
        reflectionPrompt: { es: '¿Tu entorno suele entender bien la diferencia entre estar solo y sentirse solo?', hy: 'Քո շրջապատը սովորաբար լա՞վ է հասկանում մենակ լինելու և մենակ զգալու տարբերությունը։' },
      },
      {
        id: 'lb3_b',
        reaction: { es: 'Propongo comer juntos el sábado al mediodía y reservar el resto del fin de semana para mí.', hy: 'Առաջարկում եմ շաբաթ կեսօրին միասին ճաշել, իսկ հանգստյան օրերի մնացած մասը պահել ինձ համար։' },
        consequence: { es: 'Encuentras un equilibrio práctico entre el tiempo familiar y tu necesidad personal de introspección.', hy: 'Գտնում ես գործնական հավասարակշռություն ընտանեկան ժամանակի և ինքնավերլուծության քո կարիքի միջև։' },
        reflectionPrompt: { es: '¿Qué proporción entre compañía y soledad te hace sentir mejor en un fin de semana?', hy: 'Հանգստյան օրերին ընկերակցության և մենակության ի՞նչ հարաբերակցությունն է քեզ ամենալավը զգացնել տալիս։' },
      },
      {
        id: 'lb3_c',
        reaction: { es: 'No doy explicaciones y apago el teléfono hasta el lunes.', hy: 'Ոչ մի բացատրություն չեմ տալիս և հեռախոսն անջատում եմ մինչև երկուշաբթի։' },
        consequence: { es: 'Consigues silencio total de inmediato, pero la falta de comunicación puede generar preocupación innecesaria en las personas que te quieren.', hy: 'Անմիջապես ստանում ես լիակատար լռություն, բայց հաղորդակցության բացակայությունը կարող է ավելորդ անհանգստություն առաջացնել քեզ սիրող մարդկանց մոտ։' },
        reflectionPrompt: { es: '¿Cómo combinar la autonomía personal con la consideración hacia los demás?', hy: 'Ինչպե՞ս համադրել անձնական ինքնուրույնությունը մյուսների նկատմամբ ուշադրության հետ։' },
      },
    ],
  },
  {
    id: 'lb4',
    title: { es: 'Situación 4 · Un reto intelectual exigente', hy: 'Իրավիճակ 4 · Բարդ մտավոր մարտահրավեր' },
    situation: {
      es: 'Te ofrecen liderar una tarea intelectualmente compleja que nadie en el equipo se atreve a asumir porque requiere investigar en profundidad.',
      hy: 'Քեզ առաջարկում են ղեկավարել մտավոր առումով բարդ առաջադրանք, որը թիմում ոչ ոք չի համարձակվում ստանձնել, քանի որ խոր ուսումնասիրություն է պահանջում։',
    },
    choices: [
      {
        id: 'lb4_a',
        reaction: { es: 'Acepto el reto con la condición de proteger bloques diarios de trabajo profundo sin reuniones.', hy: 'Ընդունում եմ մարտահրավերը՝ պայմանով, որ ամեն օր կպահպանեմ առանց ժողովների խոր աշխատանքի ժամեր։' },
        consequence: { es: 'Aprovechas una oportunidad de crecimiento profesional y, al mismo tiempo, creas las condiciones reales para tener éxito.', hy: 'Օգտվում ես մասնագիտական աճի հնարավորությունից և միաժամանակ ստեղծում հաջողության իրական պայմաններ։' },
        reflectionPrompt: { es: '¿Qué condiciones necesitas para disfrutar de un desafío exigente?', hy: 'Ի՞նչ պայմաններ են քեզ անհրաժեշտ՝ բարդ մարտահրավերը վայելելու համար։' },
      },
      {
        id: 'lb4_b',
        reaction: { es: 'Propongo colaborar con una sola persona brillante del equipo para contrastar ideas.', hy: 'Առաջարկում եմ համագործակցել թիմից ընդամենը մեկ փայլուն մասնագետի հետ՝ գաղափարները համեմատելու համար։' },
        consequence: { es: 'Combinas concentración con diálogo de alta calidad, evitando tanto el aislamiento total como las reuniones multitudinarias.', hy: 'Համադրում ես կենտրոնացումն ու բարձրորակ երկխոսությունը՝ խուսափելով թե՛ լիակատար մեկուսացումից, թե՛ բազմամարդ ժողովներից։' },
        reflectionPrompt: { es: '¿Trabajas mejor completamente solo o en parejas intelectuales?', hy: 'Ավելի լավ ես աշխատում լիովին մենա՞կ, թե՞ մտավոր զույգով։' },
      },
      {
        id: 'lb4_c',
        reaction: { es: 'Rechazo la propuesta porque ahora mismo priorizo mi equilibrio y ya tengo suficiente carga.', hy: 'Մերժում եմ առաջարկը, քանի որ հենց հիմա առաջնահերթություն եմ տալիս իմ հավասարակշռությանը և արդեն բավական ծանրաբեռնված եմ։' },
        consequence: { es: 'Evitas el desgaste por exceso de compromisos; decir no a un buen reto también puede ser una decisión sabia según el momento.', hy: 'Խուսափում ես չափազանց պարտավորություններից առաջացող հյուծումից. լավ մարտահրավերին «ոչ» ասելը նույնպես կարող է իմաստուն լինել։' },
        reflectionPrompt: { es: '¿Cómo decides a qué retos decir «sí» y a cuáles decir «no»?', hy: 'Ինչպե՞ս ես որոշում՝ որ մարտահրավերներին «այո» ասել, և որոնց՝ «ոչ»։' },
      },
    ],
  },
  {
    id: 'lb5',
    title: { es: 'Situación 5 · Un amigo se siente ofendido', hy: 'Իրավիճակ 5 · Ընկերը վիրավորվել է' },
    situation: {
      es: 'Un buen amigo se ha molestado porque has rechazado sus dos últimas invitaciones y cree que ya no quieres pasar tiempo con él.',
      hy: 'Լավ ընկերդ նեղվել է, քանի որ մերժել ես նրա վերջին երկու հրավերները, և կարծում է, որ այլևս չես ուզում իր հետ ժամանակ անցկացնել։',
    },
    choices: [
      {
        id: 'lb5_a',
        reaction: { es: 'Lo llamo para hablar con calma: «No es que no quiera verte; es que he necesitado recuperar energía.»', hy: 'Զանգում եմ նրան հանգիստ խոսելու. «Այնպես չէ, որ չեմ ուզում քեզ տեսնել, պարզապես էներգիաս վերականգնելու կարիք եմ ունեցել։»' },
        consequence: { es: 'Aclaras el malentendido con empatía y autenticidad, reforzando la confianza y demostrando que la amistad te importa.', hy: 'Կարեկցանքով և անկեղծությամբ հարթում ես թյուրիմացությունը՝ ամրապնդելով վստահությունը և ցույց տալով, որ ընկերությունը քեզ համար կարևոր է։' },
        reflectionPrompt: { es: '¿Cómo reaccionarías tú si un amigo rechazara dos planes seguidos contigo?', hy: 'Ինչպե՞ս կարձագանքեիր դու, եթե ընկերդ երկու անգամ անընդմեջ մերժեր քո առաջարկները։' },
      },
      {
        id: 'lb5_b',
        reaction: { es: 'Le escribo un mensaje sincero agradeciéndole su confianza y fijando una fecha concreta para vernos a solas.', hy: 'Անկեղծ հաղորդագրություն եմ գրում՝ շնորհակալություն հայտնելով վստահության համար և նշանակելով կոնկրետ օր՝ առանձին հանդիպելու համար։' },
        consequence: { es: 'Transformas la explicación en una acción concreta, algo que suele tranquilizar mucho más que las promesas vagas.', hy: 'Բացատրությունը վերածում ես կոնկրետ քայլի, ինչը սովորաբար շատ ավելի է հանգստացնում, քան անորոշ խոստումները։' },
        reflectionPrompt: { es: '¿Prefieres resolver los malentendidos hablando en persona o por mensaje?', hy: 'Նախընտրում ես թյուրիմացությունները լուծել անձամբ խոսելո՞վ, թե՞ հաղորդագրությամբ։' },
      },
      {
        id: 'lb5_c',
        reaction: { es: 'Dejo pasar unos días para que se le pase el enfado y luego actúo como si nada hubiera ocurrido.', hy: 'Թողնում եմ մի քանի օր անցնի, որ նեղվածությունն անցնի, ապա պահում եմ ինձ այնպես, կարծես ոչինչ չի եղել։' },
        consequence: { es: 'Evitas una conversación incómoda en el corto plazo, pero el malentendido puede quedar latente y enfriar la relación.', hy: 'Կարճաժամկետ հեռանկարում խուսափում ես անհարմար զրույցից, բայց թյուրիմացությունը կարող է մնալ և սառեցնել հարաբերությունները։' },
        reflectionPrompt: { es: '¿Crees que el silencio a veces ayuda a calmar un conflicto o casi siempre conviene hablarlo?', hy: 'Կարծո՞ւմ ես՝ լռությունը երբեմն օգնում է հանդարտեցնել կոնֆլիկտը, թե՞ գրեթե միշտ արժե խոսել։' },
      },
    ],
  },
];

// Juego 12: La batalla de los argumentos
export interface ArgumentBattleTopic {
  id: string;
  statement: BilingualText;
  criticalNote: BilingualText;
  proHints: BilingualText[];
  contraHints: BilingualText[];
  usefulStructures: BilingualText[];
}

export const ARGUMENT_BATTLE_TOPICS: ArgumentBattleTopic[] = [
  {
    id: 'ab1',
    statement: { es: 'La soledad es necesaria para ser feliz.', hy: 'Մենակությունն անհրաժեշտ է երջանիկ լինելու համար։' },
    criticalNote: {
      es: 'Perspectiva abierta: la investigación psicológica muestra que el bienestar depende del equilibrio entre autonomía y vínculos de calidad, no de una única fórmula.',
      hy: 'Բաց տեսանկյուն. հոգեբանական ուսումնասիրությունները ցույց են տալիս, որ բարեկեցությունը կախված է ինքնուրույնության և որակյալ կապերի հավասարակշռությունից, այլ ոչ թե մեկ բանաձևից։',
    },
    proHints: [
      { es: 'Ayuda a conocerse mejor y escuchar las propias necesidades.', hy: 'Օգնում է ավելի լավ ճանաչել ինքդ քեզ և լսել սեփական կարիքները։' },
      { es: 'Permite descansar de las expectativas sociales externas.', hy: 'Թույլ է տալիս հանգստանալ արտաքին սոցիալական սպասելիքներից։' },
    ],
    contraHints: [
      { es: 'Los seres humanos somos sociales y el apoyo mutuo protege la salud mental.', hy: 'Մարդիկ սոցիալական էակներ են, և փոխադարձ աջակցությունը պաշտպանում է հոգեկան առողջությունը։' },
      { es: 'Muchas personas encuentran su mayor alegría compartiendo experiencias.', hy: 'Շատ մարդիկ իրենց ամենամեծ ուրախությունը գտնում են փորձով կիսվելու մեջ։' },
    ],
    usefulStructures: [
      { es: 'Por un lado, conviene señalar que...', hy: 'Մի կողմից՝ արժե նշել, որ...' },
      { es: 'Sin embargo, no podemos olvidar que...', hy: 'Սակայն չենք կարող մոռանալ, որ...' },
    ],
  },
  {
    id: 'ab2',
    statement: { es: 'Las redes sociales dificultan la concentración.', hy: 'Սոցիալական ցանցերը դժվարացնում են կենտրոնացումը։' },
    criticalNote: {
      es: 'Debate el impacto del diseño de las notificaciones frente al uso consciente y profesional de estas herramientas.',
      hy: 'Քննարկեք ծանուցումների ազդեցությունը՝ համեմատած այս գործիքների գիտակցված և մասնագիտական օգտագործման հետ։',
    },
    proHints: [
      { es: 'Las alertas constantes fragmentan la atención y fomentan hábitos impulsivos.', hy: 'Անդադար ծանուցումները մասնատում են ուշադրությունը և խթանում իմպուլսիվ սովորություններ։' },
      { es: 'El contenido muy breve reduce la paciencia para lecturas largas.', hy: 'Շատ կարճ բովանդակությունը նվազեցնում է երկար ընթերցանության համբերությունը։' },
    ],
    contraHints: [
      { es: 'El problema no es la herramienta en sí, sino la falta de límites personales.', hy: 'Խնդիրը բուն գործիքը չէ, այլ անձնական սահմանների բացակայությունը։' },
      { es: 'Bien configuradas, las redes acercan recursos educativos e ideas brillantes.', hy: 'Ճիշտ կարգավորված լինելու դեպքում ցանցերը մոտեցնում են կրթական ռեսուրսներին և փայլուն գաղափարներին։' },
    ],
    usefulStructures: [
      { es: 'De hecho, los datos cotidianos muestran que...', hy: 'Իրականում, առօրյա փաստերը ցույց են տալիս, որ...' },
      { es: 'A pesar de eso, también es cierto que...', hy: 'Չնայած դրան՝ նաև ճիշտ է, որ...' },
    ],
  },
  {
    id: 'ab3',
    statement: { es: 'Es mejor tener pocos amigos.', hy: 'Ավելի լավ է ունենալ քիչ ընկերներ։' },
    criticalNote: {
      es: 'Explora la tensión entre profundidad emocional y diversidad de perspectivas.',
      hy: 'Ուսումնասիրեք հուզական խորության և տարբեր տեսակետների բազմազանության միջև եղած հավասարակշռությունը։',
    },
    proHints: [
      { es: 'El tiempo y la energía son limitados: con pocos amigos se cultiva mayor confianza.', hy: 'Ժամանակն ու էներգիան սահմանափակ են. քիչ ընկերների հետ ավելի մեծ վստահություն է ձևավորվում։' },
      { es: 'Se reducen los compromisos superficiales y aumenta la sinceridad.', hy: 'Նվազում են մակերեսային պարտավորությունները և աճում է անկեղծությունը։' },
    ],
    contraHints: [
      { es: 'Un círculo amplio aporta contactos diversos, nuevas ideas y redes de apoyo distintas.', hy: 'Լայն շրջանակը բերում է բազմազան կապեր, նոր գաղափարներ և աջակցության տարբեր ցանցեր։' },
      { es: 'Si dependes de muy pocas personas, cualquier cambio vital puede dejarte aislado.', hy: 'Եթե կախված ես շատ քիչ մարդկանցից, կյանքի ցանկացած փոփոխություն կարող է քեզ մեկուսացնել։' },
    ],
    usefulStructures: [
      { es: 'En mi opinión, lo decisivo no es..., sino...', hy: 'Իմ կարծիքով՝ վճռորոշը ոչ թե ... է, այլ...' },
      { es: 'Depende de la etapa de la vida en la que estemos.', hy: 'Կախված է կյանքի այն փուլից, որում գտնվում ենք։' },
    ],
  },
  {
    id: 'ab4',
    statement: { es: 'Las personas inteligentes prefieren estar solas.', hy: 'Խելացի մարդիկ նախընտրում են մենակ մնալ։' },
    criticalNote: {
      es: 'Importante: esta es una afirmación divulgativa del vídeo, no un consenso científico definitivo. ¡Excelente ocasión para argumentar con rigor!',
      hy: 'Կարևոր է. սա տեսանյութի հանրամատչելի պնդում է, այլ ոչ թե վերջնական գիտական համաձայնություն։ Հիանալի առիթ է խիստ փաստարկելու համար։',
    },
    proHints: [
      { es: 'El análisis profundo y la lectura exigente suelen requerir largos periodos de silencio.', hy: 'Խոր վերլուծությունն ու բարդ ընթերցանությունը հաճախ երկար լռություն են պահանջում։' },
      { es: 'Algunas mentes analíticas se estimulan más con problemas abstractos que con charlas triviales.', hy: 'Որոշ վերլուծական մտքեր ավելի շատ են խթանվում վերացական խնդիրներով, քան առօրյա զրույցներով։' },
    ],
    contraHints: [
      { es: 'La inteligencia incluye también habilidades sociales, liderazgo y colaboración creativa.', hy: 'Ինտելեկտը ներառում է նաև սոցիալական հմտություններ, առաջնորդություն և ստեղծագործ համագործակցություն։' },
      { es: 'La preferencia por la soledad suele explicarse mejor por la introversión que por el CI.', hy: 'Մենակության նախընտրությունն ավելի լավ է բացատրվում ինտրովերսիայով, քան ինտելեկտի գործակցով։' },
    ],
    usefulStructures: [
      { es: 'No creo que sea así de simple, porque...', hy: 'Չեմ կարծում, որ դա այդքան պարզ է, որովհետև...' },
      { es: 'No es que..., sino que...', hy: 'Այնպես չէ, որ..., այլ որ...' },
    ],
  },
  {
    id: 'ab5',
    statement: { es: 'El silencio favorece la creatividad.', hy: 'Լռությունը նպաստում է ստեղծագործականությանը։' },
    criticalNote: {
      es: 'Compara los momentos de incubación silenciosa con las sesiones de lluvia de ideas en grupo.',
      hy: 'Համեմատեք լուռ մտորման պահերը խմբային մտագրոհների հետ։',
    },
    proHints: [
      { es: 'Sin ruido externo, el cerebro conecta recuerdos e ideas originales con mayor libertad.', hy: 'Առանց արտաքին աղմուկի ուղեղն ավելի ազատ է կապում հիշողություններն ու ինքնատիպ գաղափարները։' },
      { es: 'Reduce la presión de agradar y permite explorar hipótesis arriesgadas.', hy: 'Նվազեցնում է դուր գալու ճնշումը և թույլ տալիս ուսումնասիրել համարձակ վարկածներ։' },
    ],
    contraHints: [
      { es: 'La creatividad también florece al debatir y combinar miradas de disciplinas diferentes.', hy: 'Ստեղծագործականությունը ծաղկում է նաև բանավիճելիս և տարբեր ոլորտների հայացքները համադրելիս։' },
      { es: 'Algunas personas piensan mejor con música o en ambientes dinámicos.', hy: 'Որոշ մարդիկ ավելի լավ են մտածում երաժշտությամբ կամ աշխույժ միջավայրում։' },
    ],
    usefulStructures: [
      { es: 'Estoy de acuerdo en parte, ya que...', hy: 'Մասամբ համաձայն եմ, քանի որ...' },
      { es: 'Por otro lado, la colaboración también aporta...', hy: 'Մյուս կողմից՝ համագործակցությունը նույնպես բերում է...' },
    ],
  },
];
