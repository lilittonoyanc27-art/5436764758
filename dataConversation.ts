import { BilingualText, ConversationQuestion, DebateExpression } from './types';

export const CONVERSATION_QUESTIONS: ConversationQuestion[] = [
  {
    id: 1,
    category: { es: 'Comprensión del vídeo', hy: 'Տեսանյութի ընկալում' },
    question: {
      es: '¿Por qué, según el vídeo, a las personas inteligentes les gusta estar solas?',
      hy: 'Ըստ տեսանյութի՝ ինչո՞ւ են խելացի մարդիկ սիրում մենակ մնալ։',
    },
    modelAnswer: {
      es: 'Porque disfrutan de la tranquilidad, de la concentración y de las actividades intelectuales.',
      hy: 'Որովհետև նրանք վայելում են հանգստությունը, կենտրոնացումը և մտավոր զբաղմունքները։',
    },
  },
  {
    id: 2,
    category: { es: 'Comprensión del vídeo', hy: 'Տեսանյութի ընկալում' },
    question: {
      es: '¿Qué diferencia hay entre una conversación superficial y una conversación profunda?',
      hy: 'Ի՞նչ տարբերություն կա մակերեսային զրույցի և խոր զրույցի միջև։',
    },
    modelAnswer: {
      es: 'Una conversación superficial trata temas poco importantes, mientras que una conversación profunda permite compartir ideas, emociones y reflexiones.',
      hy: 'Մակերեսային զրույցն անդրադառնում է քիչ կարևոր թեմաների, մինչդեռ խոր զրույցը թույլ է տալիս կիսվել գաղափարներով, զգացմունքներով և մտորումներով։',
    },
  },
  {
    id: 3,
    category: { es: 'Comprensión del vídeo', hy: 'Տեսանյութի ընկալում' },
    question: {
      es: '¿Por qué una sala llena de gente puede resultar incómoda para algunas personas?',
      hy: 'Ինչո՞ւ կարող է մարդաշատ սենյակը տհաճ կամ անհարմար թվալ որոշ մարդկանց համար։',
    },
    modelAnswer: {
      es: 'Porque hay demasiado ruido y demasiadas distracciones, lo que dificulta la concentración.',
      hy: 'Որովհետև այնտեղ չափազանց շատ աղմուկ և շեղող գործոններ կան, ինչը դժվարացնում է կենտրոնացումը։',
    },
  },
  {
    id: 4,
    category: { es: 'Comprensión del vídeo', hy: 'Տեսանյութի ընկալում' },
    question: {
      es: '¿Qué significa gestionar la energía?',
      hy: 'Ի՞նչ է նշանակում կառավարել էներգիան։',
    },
    modelAnswer: {
      es: 'Significa saber cuándo necesitamos descansar, trabajar o relacionarnos con otras personas.',
      hy: 'Դա նշանակում է իմանալ, թե երբ ունենք հանգստանալու, աշխատելու կամ այլ մարդկանց հետ շփվելու կարիք։',
    },
  },
  {
    id: 5,
    category: { es: 'Comprensión del vídeo', hy: 'Տեսանյութի ընկալում' },
    question: {
      es: '¿Qué consejos se dan al final del vídeo?',
      hy: 'Ի՞նչ խորհուրդներ են տրվում տեսանյութի վերջում։',
    },
    modelAnswer: {
      es: 'Proteger nuestro tiempo, programar descansos, aceptar retos y elegir cuidadosamente a las personas con las que nos relacionamos.',
      hy: 'Պաշտպանել մեր ժամանակը, պլանավորել ընդմիջումներ, ընդունել մարտահրավերներ և ուշադիր ընտրել այն մարդկանց, ում հետ շփվում ենք։',
    },
  },
  {
    id: 6,
    category: { es: 'Experiencia personal', hy: 'Անձնական փորձ' },
    question: {
      es: '¿Te gusta estar a solas o prefieres estar en compañía?',
      hy: 'Դու սիրո՞ւմ ես մենակ մնալ, թե՞ նախընտրում ես լինել ընկերակցությամբ։',
    },
    modelAnswer: {
      es: 'Depende de mi estado de ánimo. A veces necesito estar a solas para pensar y descansar, pero también disfruto de la compañía de mis amigos.',
      hy: 'Կախված է իմ տրամադրությունից։ Երբեմն մենակ մնալու կարիք ունեմ մտածելու և հանգստանալու համար, բայց նաև վայելում եմ ընկերներիս ընկերակցությունը։',
    },
  },
  {
    id: 7,
    category: { es: 'Pensamiento crítico', hy: 'Քննադատական մտածողություն' },
    question: {
      es: '¿Estás de acuerdo con lo que se dice en el vídeo?',
      hy: 'Համաձա՞յն ես տեսանյութում ասվածի հետ։',
    },
    modelAnswer: {
      es: 'Estoy de acuerdo en parte. Creo que la necesidad de estar solo depende más de la personalidad que de la inteligencia.',
      hy: 'Մասամբ համաձայն եմ։ Կարծում եմ՝ մենակ մնալու կարիքն ավելի շատ կախված է անհատականությունից, քան ինտելեկտից։',
    },
  },
  {
    id: 8,
    category: { es: 'Relaciones', hy: 'Հարաբերություններ' },
    question: {
      es: '¿Prefieres tener muchos amigos o pocos amigos de confianza?',
      hy: 'Նախընտրում ես ունենալ շա՞տ ընկերներ, թե՞ քիչ, բայց վստահելի ընկերներ։',
    },
    modelAnswer: {
      es: 'Prefiero tener pocos amigos de confianza porque para mí la calidad es más importante que la cantidad.',
      hy: 'Նախընտրում եմ ունենալ քիչ, բայց վստահելի ընկերներ, որովհետև ինձ համար որակն ավելի կարևոր է, քան քանակը։',
    },
  },
  {
    id: 9,
    category: { es: 'Concentración', hy: 'Կենտրոնացում' },
    question: {
      es: '¿Te resulta fácil concentrarte cuando hay ruido?',
      hy: 'Քեզ համար հե՞շտ է կենտրոնանալ, երբ աղմուկ կա։',
    },
    modelAnswer: {
      es: 'No, me cuesta bastante concentrarme. Necesito un ambiente tranquilo para trabajar eficazmente.',
      hy: 'Ոչ, ինձ համար բավականին դժվար է կենտրոնանալ։ Արդյունավետ աշխատելու համար հանգիստ միջավայրի կարիք ունեմ։',
    },
  },
  {
    id: 10,
    category: { es: 'Relaciones', hy: 'Հարաբերություններ' },
    question: {
      es: '¿Qué tipo de conversaciones te interesan más?',
      hy: 'Ի՞նչ տեսակի զրույցներն են քեզ ամենաշատը հետաքրքրում։',
    },
    modelAnswer: {
      es: 'Me interesan las conversaciones sobre la psicología, la vida, las relaciones humanas y los proyectos de futuro.',
      hy: 'Ինձ հետաքրքրում են զրույցները հոգեբանության, կյանքի, մարդկային հարաբերությունների և ապագա նախագծերի մասին։',
    },
  },
  {
    id: 11,
    category: { es: 'Límites personales', hy: 'Անձնական սահմաններ' },
    question: {
      es: '¿Te cuesta decir que no a los demás?',
      hy: 'Քեզ համար դժվա՞ր է ուրիշներին «ոչ» ասել։',
    },
    modelAnswer: {
      es: 'A veces sí, porque no quiero decepcionar a nadie. Sin embargo, estoy aprendiendo a establecer límites.',
      hy: 'Երբեմն՝ այո, որովհետև չեմ ուզում որևէ մեկին հիասթափեցնել։ Սակայն սովորում եմ սահմաններ դնել։',
    },
  },
  {
    id: 12,
    category: { es: 'Bienestar', hy: 'Բարեկեցություն' },
    question: {
      es: '¿Qué haces cuando necesitas recuperar tu energía?',
      hy: 'Ի՞նչ ես անում, երբ քո էներգիան վերականգնելու կարիք ունես։',
    },
    modelAnswer: {
      es: 'Prefiero escuchar música, pasear, leer un libro o simplemente pasar un rato a solas.',
      hy: 'Նախընտրում եմ երաժշտություն լսել, զբոսնել, գիրք կարդալ կամ պարզապես մի քիչ ժամանակ մենակ անցկացնել։',
    },
  },
  {
    id: 13,
    category: { es: 'Concentración', hy: 'Կենտրոնացում' },
    question: {
      es: '¿En qué momento del día trabajas mejor?',
      hy: 'Օրվա ո՞ր ժամին ես ավելի լավ աշխատում։',
    },
    modelAnswer: {
      es: 'Trabajo mejor por la noche porque hay menos ruido y puedo concentrarme sin interrupciones.',
      hy: 'Ավելի լավ եմ աշխատում գիշերը, որովհետև ավելի քիչ աղմուկ կա, և կարող եմ առանց ընդհատումների կենտրոնանալ։',
    },
  },
  {
    id: 14,
    category: { es: 'Desarrollo personal', hy: 'Անձնային զարգացում' },
    question: {
      es: '¿Te gustan los retos difíciles?',
      hy: 'Սիրո՞ւմ ես բարդ մարտահրավերներ։',
    },
    modelAnswer: {
      es: 'Sí, porque me permiten aprender cosas nuevas, superar mis límites y desarrollar mis capacidades.',
      hy: 'Այո, որովհետև դրանք թույլ են տալիս նոր բաներ սովորել, հաղթահարել իմ սահմանները և զարգացնել ունակություններս։',
    },
  },
  {
    id: 15,
    category: { es: 'Vida digital', hy: 'Թվային կյանք' },
    question: {
      es: '¿Te molesta recibir muchos mensajes durante el día?',
      hy: 'Քեզ խանգարո՞ւմ է օրվա ընթացքում շատ հաղորդագրություններ ստանալը։',
    },
    modelAnswer: {
      es: 'Sí, especialmente cuando estoy trabajando, porque las notificaciones interrumpen mi concentración.',
      hy: 'Այո, հատկապես երբ աշխատում եմ, որովհետև ծանուցումներն ընդհատում են իմ կենտրոնացումը։',
    },
  },
  {
    id: 16,
    category: { es: 'Psicología', hy: 'Հոգեբանություն' },
    question: {
      es: '¿Estar solo y sentirse solo son lo mismo?',
      hy: 'Մենակ լինելը և մենակ զգալը նո՞ւյն բանն են։',
    },
    modelAnswer: {
      es: 'No. Estar solo puede ser una elección, mientras que sentirse solo es una sensación emocional que incluso podemos experimentar estando rodeados de gente.',
      hy: 'Ոչ։ Մենակ լինելը կարող է ընտրություն լինել, մինչդեռ մենակ զգալը հուզական զգացողություն է, որը մենք կարող ենք ապրել նույնիսկ մարդկանցով շրջապատված լինելով։',
    },
  },
  {
    id: 17,
    category: { es: 'Psicología', hy: 'Հոգեբանություն' },
    question: {
      es: '¿Crees que una persona puede ser feliz sin tener muchos amigos?',
      hy: 'Կարծում ես՝ մարդը կարո՞ղ է երջանիկ լինել առանց շատ ընկերներ ունենալու։',
    },
    modelAnswer: {
      es: 'Por supuesto. La felicidad no depende del número de amigos, sino de la calidad de las relaciones y del bienestar personal.',
      hy: 'Իհարկե։ Երջանկությունը կախված չէ ընկերների քանակից, այլ հարաբերությունների որակից և անձնական բարեկեցությունից։',
    },
  },
  {
    id: 18,
    category: { es: 'Introspección', hy: 'Ինքնավերլուծություն' },
    question: {
      es: '¿Es necesario estar solo para conocerse mejor a uno mismo?',
      hy: 'Անհրաժե՞շտ է մենակ մնալ՝ ինքդ քեզ ավելի լավ ճանաչելու համար։',
    },
    modelAnswer: {
      es: 'Creo que pasar tiempo a solas nos ayuda a comprender nuestros pensamientos, sentimientos y verdaderas necesidades.',
      hy: 'Կարծում եմ՝ մենակ ժամանակ անցկացնելն օգնում է մեզ հասկանալ մեր մտքերը, զգացմունքները և իրական կարիքները։',
    },
  },
  {
    id: 19,
    category: { es: 'Vida digital', hy: 'Թվային կյանք' },
    question: {
      es: '¿Crees que las redes sociales nos quitan demasiado tiempo?',
      hy: 'Կարծում ես՝ սոցիալական ցանցերը մեզանից չափազանց շատ ժամանա՞կ են խլում։',
    },
    modelAnswer: {
      es: 'Sí, muchas veces perdemos horas mirando contenido que no nos aporta nada importante.',
      hy: 'Այո, շատ անգամ ժամեր ենք կորցնում դիտելով բովանդակություն, որը մեզ ոչ մի կարևոր բան չի տալիս։',
    },
  },
  {
    id: 20,
    category: { es: 'Pensamiento crítico', hy: 'Քննադատական մտածողություն' },
    question: {
      es: '¿Qué es más importante: ser inteligente o saber relacionarse con los demás?',
      hy: 'Ի՞նչն է ավելի կարևոր՝ խելացի լինելը, թե՞ այլ մարդկանց հետ շփվել կարողանալը։',
    },
    modelAnswer: {
      es: 'Creo que ambas capacidades son importantes. La inteligencia nos ayuda a resolver problemas y las habilidades sociales nos permiten construir buenas relaciones.',
      hy: 'Կարծում եմ՝ երկու կարողությունն էլ կարևոր են։ Ինտելեկտն օգնում է մեզ խնդիրներ լուծել, իսկ սոցիալական հմտությունները թույլ են տալիս լավ հարաբերություններ կառուցել։',
    },
  },
  {
    id: 21,
    category: { es: 'Experiencia personal', hy: 'Անձնական փորձ' },
    question: {
      es: '¿Alguna vez has preferido quedarte en casa en lugar de salir con tus amigos?',
      hy: 'Երբևէ նախընտրե՞լ ես մնալ տանը՝ ընկերներիդ հետ դուրս գալու փոխարեն։',
    },
    modelAnswer: {
      es: 'Sí, especialmente cuando he tenido una semana agotadora y he necesitado descansar.',
      hy: 'Այո, հատկապես երբ ունեցել եմ հոգնեցուցիչ շաբաթ և հանգստանալու կարիք եմ զգացել։',
    },
  },
  {
    id: 22,
    category: { es: 'Valores', hy: 'Արժեքներ' },
    question: {
      es: '¿Qué cualidades valoras más en una persona?',
      hy: 'Ո՞ր հատկանիշներն ես ամենաշատը գնահատում մարդու մեջ։',
    },
    modelAnswer: {
      es: 'Valoro la sinceridad, la empatía, la inteligencia, el respeto y la capacidad de escuchar a los demás.',
      hy: 'Գնահատում եմ անկեղծությունը, կարեկցանքը, ինտելեկտը, հարգանքը և ուրիշներին լսելու ունակությունը։',
    },
  },
  {
    id: 23,
    category: { es: 'Psicología', hy: 'Հոգեբանություն' },
    question: {
      es: '¿Por qué algunas personas tienen miedo de estar solas?',
      hy: 'Ինչո՞ւ են որոշ մարդիկ վախենում մենակ մնալուց։',
    },
    modelAnswer: {
      es: 'Quizás porque no están acostumbradas a estar consigo mismas o porque necesitan sentirse acompañadas.',
      hy: 'Գուցե այն պատճառով, որ սովոր չեն ինքն իրենց հետ մնալուն կամ կարիք ունեն զգալու, որ իրենց կողքին մարդ կա։',
    },
  },
  {
    id: 24,
    category: { es: 'Creatividad', hy: 'Ստեղծագործականություն' },
    question: {
      es: '¿Puede la soledad ayudarnos a ser más creativos?',
      hy: 'Կարո՞ղ է մենակությունը մեզ օգնել ավելի ստեղծագործ լինել։',
    },
    modelAnswer: {
      es: 'Sí, porque cuando tenemos menos distracciones podemos desarrollar nuevas ideas y utilizar mejor nuestra imaginación.',
      hy: 'Այո, որովհետև երբ ավելի քիչ շեղող գործոններ ունենք, կարող ենք նոր գաղափարներ զարգացնել և ավելի լավ օգտագործել մեր երևակայությունը։',
    },
  },
  {
    id: 25,
    category: { es: 'Reflexión vital', hy: 'Կյանքի մասին մտորում' },
    question: {
      es: '¿Cómo sería para ti un día perfecto?',
      hy: 'Ինչպիսի՞ն կլիներ քեզ համար կատարյալ օրը։',
    },
    modelAnswer: {
      es: 'Para mí, un día perfecto sería aquel en el que pudiera trabajar en algo que me apasiona, aprender algo nuevo, descansar y compartir tiempo con las personas que quiero.',
      hy: 'Ինձ համար կատարյալ օր կլիներ այն օրը, երբ կարողանայի աշխատել ինձ ոգևորող գործի վրա, սովորել մի նոր բան, հանգստանալ և ժամանակ անցկացնել իմ սիրելի մարդկանց հետ։',
    },
  },
];

