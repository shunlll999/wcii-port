'use client'
import { Document, Page, Text, Image, Font, StyleSheet, View, PDFViewer } from '@react-pdf/renderer'
import React from 'react';
import ReactDOM from 'react-dom';

Font.register({
  family: 'GoogleSans',
  src: 'resources/fonts/GoogleSans-Regular.ttf'
});

Font.register({
  family: 'GoogleSansB',
  src: 'resources/fonts/GoogleSans-SemiBold.ttf'
});

const styles = StyleSheet.create({
  body: {
    paddingTop: 25,
    paddingBottom: 70,
    paddingHorizontal: 35,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    fontFamily: 'GoogleSans'
  },
  author: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 40,
  },
  subtitle: {
    fontSize: 18,
    margin: 12,
    fontFamily: 'GoogleSans'
  },
  text: {
    margin: 12,
    fontSize: 14,
    textAlign: 'justify',
    fontFamily: 'Times-Roman'
  },
  image: {
    marginVertical: 15,
    marginHorizontal: 100,
  },
  header: {
    fontSize: 35,
    textTransform: 'uppercase',
    fontFamily: 'GoogleSansB'
  },
  pageNumber: {
    position: 'absolute',
    fontSize: 12,
    bottom: 30,
    left: 0,
    right: 0,
    textAlign: 'center',
    color: 'grey',
  },
});


