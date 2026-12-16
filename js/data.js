// Contenido de los proyectos. Para añadir uno nuevo, copia un bloque y cambia los textos.
// section: "projects" | "books" — images: archivos dentro de assets/img/
// coverPos / coverAr (opcionales): encuadre de la foto en la galería. coverPos = "izquierda% arriba%" (0% = pegada a la izquierda, 100% = a la derecha); coverAr = proporción ancho/alto del recuadro
const PROJECTS = [
{
  id:"aulkia", tags:["furniture", "mdf", "cnc", "sculpture", "rhino", "product design"], cover:"aulkia-1.jpg", coverPos:"50% 100%", section:"projects", title:"AULKIA.",
  images:["aulkia-1.jpg","aulkia-2.jpg","aulkia-3.jpg"], ar:[0.413,0.807,0.962], layout:[[0,[1,2]]],
  detail:["aulkia-4.jpg"], dar:[0.851], dlayout:[[0]],
  en:["AULKIA is a project that was born from the necessity of exploring sculpture through the material and the experience. It’s inspired by Eduardo Chillida’s work and philosophy, the way he managed to explore his art based on gravity, nature and organic forms.",
      "The resulting design was a chair as a sculptural exploration of space, combining a square, asymetric base and elegant arch forms, balancing stobility, dynamism, and sculptural gesture.",
      "This chair is more than furniture, it transforms everyday life into an artistic experience that celebrates geometric form and spatial narrative."],
  es:["AULKIA es un proyecto que nace de la necesidad de explorar la escultura a través del material y la experiencia. Está inspirado en la obra y la filosofía de Eduardo Chillida, y en su manera de explorar el arte a partir de la gravedad, la naturaleza y las formas orgánicas.",
      "El diseño resultante es una silla concebida como una exploración escultórica del espacio, que combina una base cuadrada y asimétrica con una elegante forma de arco, equilibrando estabilidad, dinamismo y gesto escultórico.",
      "Esta silla es más que un mueble: transforma la vida cotidiana en una experiencia artística que celebra la forma geométrica y la narrativa espacial."],
  specs:{material:["MDF wood 15mm","Madera MDF 15mm"],
    resources:["Rinoceros for initial visual comunication and details, AutoCAD for layouts, cutted in CNC mill. and sandpaper machinery for final touches.","Rhinoceros para la comunicación visual inicial y los detalles, AutoCAD para los planos, y mecanizado mediante fresadora CNC y maquinaria de lijado para los acabados finales."]}
},
{
  id:"metal-flower-vase", tags:["metal", "steel", "welding", "plasma cutting", "sculpture", "craft"], cover:"mfv-1.jpg", section:"projects", title:"METAL FLOWER VASE.",
  images:["mfv-1.jpg"], ar:[1.02], layout:[[0]],
  detail:["mfv-2.jpg","mfv-3.jpg"], dar:[1.569,1.678], dlayout:[[0],[1]],
  en:["MFV explores the expressive potential of steel through a hands-on approach to material and fabrication. The project investigates how cutting, bending and joining techniques can shape the identity of an object, turning technical processes into design opportunities.",
      "The final piece takes the form of a hybrid vase and candelabra. Curved steel sheets create the main structure, while welded tubes introduce rhythm and varying heights, giving the object a balance between functionality and sculptural presence.",
      "Through experimentation with plasma cutting, bending, welding and surface treatments, the project became an exercise in material exploration. The result highlights the raw character of steel while revealing the craftsmanship behind its transformation into a finished object."],
  es:["MFV explora el potencial expresivo del acero a través de la experimentación directa con el material y sus procesos de fabricación. El proyecto investiga cómo las técnicas de corte, curvado y unión pueden definir la identidad de un objeto, convirtiendo los procesos técnicos en oportunidades de diseño.",
      "La pieza final adopta la forma de un objeto híbrido entre florero y candelabro. Las chapas de acero curvadas conforman la estructura principal, mientras que los tubos soldados introducen ritmo y diferentes alturas, generando un equilibrio entre funcionalidad y presencia escultórica.",
      "Mediante la experimentación con corte por plasma, curvado, soldadura y tratamientos superficiales, el proyecto se convierte en un ejercicio de exploración material. El resultado pone en valor el carácter del acero y el trabajo artesanal necesario para transformarlo en un objeto acabado."],
  specs:{material:["Steel, in 3 mm and 1 mm thick sheets, round mild steel tubes with a 2.5 cm diameter and 15 cm height, and a transparent metal varnish as a protective finish against oxidation.","Acero dulce, en chapas de 3 mm y 1 mm de espesor, tubos redondos de acero dulce de 2,5 cm de diámetro y 15 cm de altura, y barniz transparente para metales como acabado protector frente a la oxidación."],
    resources:["AutoCAD for initial layouts, plasma cutting for steel sheets, bending machinery for shaping, TIG and MMA welding for assembly, and sandblasting and polishing machinery for final finishes.","AutoCAD para los planos iniciales, corte por plasma para las chapas de acero, maquinaria de curvado para dar forma, soldadura TIG y MMA para el ensamblaje, y maquinaria de arenado y pulido para los acabados finales."]}
},
{
  id:"cellulose", tags:["paper pulp", "jewelry", "sustainable", "recycled", "laser cutting", "craft"], cover:"cellulose-1.jpg", section:"projects", title:"CELLULOSE.",
  images:["cellulose-1.jpg","cellulose-2.jpg","cellulose-3.jpg"], ar:[0.692,0.927,2.222], layout:[[0,1],[2]],
  detail:["cellulose-4.jpg"], dar:[1.316], dlayout:[[0]],
  en:["Cellulose is a project based on paper pulp as a sustainable material for contemporary jewelry. Its malleability, lightness, and ability to absorb pigments open up new possibilities for creating unique and expressive pieces.",
      "The resulting collection explores the relationship between geometric forms and the organic beauty of nature, creating asymmetrical patterns inspired by a “geometric garden”.",
      "More than a collection of accessories, Cellulose Symphony is an exploration of sustainable design, investigating how natural binders and recycled materials can transform an everyday material into an expressive and experimental form of jewelry."],
  es:["Cellulose es un proyecto que se basa en la pulpa de papel como material sostenible para la joyería contemporánea. Su maleabilidad, ligereza y capacidad para absorber pigmentos abren nuevas posibilidades para crear piezas únicas y expresivas.",
      "La colección resultante explora la relación entre las formas geométricas y la belleza orgánica de la naturaleza, creando patrones asimétricos inspirados en un “jardín geométrico”.",
      "Más que una colección de accesorios, Sinfonía Celulosa es una exploración del diseño sostenible, investigando cómo los aglutinantes naturales y los materiales reciclados pueden transformar un material cotidiano en una forma expresiva y experimental de joyería."],
  specs:{material:["Recycled paper pulp with natural binders.","Pulpa de papel reciclado con aglutinantes naturales."],
    resources:["Pigments for coloration, and manual molding and drying techniques for the final pieces. Cutted in laser machinery and by hand.","Pigmentos para la coloración y técnicas manuales de moldeado y secado para las piezas finales. Cortado en cortadora láser y a mano."]}
},
{
  id:"acrylic-metal-shelf", tags:["furniture", "metal", "welding", "plasma cutting", "laser cutting", "3d printing", "prototyping"], cover:"shelf-2.jpg", section:"projects", title:"ACRYLIC METAL SHELF.",
  images:["shelf-1.jpg","shelf-2.jpg"], ar:[1.48,1.333], layout:[[0],[1]],
  detail:["shelf-3.jpg"], dar:[0.646], dlayout:[[0]],
  en:["This project explores the combination of metal and translucent materials through the development of a modular shelving structure. The design investigates how different materials, finishes and joining systems can work together to create a functional yet visually lightweight object.",
      "The final design combines a welded metal frame with transparent methacrylate shelves and threaded rods that cross the structure, creating both rigidity and a visual connection between the different elements. The proportions were refined through scale modelling and material testing.",
      "The project involved experimenting with plasma cutting, metal bending, MIG welding, laser cutting and 3D printing. The final assembly brings these different manufacturing processes together into a single shelving system with a balance between structure, transparency and material contrast."],
  es:["Este proyecto explora la combinación del metal y los materiales translúcidos mediante el desarrollo de una estructura de estantería. El diseño investiga cómo diferentes materiales, acabados y sistemas de unión pueden trabajar conjuntamente para crear un objeto funcional y visualmente ligero.",
      "El diseño final combina una estructura metálica soldada con baldas de metacrilato transparente y varillas roscadas que atraviesan la estructura, aportando tanto rigidez como una conexión visual entre los diferentes elementos. Las proporciones se fueron refinando mediante maquetas a escala y pruebas de materiales.",
      "El proyecto implicó experimentar con corte por plasma, doblado de metal, soldadura MIG, corte láser e impresión 3D. El montaje final reúne estos diferentes procesos de fabricación en un único sistema de estantería, equilibrando estructura, transparencia y contraste material."],
  specs:{material:["2 mm mild steel sheets, 3 mm transparent methacrylate sheets, 6 mm threaded rods, nuts and 3D-printed connectors.","Chapas de acero dulce de 2 mm, planchas de metacrilato transparente de 3 mm, varillas roscadas de 6 mm, tuercas y uniones impresas en 3D."],
    resources:["Plasma cutting for the metal structure, bending machinery for shaping the steel sheets, MIG welding for assembly, laser cutting for the methacrylate shelves, radial grinding for finishing, and 3D printing for the structural connectors.","Corte por plasma para la estructura metálica, maquinaria de doblado para conformar las chapas, soldadura MIG para el ensamblaje, corte láser para las baldas de metacrilato, radial para los acabados e impresión 3D para las uniones estructurales."]}
},
{
  id:"nara-table", tags:["furniture", "mdf", "cnc", "3d printing", "prototyping", "flat-pack", "product design"], cover:"nara-1.jpg", section:"projects", title:"NARA TABLE.",
  images:["nara-1.jpg","nara-2.jpg"], ar:[0.75,0.75], layout:[[0,1]],
  detail:["nara-3.png"], dar:[0.772], dlayout:[[0]], dbare:true,   // dbare: PNG sin fondo, sin recuadro de color detrás
  en:["Nara table explores the development of a compact side table within the design language of Woodendot, combining warm minimalism, simple geometry and an intuitive assembly system.",
      "The final design features a circular tabletop, a curved structural frame and an intermediate shelf that provides additional storage. Throughout the development, several iterations and scale models were used to refine the proportions, reduce material consumption and adapt the design to the brand’s flat-pack philosophy.",
      "A key part of the project was the development of concealed joints that allow the table to be assembled and disassembled easily while maintaining structural stability."],
  es:["Mesa Nara explora el desarrollo de una mesa auxiliar compacta dentro del lenguaje de diseño de Woodendot, combinando minimalismo cálido, geometrías sencillas y un sistema de montaje intuitivo.",
      "El diseño final cuenta con un tablero circular, una estructura curva y una balda intermedia que proporciona espacio de almacenamiento adicional. A lo largo del proceso se realizaron diferentes iteraciones y maquetas a escala para ajustar las proporciones, reducir el consumo de material y adaptar el diseño a la filosofía de mobiliario flat-pack de la marca.",
      "Una parte fundamental del proyecto fue el desarrollo de un sistema de ensamblajes ocultos que permite montar y desmontar la mesa fácilmente manteniendo su estabilidad estructural."],
  specs:{material:["16 mm MDF, white PLA for 3D-printed connectors, and threaded fasteners.","MDF de 16 mm, PLA blanco para las piezas de unión impresas en 3D y tornillería."],
    resources:["CNC machining for cutting and recessing the MDF, 3D printing for the structural connectors, and physical prototyping for testing the assembly system.","Mecanizado CNC para el corte y rebaje del MDF, impresión 3D para las piezas de unión estructural y prototipado físico para comprobar el sistema de ensamblaje."]}
},
{
  id:"nausee", tags:["3d art", "rhino", "grasshopper", "keyshot", "rendering", "parametric"], cover:"nausee-3.jpg", section:"projects", title:"NAUSÉE (3D art).",
  images:["nausee-1.jpg","nausee-2.jpg"], ar:[1.187,1.191], layout:[[0],[1]],
  detail:["nausee-3.jpg"], dar:[1.209], dlayout:[[0]],
  en:["Nausée explores the relationship between identity, perception and existence through an experimental digital design process. Inspired by Jean-Paul Sartre’s Nausea and the ideas of existentialism.",
      "The visual language translates this idea into organic, expanding and unstable forms that change depending on the observer’s point of view. Tension, suspension, translucency and reflection become formal tools to represent an identity that is constantly being constructed and reinterpreted rather than remaining fixed.",
      "Through sketching, physical experimentation and procedural modelling, the project developed a series of forms using Rhino and Grasshopper. Different parameters and variations were explored to create structures with multiple possible readings, which were finally presented through digital rendering and lighting."],
  es:["Náusea explora la relación entre identidad, percepción y existencia a través de un proceso de diseño digital experimental. Inspirado en La Náusea de Jean-Paul Sartre y en las ideas del existencialismo.",
      "El lenguaje visual traduce esta idea mediante formas orgánicas, expansivas e inestables que cambian dependiendo del punto de vista del observador. La tensión, la suspensión, la translucidez y la reflexión se convierten en recursos formales para representar una identidad que se encuentra en constante construcción y reinterpretación, en lugar de permanecer fija.",
      "A través del dibujo, la experimentación física y el modelado procedural, el proyecto desarrolla una serie de formas mediante Rhino y Grasshopper. Se exploraron diferentes parámetros y variaciones para generar estructuras con múltiples lecturas posibles, que finalmente fueron presentadas mediante renderizado e iluminación digital."],
  specs:{resources:["Rhino and Grasshopper for 3D modelling and procedural form generation, physical sketch models for formal exploration, and KeyShot for digital rendering, lighting and animation.","Rhino y Grasshopper para el modelado 3D y la generación procedural de formas, maquetas físicas para la exploración formal y KeyShot para el renderizado, la iluminación y la animación digital."]}
},
{
  id:"midi-recorder", tags:["concept", "product design", "rhino", "grasshopper", "keyshot", "rendering", "sustainable"], cover:"midi-1.jpeg", section:"projects", title:"MIDI RECORDER (concept).",
  images:["midi-1.jpeg"], ar:[0.75], layout:[[0]],
  detail:["midi-3.jpeg"], dar:[0.997], dlayout:[[0]],
  en:["This project is a pocket recorder designed to capture musical ideas and voice notes in an instant. Instead of relying on screens or complex software, it lets you shape and transform sound directly with your hands through physical controls, turning sound creation into a fast, dynamic, and fun experience.",
      "Inspired by the European Product Design Awards 2026 category Consumer Electronics, it aims to show that technology can be more intuitive and user-friendly. Its primary goal is to democratize music making by removing technical barriers so anyone, regardless of experience, can express their creativity anywhere.",
      "The result is a compact, durable object built for everyday use. It blends sleek metallic finishes with a sustainable, modular approach, designed from the ground up to be an accessible, long-lasting creative companion."],
  es:["Este proyecto es una grabadora de bolsillo diseñada para capturar ideas musicales y notas de voz al instante. En lugar de depender de pantallas o programas complicados, permite moldear y transformar el sonido directamente con las manos mediante controles físicos, haciendo que la creación sonora sea un proceso rápido, dinámico y divertido.",
      "Nace inspirado en la categoria de Electrónicos de Consumo de los European Product Design Awards 2026 para demostrar que la tecnología puede ser más intuitiva y cercana. Su meta principal es democratizar la música, eliminando las barreras técnicas para que cualquier persona, sin importar su experiencia, pueda dar forma a su creatividad en cualquier lugar.",
      "El resultado es un objeto compacto y resistente, pensado para acompañarte a diario. Combina acabados metálicos elegantes con un diseño modular y sostenible, creado desde sus primeras etapas para ser un compañero creativo accesible, duradero y fácil de usar."],
  specs:{resources:["Rhino and Grasshopper for 3D modelling and procedural form generation, physical sketch models for formal exploration, and KeyShot for digital rendering, lighting and animation.","Rhino y Grasshopper para el modelado 3D y la generación procedural de formas, maquetas físicas para la exploración formal y KeyShot para el renderizado, la iluminación y la animación digital."]}
},
{
  id:"japan-photobook", tags:["photography", "editorial design", "figma", "photobook", "japan"], cover:"japan-cover.png", coverPos:"6.5% 50%", coverAr:0.52, section:"books", title:"日本 PHOTOBOOK.",
  images:["japan-cover.png"], ar:[1.5], layout:[[0]],
  // carrusel de 3 fotos (sustituye a la antigua página de Resources)
  carousel:["japan-carousel-1.png","japan-carousel-2.png","japan-carousel-3.png"], car:[1.339,1.339,1.339],
  en:["This publication is a photography and editorial design project exploring Japan through an intimate, contemplative lens. Across 47 pages, the visual narrative blends color and black-and-white imagery, contrasting urban energy with quiet landscapes and everyday details.",
      "The layout design features clean grids and double-page spreads that allow each photograph to breathe while maintaining a seamless flow of color, light, and texture. Rather than a travel log, it stands as an author-driven editorial art book."],
  es:["Esta publicación es un proyecto de fotografía y diseño editorial que explora Japón a través de una mirada íntima y contemplativa. A lo largo de sus 47 páginas, la narrativa combina imágenes en color y blanco y negro que contrastan el pulso urbano de las ciudades con la serenidad de los paisajes y escenas cotidianas.",
      "El diseño de maquetación utiliza retículas limpias y composiciones a doble página que dan aire a cada imagen, cuidando la secuencia de luz, color y grano fotográfico. Más que un catálogo de viajes, es un diario visual pensado como pieza editorial de autor."],
}
];

// Cómo se escribe cada nombre en la portada (texto plano; puedes añadir símbolos o <em>cursiva</em> si quieres).
const LANDING = {
  "aulkia":"Aulkia",
  "metal-flower-vase":"Metal Flower Vase",
  "cellulose":"Cellulose",
  "acrylic-metal-shelf":"Acrylic Metal Shelf",
  "nara-table":"Nara Table",
  "nausee":"Nausée",
  "midi-recorder":"MIDI Recorder",
  "japan-photobook":"日本 Photobook"
};

// Posición de cada título en la portada: [izquierda %, arriba %] sobre toda la pantalla. Cámbialos para recolocar.
const LANDING_POS = {
  "aulkia":[3,4], "metal-flower-vase":[40,3], "cellulose":[80,6], "acrylic-metal-shelf":[4,38],
  "nara-table":[46,34], "nausee":[84,40], "midi-recorder":[6,88], "japan-photobook":[30,66]
};