export const TEACHER_FOLLOWUP_QUESTIONS: BilingualText[] = [
  { es: '¿Por qué piensas así?', hy: 'Ինչո՞ւ ես այդպես մտածում։' },
  { es: '¿Puedes poner un ejemplo?', hy: 'Կարո՞ղ ես օրինակ բերել։' },
  { es: '¿Siempre has pensado de esa manera?', hy: 'Մի՞շտ ես այդպես մտածել։' },
  { es: '¿Te ha pasado alguna vez?', hy: 'Քեզ հետ երբևէ պատահե՞լ է դա։' },
  { es: '¿Qué harías en esa situación?', hy: 'Ի՞նչ կանեիր այդ իրավիճակում։' },
  { es: '¿Y si ocurriera lo contrario?', hy: 'Իսկ եթե հակառակը տեղի ունենա՞ր։' },
  { es: '¿Podrías explicarlo con otras palabras?', hy: 'Կարո՞ղ ես դա այլ բառերով բացատրել։' },
];

export const DEBATE_EXPRESSIONS: DebateExpression[] = [
  {
    id: 'd1',
    es: 'Desde mi punto de vista...',
    hy: 'Իմ տեսանկյունից...',
    functionLabel: { es: 'Expresar opinión', hy: 'Կարծիք հայտնել' },
    example: {
      es: 'Desde mi punto de vista, la soledad elegida fortalece el equilibrio emocional.',
      hy: 'Իմ տեսանկյունից՝ ընտրված մենակությունն ամրապնդում է հուզական հավասարակշռությունը։',
    },
  },
  {
    id: 'd2',
    es: 'En mi opinión...',
    hy: 'Իմ կարծիքով...',
    functionLabel: { es: 'Expresar opinión', hy: 'Կարծիք հայտնել' },
    example: {
      es: 'En mi opinión, tanto los introvertidos como los extrovertidos pueden ser muy inteligentes.',
      hy: 'Իմ կարծիքով՝ թե՛ ինտրովերտները, թե՛ էքստրավերտները կարող են շատ խելացի լինել։',
    },
  },
  {
    id: 'd3',
    es: 'Estoy totalmente de acuerdo.',
    hy: 'Լիովին համաձայն եմ։',
    functionLabel: { es: 'Acuerdo total', hy: 'Լիակատար համաձայնություն' },
    example: {
      es: 'Estoy totalmente de acuerdo con la idea de proteger nuestras horas de trabajo profundo.',
      hy: 'Լիովին համաձայն եմ խոր աշխատանքի մեր ժամերը պաշտպանելու գաղափարի հետ։',
    },
  },
  {
    id: 'd4',
    es: 'Estoy de acuerdo en parte.',
    hy: 'Մասամբ համաձայն եմ։',
    functionLabel: { es: 'Acuerdo parcial', hy: 'Մասնակի համաձայնություն' },
    example: {
      es: 'Estoy de acuerdo en parte, aunque creo que el vídeo generaliza demasiado.',
      hy: 'Մասամբ համաձայն եմ, թեև կարծում եմ՝ տեսանյութը չափազանց ընդհանրացնում է։',
    },
  },
  {
    id: 'd5',
    es: 'No necesariamente.',
    hy: 'Ոչ պարտադիր։',
    functionLabel: { es: 'Matizar', hy: 'Նրբերանգ ավելացնել' },
    example: {
      es: 'No necesariamente: hay personas muy analíticas que disfrutan trabajando en equipo.',
      hy: 'Ոչ պարտադիր. կան շատ վերլուծական մարդիկ, ովքեր վայելում են թիմային աշխատանքը։',
    },
  },
  {
    id: 'd6',
    es: 'No estoy del todo de acuerdo.',
    hy: 'Ամբողջությամբ համաձայն չեմ։',
    functionLabel: { es: 'Desacuerdo cortés', hy: 'Քաղաքավարի անհամաձայնություն' },
    example: {
      es: 'No estoy del todo de acuerdo con que las charlas breves sean siempre inútiles.',
      hy: 'Ամբողջությամբ համաձայն չեմ, որ կարճ զրույցները միշտ անօգուտ են։',
    },
  },
  {
    id: 'd7',
    es: 'Depende de la persona.',
    hy: 'Կախված է մարդուց։',
    functionLabel: { es: 'Matizar', hy: 'Նրբերանգ ավելացնել' },
    example: {
      es: 'Depende de la persona y también de la etapa vital en la que se encuentre.',
      hy: 'Կախված է մարդուց և նաև նրա կյանքի այն փուլից, որում գտնվում է։',
    },
  },
  {
    id: 'd8',
    es: 'No creo que sea así.',
    hy: 'Չեմ կարծում, որ դա այդպես է։',
    functionLabel: { es: 'Desacuerdo con subjuntivo', hy: 'Անհամաձայնություն ստորադասականով' },
    example: {
      es: 'No creo que sea así en todos los casos; la personalidad influye muchísimo.',
      hy: 'Չեմ կարծում, որ դա բոլոր դեպքերում է այդպես. անհատականությունը շատ մեծ ազդեցություն ունի։',
    },
  },
  {
    id: 'd9',
    es: 'La verdad es que...',
    hy: 'Ճիշտն ասած...',
    functionLabel: { es: 'Sinceridad', hy: 'Անկեղծություն' },
    example: {
      es: 'La verdad es que a mí también me cuesta concentrarme en lugares abarrotados.',
      hy: 'Ճիշտն ասած՝ ինձ համար էլ դժվար է կենտրոնանալ մարդաշատ վայրերում։',
    },
  },
  {
    id: 'd10',
    es: 'De hecho...',
    hy: 'Իրականում / փաստորեն...',
    functionLabel: { es: 'Reforzar un argumento', hy: 'Փաստարկը ուժեղացնել' },
    example: {
      es: 'De hecho, muchos escritores y científicos valoraban el silencio diario.',
      hy: 'Իրականում, շատ գրողներ և գիտնականներ բարձր էին գնահատում ամենօրյա լռությունը։',
    },
  },
  {
    id: 'd11',
    es: 'Por un lado...',
    hy: 'Մի կողմից...',
    functionLabel: { es: 'Estructurar argumentos', hy: 'Փաստարկները կառուցել' },
    example: {
      es: 'Por un lado, estar a solas favorece la reflexión tranquila y creativa.',
      hy: 'Մի կողմից՝ մենակ մնալը նպաստում է հանգիստ և ստեղծագործ մտորմանը։',
    },
  },
  {
    id: 'd12',
    es: 'Por otro lado...',
    hy: 'Մյուս կողմից...',
    functionLabel: { es: 'Contrastar argumentos', hy: 'Փաստարկները հակադրել' },
    example: {
      es: 'Por otro lado, aislarse en exceso puede debilitar nuestros vínculos cercanos.',
      hy: 'Մյուս կողմից՝ չափից շատ մեկուսանալը կարող է թուլացնել մեր մտերիմ կապերը։',
    },
  },
  {
    id: 'd13',
    es: 'Sin embargo...',
    hy: 'Սակայն...',
    functionLabel: { es: 'Contraste', hy: 'Հակադրություն' },
    example: {
      es: 'Valoro mucho mi espacio personal; sin embargo, disfruto de buenas conversaciones.',
      hy: 'Շատ եմ գնահատում իմ անձնական տարածքը, սակայն վայելում եմ լավ զրույցները։',
    },
  },
  {
    id: 'd14',
    es: 'A pesar de eso...',
    hy: 'Չնայած դրան...',
    functionLabel: { es: 'Concesión', hy: 'Զիջում' },
    example: {
      es: 'Las redes distraen mucho; a pesar de eso, pueden acercarnos a personas brillantes.',
      hy: 'Սոցիալական ցանցերը շատ են շեղում, չնայած դրան՝ կարող են մեզ մոտեցնել փայլուն մարդկանց։',
    },
  },
  {
    id: 'd15',
    es: 'Me identifico con lo que dice el vídeo.',
    hy: 'Ես ինձ տեսնում եմ տեսանյութում ասվածի մեջ։',
    functionLabel: { es: 'Conexión personal', hy: 'Անձնական կապ' },
    example: {
      es: 'Me identifico con lo que dice el vídeo sobre gestionar mejor nuestra energía.',
      hy: 'Ես ինձ տեսնում եմ տեսանյութում ասվածի մեջ՝ մեր էներգիան ավելի լավ կառավարելու վերաբերյալ։',
    },
  },
  {
    id: 'd16',
    es: 'Nunca me lo había planteado.',
    hy: 'Երբեք այդ մասին չէի մտածել։',
    functionLabel: { es: 'Sorpresa reflexiva', hy: 'Մտածված զարմանք' },
    example: {
      es: 'Nunca me lo había planteado como gestión energética, y tiene mucho sentido.',
      hy: 'Երբեք դա չէի դիտարկել որպես էներգիայի կառավարում, և դա շատ տրամաբանական է։',
    },
  },
  {
    id: 'd17',
    es: 'Es un tema que da mucho que pensar.',
    hy: 'Սա թեմա է, որը շատ մտածելու տեղիք է տալիս։',
    functionLabel: { es: 'Valoración', hy: 'Գնահատական' },
    example: {
      es: 'La diferencia entre estar solo y sentirse solo es un tema que da mucho que pensar.',
      hy: 'Մենակ լինելու և մենակ զգալու տարբերությունը թեմա է, որը շատ մտածելու տեղիք է տալիս։',
    },
  },
  {
    id: 'd18',
    es: '¿Y tú qué opinas al respecto?',
    hy: 'Իսկ դու ի՞նչ կարծիքի ես այս մասին։',
    functionLabel: { es: 'Invitar al diálogo', hy: 'Երկխոսության հրավիրել' },
    example: {
      es: 'Yo prefiero reuniones pequeñas; ¿y tú qué opinas al respecto?',
      hy: 'Ես նախընտրում եմ փոքր հավաքույթներ. իսկ դու ի՞նչ կարծիքի ես այս մասին։',
    },
  },
];