const Quixote = () => (
  <Document>
    <Page style={styles.body}>
      <Text style={styles.header}>
        Wachara Nilsonti
      </Text>
      <View style={{
        width: '100%',
        height: 3,
        marginTop: 10,
        backgroundColor: "#000"
      }} />
      <Image
        style={{ position: 'absolute', top: 25, right: 35, width: 120, height: 150, objectFit: 'cover' }}
        src="resources/cvp/wachiii.jpg"
      />
      <View>
        <Text style={{ marginTop: 10, fontSize: 16, fontFamily: 'GoogleSans', backgroundColor: '#000', padding: 5, color: '#fff', width: 160, textAlign: 'center' }}>
          PERSONAL DETAILS
        </Text>
        <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSans' }}>
          Ramkhamhang soi 30/1 Huamark, Bangkapi, 10240 Bangkok
        </Text>
        <Text style={{ marginTop: 5, fontSize: 12, fontFamily: 'GoogleSans' }}>
          rafael5715@gmail.com, +66845531451
        </Text>
        <Text style={{ marginTop: 5, fontSize: 10, fontFamily: 'GoogleSans' }}>
          <Text style={{ fontFamily: 'GoogleSansB'  }}>github:</Text> https://github.com/shunlll999
        </Text>
        <Text style={{ marginTop: 5, fontSize: 10, fontFamily: 'GoogleSans' }}>
          <Text style={{ fontFamily: 'GoogleSansB'  }}>youtube:</Text> https://www.youtube.com/@shunlll999/videos
        </Text>
        <Text style={{ marginTop: 5, fontSize: 10, fontFamily: 'GoogleSans' }}>
          <Text style={{ fontFamily: 'GoogleSansB'  }}>linkedIn:</Text> linkedin.com/in/wach-nilsonti-b6529779
        </Text>
        <Text style={{ marginTop: 5, fontSize: 10, fontFamily: 'GoogleSans' }}>
          <Text style={{ fontFamily: 'GoogleSansB'  }}>website:</Text> https://wachiii.web.app/
        </Text>
      </View>
      <View style={{ marginTop: 5 }}>
        <Text style={{ marginTop: 10, fontSize: 16, fontFamily: 'GoogleSans', backgroundColor: '#000', padding: 5, color: '#fff', width: 80, textAlign: 'center' }}>
          PROFILE
        </Text>
        <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSans' }}>
          A wealth of experience and a drive for web development,I specialize as a Front-end engineer, game
          developer, and interactive application creator. I am particularly fascinated by emerging technologies like AI,
          tRPC, WebFlow, WebAssembly, and others.
          My objective is to elevate user experiences and empower individuals to develop their products. I thrive on
          collaborating with clients who present groundbreaking ideas, utilizing my expertise to bring these concepts
          to fruition, whether working with a team or independently.
          Furthermore, I am passionate about sharing solutions and effectively addressing client challenges.
        </Text>
      </View>
      <View style={{ marginTop: 10, marginBottom: 10 }}>
          <Text style={{ marginTop: 10, marginBottom: 5,fontSize: 16, fontFamily: 'GoogleSans', backgroundColor: '#000', padding: 5, color: '#fff', width: 120, textAlign: 'center' }}>
            CORE SKILLS
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ marginTop: 5, fontSize: 12, fontFamily: 'GoogleSansB' }}>
              Languages:
            </Text>
            <Text style={{ marginTop: 5, marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
              JavaScript (ES6+), TypeScript, C#, Dart, Swift, Kotlin
            </Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ fontSize: 12, fontFamily: 'GoogleSansB' }}>
              Frameworks:
            </Text>
            <Text style={{ marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
              React, Next.js, React Native, Node.js, Socket.IO, Flutter
            </Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ fontSize: 12, fontFamily: 'GoogleSansB' }}>
              Creative/Interactive:
            </Text>
            <Text style={{ marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
              Unity (C#), interactive campaigns, real-time experiences
            </Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ fontSize: 12, fontFamily: 'GoogleSansB' }}>
              Practices:
            </Text>
            <Text style={{ marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
              Front-end architecture, component-driven UI, performance optimization,
            </Text>
          </View>
          <Text style={{ marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
            API integration, stakeholder communication, documentation, mentoring
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ fontSize: 12, fontFamily: 'GoogleSansB' }}>
              Exploring:
            </Text>
            <Text style={{ marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
              AI-assisted development, tRPC, WebAssembly, Webflow
            </Text>
          </View>

      </View>
      <View style={{ marginTop: 5 }}>
        <Text style={{ marginTop: 10, fontSize: 16, fontFamily: 'GoogleSans', backgroundColor: '#000', padding: 5, color: '#fff', width: 120, textAlign: 'center' }}>
          EMPLOYMENT
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Software Engineer Specialist, Co Team Lead / IT Custodian
          </Text>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSans' }}>
            Nov 2024 - Present
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
          ttb Spark - Bangkok
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ marginTop: 5, marginBottom: 10, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Tech:
          </Text>
          <Text style={{ marginTop: 5, marginBottom: 10, marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
            TypeScript, JavaScript, React, React Native, Node.js
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans'}}>
          (1) Lead front-end delivery for web and mobile applications, ensuring quality, readability, and maintainability.
          (2) Coordinate with network and security teams to unblock environments, align controls, and keep delivery on schedule.
          (3) Act as IT custodian for the front-end team: prepare engineering resources, device specs, and access (ITA) readiness.
          (4) Translate solutions into clear process documents and present to broader stakeholders for bank-wide alignment.
        </Text>

        <Text style={{ marginTop: 20, fontSize: 16, fontFamily: 'GoogleSans', backgroundColor: '#000', padding: 5, color: '#fff', width: 210, textAlign: 'center' }}>
          EMPLOYMENT - Continued
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Senior Software Engineer / Project Lead
          </Text>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSans' }}>
            Jan 2018 - Oct 2024
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
          MOHARA - Bangkok
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ marginTop: 5, marginBottom: 10, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Tech:
          </Text>
          <Text style={{ marginTop: 5, marginBottom: 10, marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
            TypeScript, JavaScript, React, React Native, Vue.js, Node.js, Flutter, Dart, Swift, Kotlin
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans'}}>
          (1) Build and maintain web and mobile applications in JavaScript/TypeScript with a focus on user experience.
          (2) Drive front-end engineering best practices: component reuse, performance awareness, and clean code reviews.
          (3) Support production operations and continuous improvement to sustain performance and reliability.
          (4) Collaborate closely with clients and cross-functional teams to deliver value and maintain strong relationships.
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Javascript Developer (Interactive Web)
          </Text>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSans' }}>
            2015 - 2016
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
          Nadia Thailand (Japanese Interactive Production) - Bangkok
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ marginTop: 5, marginBottom: 10, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Tech:
          </Text>
          <Text style={{ marginTop: 5, marginBottom: 10, marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
            JavaScript, HTML5/CSS3, interactive animation
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans'}}>
          (1) Develop interactive websites and digital experiences for brand campaigns and events.
          (2) Collaborate with designers and producers to translate creative concepts into performant web interactions.
          (3) Work on brand awareness projects for global sportswear brands (e.g., New Balance, Nike, Umbro).
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Game Developer
          </Text>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSans' }}>
            2013 - 2015
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
          Milyn Innovation / Praneat - Bangkok
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ marginTop: 5, marginBottom: 10, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Tech:
          </Text>
          <Text style={{ marginTop: 5, marginBottom: 10, marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
            Unity, C#
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans'}}>
          (1) Develop games and interactive applications to support digital campaigns and brand experiences.
          (2) Implement gameplay systems and interactive features using Unity and C#.
          (3) Collaborate with creative and project teams to deliver experiences on time and to spec.
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Interactive Programmer
          </Text>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSans' }}>
            2012 - 2013
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
          Dentsu 360 - Bangkok
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ marginTop: 5, marginBottom: 10, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Tech:
          </Text>
          <Text style={{ marginTop: 5, marginBottom: 10, marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
            JavaScript, ActionScript3, interactive web animation
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans'}}>
          (1)Build interactive experiences and prototypes within a creative agency environment.
          (2) Partner with creative teams to integrate modern web interactions into campaign deliverables.
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Flash Programmer
          </Text>
          <Text style={{ marginTop: 15, fontSize: 12, fontFamily: 'GoogleSans' }}>
            2009 - 2012
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
          mInteraction - Bangkok
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ marginTop: 5, marginBottom: 10, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Tech:
          </Text>
          <Text style={{ marginTop: 5, marginBottom: 10, marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
            ActionScript2, ActionScript3 / Flash (legacy), interactive media
          </Text>
        </View>
        <Text style={{ fontSize: 12, fontFamily: 'GoogleSans', marginBottom: 60 }}>
          (1) Create interactive media and rich experiences for campaign microsites and digital ads.
          (2) Work within agency production workflows with attention to visual quality and timely delivery.
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
          <Text style={{ marginTop: 10, fontSize: 16, fontFamily: 'GoogleSans', backgroundColor: '#000', padding: 5, color: '#fff', width: 120, textAlign: 'center' }}>
          EDUCATION
        </Text>
        </View>
        <View style={{ flexDirection: 'row', marginTop: 10 }}>
          <Text style={{ marginTop: 5, marginBottom: 10, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            B.Sc. Information Technology -
          </Text>
          <Text style={{ marginTop: 5, marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
            Rattana Bundit University, Bangkok (2003 - 2007)
          </Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ fontSize: 12, fontFamily: 'GoogleSansB' }}>
            High School -
          </Text>
          <Text style={{ marginLeft: 10, fontSize: 12, fontFamily: 'GoogleSans', color: '#807b7b' }}>
            Klonghat Pittayakom School, Sa Kaeo (2003)
          </Text>
        </View>


        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
          <Text style={{ marginTop: 10, fontSize: 16, fontFamily: 'GoogleSans', backgroundColor: '#000', padding: 5, color: '#fff', width: 120, textAlign: 'center' }}>
          LANGUAGES
        </Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ marginTop: 15, marginBottom: 10, fontSize: 12, fontFamily: 'GoogleSansB' }}>
            Thai (Native) | English (Professional)
          </Text>
        </View>
      </View>


      {/* <Text style={styles.title}>Don Quijote de la Mancha</Text>
      <Text style={styles.author}>Miguel de Cervantes</Text>
      <Image
        style={styles.image}
        src="/images/quijote1.jpg"
      />
      <Text style={styles.subtitle}>
        Capítulo I: Que trata de la condición y ejercicio del famoso hidalgo D.
        Quijote de la Mancha
      </Text>
      <Text style={styles.text}>
        En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha
        mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga
        antigua, rocín flaco y galgo corredor. Una olla de algo más vaca que
        carnero, salpicón las más noches, duelos y quebrantos los sábados,
        lentejas los viernes, algún palomino de añadidura los domingos,
        consumían las tres partes de su hacienda. El resto della concluían sayo
        de velarte, calzas de velludo para las fiestas con sus pantuflos de lo
        mismo, los días de entre semana se honraba con su vellori de lo más
        fino. Tenía en su casa una ama que pasaba de los cuarenta, y una sobrina
        que no llegaba a los veinte, y un mozo de campo y plaza, que así
        ensillaba el rocín como tomaba la podadera. Frisaba la edad de nuestro
        hidalgo con los cincuenta años, era de complexión recia, seco de carnes,
        enjuto de rostro; gran madrugador y amigo de la caza. Quieren decir que
        tenía el sobrenombre de Quijada o Quesada (que en esto hay alguna
        diferencia en los autores que deste caso escriben), aunque por
        conjeturas verosímiles se deja entender que se llama Quijana; pero esto
        importa poco a nuestro cuento; basta que en la narración dél no se salga
        un punto de la verdad
      </Text>
      <Text style={styles.text}>
        Es, pues, de saber, que este sobredicho hidalgo, los ratos que estaba
        ocioso (que eran los más del año) se daba a leer libros de caballerías
        con tanta afición y gusto, que olvidó casi de todo punto el ejercicio de
        la caza, y aun la administración de su hacienda; y llegó a tanto su
        curiosidad y desatino en esto, que vendió muchas hanegas de tierra de
        sembradura, para comprar libros de caballerías en que leer; y así llevó
        a su casa todos cuantos pudo haber dellos; y de todos ningunos le
        parecían tan bien como los que compuso el famoso Feliciano de Silva:
        porque la claridad de su prosa, y aquellas intrincadas razones suyas, le
        parecían de perlas; y más cuando llegaba a leer aquellos requiebros y
        cartas de desafío, donde en muchas partes hallaba escrito: la razón de
        la sinrazón que a mi razón se hace, de tal manera mi razón enflaquece,
        que con razón me quejo de la vuestra fermosura, y también cuando leía:
        los altos cielos que de vuestra divinidad divinamente con las estrellas
        se fortifican, y os hacen merecedora del merecimiento que merece la
        vuestra grandeza.
      </Text>
      <Text style={styles.text}>
        Con estas y semejantes razones perdía el pobre caballero el juicio, y
        desvelábase por entenderlas, y desentrañarles el sentido, que no se lo
        sacara, ni las entendiera el mismo Aristóteles, si resucitara para sólo
        ello. No estaba muy bien con las heridas que don Belianis daba y
        recibía, porque se imaginaba que por grandes maestros que le hubiesen
        curado, no dejaría de tener el rostro y todo el cuerpo lleno de
        cicatrices y señales; pero con todo alababa en su autor aquel acabar su
        libro con la promesa de aquella inacabable aventura, y muchas veces le
        vino deseo de tomar la pluma, y darle fin al pie de la letra como allí
        se promete; y sin duda alguna lo hiciera, y aun saliera con ello, si
        otros mayores y continuos pensamientos no se lo estorbaran. Tuvo muchas
        veces competencia con el cura de su lugar (que era hombre docto graduado
        en Sigüenza), sobre cuál había sido mejor caballero, Palmerín de
        Inglaterra o Amadís de Gaula; mas maese Nicolás, barbero del mismo
        pueblo, decía que ninguno llegaba al caballero del Febo, y que si alguno
        se le podía comparar, era don Galaor, hermano de Amadís de Gaula, porque
        tenía muy acomodada condición para todo; que no era caballero
        melindroso, ni tan llorón como su hermano, y que en lo de la valentía no
        le iba en zaga.
      </Text>
      <Text style={styles.text}>
        En resolución, él se enfrascó tanto en su lectura, que se le pasaban las
        noches leyendo de claro en claro, y los días de turbio en turbio, y así,
        del poco dormir y del mucho leer, se le secó el cerebro, de manera que
        vino a perder el juicio. Llenósele la fantasía de todo aquello que leía
        en los libros, así de encantamientos, como de pendencias, batallas,
        desafíos, heridas, requiebros, amores, tormentas y disparates
        imposibles, y asentósele de tal modo en la imaginación que era verdad
        toda aquella máquina de aquellas soñadas invenciones que leía, que para
        él no había otra historia más cierta en el mundo.
      </Text>
      <Text style={styles.subtitle} break>
        Capítulo II: Que trata de la primera salida que de su tierra hizo el
        ingenioso Don Quijote
      </Text>
      <Image
        style={styles.image}
        src="/images/quijote2.png"
      />
      <Text style={styles.text}>
        Hechas, pues, estas prevenciones, no quiso aguardar más tiempo a poner
        en efeto su pensamiento, apretándole a ello la falta que él pensaba que
        hacía en el mundo su tardanza, según eran los agravios que pensaba
        deshacer, tuertos que enderezar, sinrazones que emendar y abusos que
        mejorar y deudas que satisfacer. Y así, sin dar parte a persona alguna
        de su intención y sin que nadie le viese, una mañana, antes del día, que
        era uno de los calurosos del mes de Julio, se armó de todas sus armas,
        subió sobre Rocinante, puesta su mal compuesta celada, embrazó su
        adarga, tomó su lanza y por la puerta falsa de un corral salió al campo
        con grandísimo contento y alborozo de ver con cuánta facilidad había
        dado principio a su buen deseo. Mas apenas se vio en el campo cuando le
        asaltó un pensamiento terrible, y tal, que por poco le hiciera dejar la
        comenzada empresa; y fue que le vino a la memoria que no era armado
        caballero, y que, conforme a ley de caballería, ni podía ni debía tomar
        armas con ningún caballero; y puesto que lo fuera, había de llevar armas
        blancas, como novel caballero, sin empresa en el escudo, hasta que por
        su esfuerzo la ganase. Estos pensamientos le hicieron titubear en su
        propósito; mas pudiendo más su locura que otra razón alguna, propuso de
        hacerse armar caballero del primero que topase, a imitación de otros
        muchos que así lo hicieron, según él había leído en los libros que tal
        le tenían. En lo de las armas blancas, pensaba limpiarlas de manera, en
        teniendo lugar, que lo fuesen más que un arminio; y con esto se quietó18
        y prosiguió su camino, sin llevar otro que aquel que su caballo quería,
        creyendo que en aquello consistía la fuerza de las aventuras
      </Text>
      <Text style={styles.text}>
        Yendo, pues, caminando nuestro flamante aventurero, iba hablando consigo
        mesmo, y diciendo: —¿Quién duda, sino que en los venideros tiempos,
        cuando salga a luz la verdadera historia de mis famosos hechos, que el
        sabio que los escribiere no ponga, cuando llegue a contar esta mi
        primera salida tan de mañana, desta manera?: Apenas había el rubicundo
        Apolo tendido por la faz de la ancha y espaciosa tierra las doradas
        hebras de sus hermosos cabellos, y apenas los pequeños y pintados
        pajarillos con sus arpadas lenguas habían saludado con dulce y meliflua
        armonía la venida de la rosada Aurora, que, dejando la blanda cama del
        celoso marido, por las puertas y balcones del manchego horizonte a los
        mortales se mostraba, cuando el famoso caballero don Quijote de la
        Mancha, dejando las ociosas plumas, subió sobre su famoso caballo
        Rocinante y comenzó a caminar por el antiguo y conocido Campo de
        Montiel.
      </Text>
      <Text style={styles.text}>
        Y era la verdad que por él caminaba; y añadió diciendo: —Dichosa edad y
        siglo dichoso aquel adonde saldrán a luz las famosas hazañas mías,
        dignas de entallarse en bronces, esculpirse en mármoles y pintarse en
        tablas, para memoria en lo futuro. ¡Oh tú, sabio encantador, quienquiera
        que seas, a quien ha de tocar el ser coronista desta peregrina historia!
        Ruégote que no te olvides de mi buen Rocinante, compañero eterno mío en
        todos mis caminos y carreras.
      </Text>
      <Text style={styles.text}>
        Luego volvía diciendo, como si verdaderamente fuera enamorado: —¡Oh
        princesa Dulcinea, señora deste cautivo corazón! Mucho agravio me
        habedes fecho en despedirme y reprocharme con el riguroso afincamiento
        de mandarme no parecer ante la vuestra fermosura. Plégaos, señora, de
        membraros deste vuestro sujeto corazón, que tantas cuitas por vuestro
        amor padece. Con estos iba ensartando otros disparates, todos al modo de
        los que sus libros le habían enseñado, imitando en cuanto podía su
        lenguaje. Con esto caminaba tan despacio, y el sol entraba tan apriesa y
        con tanto ardor, que fuera bastante a derretirle los sesos, si algunos
        tuviera
      </Text>
      <Text style={styles.text}>
        Casi todo aquel día caminó sin acontecerle cosa que de contar fuese, de
        lo cual se desesperaba, porque quisiera topar luego luego con quien
        hacer experiencia del valor de su fuerte brazo. Autores hay que dicen
        que la primera aventura que le avino fue la del Puerto Lápice, otros
        dicen que la de los molinos de viento; pero lo que yo he podido
        averiguar en este caso, y lo que he hallado escrito en los anales de la
        Mancha, es que él anduvo todo aquel día, y, al anochecer, su rocín y él
        se hallaron cansados y muertos de hambre, y que, mirando a todas partes
        por ver si descubriría algún castillo o alguna majada de pastores donde
        recogerse y adonde pudiese remediar su mucha hambre y necesidad, vio, no
        lejos del camino por donde iba, una venta,que fue como si viera una
        estrella que, no a los portales, sino a los alcázares de su redención le
        encaminaba. Diose priesa a caminar, y llegó a ella a tiempo que
        anochecía.
      </Text>
      <Text style={styles.pageNumber} render={({ pageNumber, totalPages }) => (
        `${pageNumber} / ${totalPages}`
      )} fixed /> */}
    </Page>
  </Document>
);

const CV = () => {
  return (<PDFViewer style={{
    width: '100vw',
    height: '100vh'
  }}><Quixote /></PDFViewer>);
}

export default CV;
