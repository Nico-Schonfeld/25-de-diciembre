export type PhotoMemory = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  tilt?: number;
  objectPosition?: string;
};

export type LetterBlock =
  | { type: "paragraph"; text: string }
  | { type: "photo"; photo: PhotoMemory }
  | { type: "pair"; photos: [PhotoMemory, PhotoMemory]; caption?: string }
  | { type: "video" };

export type LetterChapter = {
  id: string;
  number: string;
  title: string;
  blocks: LetterBlock[];
};

export const ACCESS_CODE = "05082026";
export const ACCESS_CODE_HALF = ACCESS_CODE.slice(0, 4);

export const LETTER_CHAPTERS: LetterChapter[] = [
  {
    id: "capitulo-1",
    number: "01",
    title: "Nuestro primer mes",
    blocks: [
      {
        type: "paragraph",
        text: "Mi amor, feliz primer mes de novios!",
      },
      {
        type: "paragraph",
        text: "No sabés lo feliz que me hace poder escribirte esto y saber que, desde hace un mes, tengo la suerte de llamarte mi novia. Qué lindo es pensar que aquel 25 de noviembre comenzó oficialmente esta etapa tan hermosa de nuestra historia. Parece increíble que ya haya pasado un mes desde ese día, pero al mismo tiempo siento que tengo tantas cosas lindas para agradecerte, tantos momentos que guardar y tantas ganas de seguir viviendo cosas con vos.",
      },
      {
        type: "photo",
        photo: {
          src: "/assets/memories/rio-beso.jpeg",
          alt: "Un beso junto al río",
          width: 1280,
          height: 720,
          caption: "nosotros, así",
          tilt: -1.4,
        },
      },
      {
        type: "paragraph",
        text: "Hoy no solamente es Navidad, sino que también es nuestro primer mes juntos, y no se me ocurre una manera más linda de cerrar este año que celebrando que te tengo en mi vida. Entre tantas cosas que pueden pasar, tantas vueltas que da la vida y tantos caminos que podríamos haber tomado, qué lindo que los nuestros se hayan cruzado y que hoy estemos construyendo algo tan nuestro.",
      },
    ],
  },
  {
    id: "capitulo-2",
    number: "02",
    title: "Todo lo que agradezco de vos",
    blocks: [
      {
        type: "paragraph",
        text: "Quiero que sepas lo feliz que me hacés y lo mucho que valoro tenerte en mi vida. Me encanta compartir mis días con vos, contarte mis cosas, escucharte hablar de las tuyas y saber que tengo a una personita tan especial con quien compartir todo.",
      },
      {
        type: "photo",
        photo: {
          src: "/assets/memories/noche-manos.jpeg",
          alt: "Caminando de la mano por la ciudad de noche",
          width: 1024,
          height: 1280,
          caption: "de tu mano",
          tilt: 1.2,
        },
      },
      {
        type: "paragraph",
        text: "Pero también quiero agradecerte por cómo sos conmigo. Por ser tan buena, tan dulce, tan detallista, tan compañera y por esa manera tan linda que tenés de demostrarme cuánto me amás. Gracias por cada mensajito, cada palabra, cada gesto y cada pequeña cosa que hacés para hacerme sentir querido. Gracias por dejarme entrar en tu vida, por abrirme tu corazón, por permitirme conocer a tu familia y por querer también formar parte de la mía. Para mí significa muchísimo que me hagas un lugar en tu mundo y que tengas ganas de que yo también sea parte de él.",
      },
      {
        type: "pair",
        caption: "tu risa, mi lugar favorito",
        photos: [
          {
            src: "/assets/memories/girasoles.jpeg",
            alt: "Sonriendo con un ramo de girasoles",
            width: 960,
            height: 1280,
            tilt: -2.2,
          },
          {
            src: "/assets/memories/patio-beso.jpeg",
            alt: "Un beso en el patio",
            width: 1280,
            height: 906,
            tilt: 1.8,
            objectPosition: "center 30%",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Y especialmente gracias por tu paciencia, mi vida. Sé que no siempre es fácil lo que estamos viviendo y que esta distancia muchas veces nos pone a prueba. Sé que hay momentos en los que quisieras tenerme ahí, abrazarme o simplemente compartir un rato conmigo, y aun así seguís apostando por nosotros, esperándome y dándome tanto amor. No quiero que nunca sientas que no valoro eso, porque lo valoro muchísimo más de lo que a veces puedo expresar.",
      },
    ],
  },
  {
    id: "capitulo-3",
    number: "03",
    title: "Las ganas de estar juntos",
    blocks: [
      {
        type: "paragraph",
        text: "Si te soy sincero, muchas veces me da bronca que nos toque vivir esta etapa de esta manera, con tantos kilómetros de por medio y tantas ganas de estar juntos. Me encantaría poder estar ahí cuando tenés un día difícil, acompañarte en tus cosas, abrazarte cuando lo necesites, compartir una cena, despertarme a tu lado o simplemente pasar una tarde sin hacer absolutamente nada, pero juntos.",
      },
      {
        type: "photo",
        photo: {
          src: "/assets/memories/vasos-ceci-nico.jpeg",
          alt: "Dos vasos con los nombres Ceci y Nico",
          width: 1280,
          height: 960,
          caption: "Ceci y Nico",
          tilt: -1,
        },
      },
      {
        type: "paragraph",
        text: "Son esas cosas simples las que más ganas tengo de vivir con vos. No necesito que todos los días sean especiales ni que siempre tengamos algún plan. Quiero compartir la rutina, las pequeñas cosas, los días buenos y también los no tan buenos. Quiero estar presente, cuidarte, acompañarte y que puedas contar conmigo para lo que sea.",
      },
      { type: "video" },
      {
        type: "pair",
        caption: "las tardes que sí pudimos compartir",
        photos: [
          {
            src: "/assets/memories/picnic.jpeg",
            alt: "Un picnic juntos sobre el pasto",
            width: 720,
            height: 1280,
            tilt: -1.6,
          },
          {
            src: "/assets/memories/guantes.jpeg",
            alt: "Jugando juntos con unos guantes enormes",
            width: 1024,
            height: 1280,
            tilt: 1.5,
            objectPosition: "center 40%",
          },
        ],
      },
      {
        type: "paragraph",
        text: "A veces pienso en todo lo que hacés para sostener esta relación a pesar de la distancia y me emociona muchísimo. Sé que estás siendo muy paciente conmigo, que también tenés tus ganas, tus tiempos y tus necesidades, y quiero que sepas que no me olvido de eso. Quiero poder devolverte todo ese amor no solamente con palabras, sino también estando ahí, compartiendo la vida con vos.",
      },
    ],
  },
  {
    id: "capitulo-4",
    number: "04",
    title: "Nuestra promesa para 2027",
    blocks: [
      {
        type: "paragraph",
        text: "Y justamente por eso quiero hacerte una promesa, amor. Quiero que el 2027 sea el año en el que podamos empezar a cambiar esta realidad. Tengo muchísimas ganas de irme a vivir allá, de estar cerca tuyo y de que podamos empezar a construir nuestra vida compartiendo el mismo lugar.",
      },
      {
        type: "photo",
        photo: {
          src: "/assets/memories/aeropuerto-beso.jpeg",
          alt: "Un beso en el aeropuerto",
          width: 1280,
          height: 720,
          caption: "hasta la próxima",
          tilt: 1.1,
        },
      },
      {
        type: "paragraph",
        text: "Sé que no es algo que se consigue de un día para el otro, que hay muchas cosas que organizar, preparar y resolver, pero quiero que tengas la tranquilidad de que voy a hacer todo lo que esté a mi alcance para conseguirlo. Voy a esforzarme, trabajar y hacer todo lo necesario para que ese proyecto deje de ser solamente algo que imaginamos y se convierta en nuestra realidad.",
      },
      {
        type: "photo",
        photo: {
          src: "/assets/memories/aeropuerto.jpeg",
          alt: "Juntos en el aeropuerto",
          width: 1024,
          height: 1280,
          caption: "cada encuentro cuenta",
          tilt: -1.3,
          objectPosition: "center 20%",
        },
      },
      {
        type: "paragraph",
        text: "Tengo muchísima fe en que este nuevo año se nos va a dar, mi vida. Quiero que llegue ese momento en el que ya no tengamos que contar los días para vernos, en el que podamos abrazarnos sin pensar cuándo va a ser la próxima vez, en el que pueda acompañarte a tus cosas y vos a las mías. Quiero que podamos disfrutar de lo cotidiano, de llegar a casa y encontrarnos, de compartir un desayuno, una cena o simplemente estar juntos.",
      },
      {
        type: "paragraph",
        text: "No quiero que tengas que esperarme para siempre. Quiero hacer todo lo posible para que esa espera tenga sentido y para que podamos cumplir eso que tanto deseamos. Te prometo que voy a poner todo de mí para estar con vos.",
      },
    ],
  },
  {
    id: "capitulo-5",
    number: "05",
    title: "Todo lo que quiero construir con vos",
    blocks: [
      {
        type: "paragraph",
        text: "También quiero que sepas que no espero que nuestra relación sea perfecta. Seguramente vamos a tener días buenos y otros no tanto, vamos a tener diferencias, momentos difíciles y muchas cosas que aprender el uno del otro. Pero quiero que siempre tengamos las ganas de hablar, escucharnos, entendernos y elegirnos. Quiero que podamos crecer juntos, acompañarnos en nuestros proyectos y ser ese lugar seguro al que siempre podamos volver.",
      },
      {
        type: "pair",
        caption: "lo cotidiano, con vos",
        photos: [
          {
            src: "/assets/memories/probador.jpeg",
            alt: "Una tarde juntos frente al espejo",
            width: 1024,
            height: 1280,
            tilt: -1.8,
          },
          {
            src: "/assets/memories/autito.jpeg",
            alt: "Jugando juntos en un autito",
            width: 960,
            height: 1280,
            tilt: 1.7,
          },
        ],
      },
      {
        type: "paragraph",
        text: "Me encanta conocerte cada día un poquito más, descubrir tus detalles, tus ocurrencias, tus formas y todas esas pequeñas cosas que te hacen ser vos. Quiero seguir enamorándome de esas cosas, seguir compartiendo momentos y construyendo recuerdos con vos.",
      },
      {
        type: "photo",
        photo: {
          src: "/assets/memories/mate-casa.jpeg",
          alt: "Tomando mate en casa",
          width: 1200,
          height: 1600,
          caption: "vos, siendo vos",
          tilt: 1.4,
        },
      },
      {
        type: "paragraph",
        text: "No sé exactamente qué nos tiene preparado la vida, pero sí sé que quiero descubrirlo de tu mano. Quiero muchos más meses, aniversarios, cumpleaños, Navidades, viajes, abrazos, besos, domingos juntos y miles de recuerdos que todavía ni imaginamos. Quiero que algún día miremos hacia atrás y recordemos este primer mes, la distancia, cuánto nos extrañábamos y todo lo que hicimos para poder estar juntos.",
      },
    ],
  },
  {
    id: "capitulo-6",
    number: "06",
    title: "Siempre te voy a elegir",
    blocks: [
      {
        type: "paragraph",
        text: "Y bueno, mi amor, podría seguir escribiéndote un montón de cosas porque siento que nunca me van a alcanzar las palabras para explicarte cuánto te amo y lo importante que sos para mí.",
      },
      {
        type: "paragraph",
        text: "Gracias por elegirme, por quererme tanto, por tenerme paciencia y por hacerme sentir una persona tan afortunada. Me encanta ser tu novio, me hace muy feliz saber que estamos construyendo algo juntos y me ilusiona muchísimo pensar en todo lo que todavía nos queda por vivir.",
      },
      {
        type: "photo",
        photo: {
          src: "/assets/memories/rio-sonrisa.jpeg",
          alt: "Sonriendo juntos junto al río",
          width: 1280,
          height: 720,
          caption: "felices, juntos",
          tilt: -1.2,
        },
      },
      {
        type: "paragraph",
        text: "Ojalá esta sea la primera de muchísimas Navidades juntos y que nuestro primer mes sea apenas el comienzo de una historia larguísima. Quiero que el próximo año nos encuentre mucho más cerquita, cumpliendo eso que tanto queremos y pudiendo disfrutar de todo lo que hoy nos toca extrañar.",
      },
      {
        type: "paragraph",
        text: "Te amo muchísimo, mi bonita. Te amo con todo mi corazón y, como diríamos nosotros, te amo con bronca jajaja. ❤️",
      },
      {
        type: "paragraph",
        text: "Estoy muy feliz de tenerte en mi vida, muy orgulloso de ser tu novio y muy ilusionado con nuestro futuro. Nunca dudes de mis ganas de estar con vos, de cuidarte, de hacerte feliz y de construir algo hermoso juntos.",
      },
      {
        type: "paragraph",
        text: "Feliz Navidad y feliz primer mes, mi vida. Gracias por este primer mes tan lindo, por todo el amor que me das y por dejarme compartir esta historia con vos.",
      },
      {
        type: "paragraph",
        text: "Te elijo hoy, te voy a seguir eligiendo mañana y quiero seguir eligiéndote todos los días que nos queden por delante.",
      },
      {
        type: "paragraph",
        text: "Te amo con muuuucha bronca, mi novia hermosa!",
      },
    ],
  },
];

export const CLOSING_PHOTOS: PhotoMemory[] = [
  {
    src: "/assets/memories/calle-sonrisa.jpeg",
    alt: "Sonriendo juntos en la calle",
    width: 1600,
    height: 900,
    tilt: -2,
  },
  {
    src: "/assets/memories/beso-mejilla.jpeg",
    alt: "Un beso en la mejilla",
    width: 1024,
    height: 1280,
    tilt: 1.6,
  },
  {
    src: "/assets/memories/jardin-besos.jpeg",
    alt: "Haciendo caras de beso en el jardín",
    width: 1280,
    height: 720,
    tilt: -1.2,
  },
  {
    src: "/assets/memories/patio-muecas.jpeg",
    alt: "Haciendo muecas juntos en el patio",
    width: 1280,
    height: 960,
    tilt: 2,
  },
];