export const DEBATE_THESES: {
  id: string;
  thesis: BilingualText;
  nuanceNote: BilingualText;
}[] = [
  {
    id: 'th1',
    thesis: {
      es: 'La necesidad de estar solo refleja un tipo de personalidad, no necesariamente un mayor nivel de inteligencia.',
      hy: 'Մենակ մնալու կարիքն արտացոլում է անհատականության տեսակ, և ոչ պարտադիր ինտելեկտի ավելի բարձր մակարդակ։',
    },
    nuanceNote: {
      es: 'Nota crítica: las afirmaciones populares en redes sobre inteligencia y soledad son interpretaciones debatibles, no verdades científicas absolutas.',
      hy: 'Քննադատական նշում. ինտելեկտի և մենակության մասին տարածված պնդումները քննարկելի մեկնաբանություններ են, այլ ոչ թե բացարձակ գիտական փաստեր։',
    },
  },
  {
    id: 'th2',
    thesis: {
      es: 'En la era de las notificaciones constantes, proteger el silencio es más valioso que estar siempre disponible.',
      hy: 'Անդադար ծանուցումների դարում լռությունը պաշտպանելն ավելի արժեքավոր է, քան միշտ հասանելի լինելը։',
    },
    nuanceNote: {
      es: 'Analizad tanto el impacto en la concentración como las expectativas laborales y familiares.',
      hy: 'Վերլուծեք թե՛ կենտրոնացման վրա ազդեցությունը, թե՛ աշխատանքային և ընտանեկան սպասելիքները։',
    },
  },
  {
    id: 'th3',
    thesis: {
      es: 'Decir «no» con frecuencia a las quedadas mejora la calidad de las amistades verdaderas.',
      hy: 'Հանդիպումներին հաճախ «ոչ» ասելը բարելավում է իրական ընկերությունների որակը։',
    },
    nuanceNote: {
      es: 'Considerad cómo equilibrar los límites personales con la empatía hacia los amigos.',
      hy: 'Դիտարկեք, թե ինչպես հավասարակշռել անձնական սահմաններն ու ընկերների նկատմամբ կարեկցանքը։',
    },
  },
  {
    id: 'th4',
    thesis: {
      es: 'Las charlas superficiales cumplen una función social útil y no deberían despreciarse.',
      hy: 'Մակերեսային զրույցները օգտակար սոցիալական գործառույթ ունեն և չպետք է արհամարհվեն։',
    },
    nuanceNote: {
      es: 'Pensad en cómo comienzan muchas amistades profundas: a menudo a través de una breve conversación cotidiana.',
      hy: 'Մտածեք, թե ինչպես են սկսվում շատ խոր ընկերություններ. հաճախ՝ առօրյա կարճ զրույցից։',
    },
  },
];
