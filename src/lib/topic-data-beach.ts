import type { TopicEntry } from './topic-types';

export const beachTopics: Record<string, TopicEntry> = {
  'getting-here': {
    category: 'beach',
    related: ['parking', 'airport-to-malagueta', 'train-station-to-malagueta', 'promenade-walk'],
    en: {
      "title": "Getting to Malagueta Beach from Málaga old town or Muelle Uno",
      "description": "Choose the park route for a direct walk or the harbour route for a stroll past the lighthouse. Find the promenade, bus stops and an easy meeting point.",
      "intro": "La Malagueta is also the name of the neighbourhood. For the sand, search for Playa de la Malagueta. Plaza de Toros takes you to the bullring, several streets inland.",
      "sections": [
        {
          "id": "on-foot",
          "title": "From the old town via the park",
          "content": "From Paseo del Parque, head for the Three Graces fountain at Plaza del General Torrijos. Cross at the lights and follow Avenida de Cánovas del Castillo towards the sea."
        },
        {
          "id": "walking",
          "title": "Along the harbour via La Farola",
          "content": "From Muelle Uno, follow the quay towards La Farola. At the lighthouse end turn onto Paseo Marítimo Ciudad de Melilla, with the open sea on your right."
        },
        {
          "id": "by-bus",
          "title": "Bus or taxi",
          "content": "Check the destination and return stop in the EMT Málaga journey planner. Compare the final walk to your chosen beach entrance before boarding."
        },
        {
          "id": "by-car",
          "title": "What should I tell the taxi driver?",
          "content": "For a taxi, give the promenade name and a nearby landmark. If you need the accessible point, ask for Residencia Militar Reyes Católicos on the seafront."
        }
      ],
      "faq": [
        {
          "question": "Is the bullring on the beach?",
          "answer": "No. From the bullring, head towards Avenida de Cánovas del Castillo and follow it to the seafront before looking for the wooden walkways."
        },
        {
          "question": "Which walk should I choose with limited time?",
          "answer": "From the eastern end of the park, go straight towards the sea via Cánovas del Castillo. The lighthouse adds a detour if you are already by the fountain."
        },
        {
          "question": "I can see yachts and shops. Am I there yet?",
          "answer": "You are on the harbour side at Muelle Uno. Keep the water on your right as you walk towards the lighthouse, then look for the open coast beyond the harbour."
        },
        {
          "question": "How do I pick the right bus stop?",
          "answer": "Check the destination and return stop in the EMT Málaga journey planner. Compare the final walk to your chosen beach entrance before boarding."
        },
        {
          "question": "What should I tell the taxi driver?",
          "answer": "For a taxi, give the promenade name and a nearby landmark. If you need the accessible point, ask for Residencia Militar Reyes Católicos on the seafront."
        },
        {
          "question": "Where should a group meet after arriving separately?",
          "answer": "Share a pin on the paved side of a walkway before going down to the water. That way anyone arriving with luggage or a pushchair can wait on firm ground."
        }
      ],
      "updated": "December 2026"
    },
    es: {
      "title": "Cómo llegar a la playa de la Malagueta desde el centro o Muelle Uno",
      "description": "Elige entre el paseo del Parque y el recorrido por el puerto. Localiza la salida a la playa, las paradas de autobús y un punto de encuentro.",
      "intro": "La Malagueta da nombre al barrio y a la playa. Para ir a la arena, busca Playa de la Malagueta. La plaza de toros queda unas calles hacia el interior.",
      "sections": [
        {
          "id": "on-foot",
          "title": "Desde el centro por el parque",
          "content": "Desde el paseo del Parque, busca la fuente de las Tres Gracias en la plaza del General Torrijos. Cruza por los semáforos y sigue la avenida de Cánovas del Castillo hacia el mar."
        },
        {
          "id": "walking",
          "title": "Por el puerto y la Farola",
          "content": "Desde Muelle Uno, sigue el muelle hacia la Farola. Al llegar al extremo del faro, gira hacia el paseo marítimo Ciudad de Melilla y deja el mar abierto a tu derecha."
        },
        {
          "id": "by-bus",
          "title": "En autobús o taxi",
          "content": "Consulta en el planificador de EMT Málaga la parada de destino y la de vuelta. Antes de subir, comprueba cuánto queda a pie hasta tu acceso a la playa."
        },
        {
          "id": "by-car",
          "title": "¿Qué referencia doy al taxista?",
          "content": "En taxi, indica el nombre del paseo y una referencia cercana. Para el punto accesible, pide la Residencia Militar Reyes Católicos, junto a la playa."
        }
      ],
      "faq": [
        {
          "question": "¿Está la plaza de toros a pie de playa?",
          "answer": "No. Desde la plaza de toros, ve hacia la avenida de Cánovas del Castillo y síguela hasta el paseo marítimo. Allí encontrarás las pasarelas."
        },
        {
          "question": "¿Qué recorrido elijo si tengo poco tiempo?",
          "answer": "Desde el extremo oriental del parque baja por Cánovas del Castillo. Si ya estás junto a la fuente, pasar por la Farola supone dar un rodeo."
        },
        {
          "question": "Veo tiendas y barcos de recreo. ¿Ya he llegado?",
          "answer": "Sigues en el lado del puerto, en Muelle Uno. Camina con el agua a la derecha hacia la Farola y busca la costa abierta al otro lado."
        },
        {
          "question": "¿Qué parada de autobús me conviene?",
          "answer": "Consulta en el planificador de EMT Málaga la parada de destino y la de vuelta. Antes de subir, comprueba cuánto queda a pie hasta tu acceso a la playa."
        },
        {
          "question": "¿Qué referencia doy al taxista?",
          "answer": "En taxi, indica el nombre del paseo y una referencia cercana. Para el punto accesible, pide la Residencia Militar Reyes Católicos, junto a la playa."
        },
        {
          "question": "¿Dónde quedamos si llegamos por separado?",
          "answer": "Envía la ubicación del inicio de una pasarela en el paseo antes de bajar al agua. Quien llegue con maletas o carrito podrá esperar en suelo firme."
        }
      ],
      "updated": "Diciembre de 2026"
    },
  },

  'airport-to-malagueta': {
    category: 'beach',
    related: ['getting-here', 'train-station-to-malagueta', 'cruise-port-to-malagueta', 'parking'],
    en: {
      title: 'Málaga Airport to Malagueta Beach',
      description:
        'How to travel from Málaga-Costa del Sol Airport (AGP) to Playa de la Malagueta by train, bus, taxi and ride-hailing, with times and costs.',
      intro:
        'Málaga Airport (AGP) is about 11 km southwest of the city. Reaching Malagueta Beach is straightforward thanks to the Cercanías C1 train, which links the airport with the centre in around 15 minutes.',
      sections: [
        {
          id: 'by-train',
          title: 'By train (Cercanías C1)',
          content:
            'The C1 commuter train runs from the airport to Málaga Centro-Alameda and María Zambrano. From Centro-Alameda it is a flat 15–20 minute walk or a short bus ride to the beach. Trains run roughly every 20–30 minutes and are the cheapest reliable option.',
        },
        {
          id: 'by-taxi',
          title: 'By taxi or ride-hailing',
          content:
            'Taxis have a fixed-ish fare to the centre (around €20–30 depending on time and luggage). The drive takes 20–30 minutes in normal traffic. Ride-hailing pickups are signed outside the terminals.',
        },
        {
          id: 'by-bus',
          title: 'By express bus',
          content:
            'The Exprés Aeropuerto (line A) connects the airport with the city centre (Paseo del Parque), from where the beach is a 15-minute walk. It is handy if you have heavy luggage and want a direct seat.',
        },
      ],
      faq: [
        {
          question: 'Is there a train from Málaga airport to Malagueta Beach?',
          answer:
            'Yes. The C1 Cercanías train goes from the airport to Málaga Centro-Alameda; from there it is a 15–20 minute walk or a short bus to the beach.',
        },
        {
          question: 'How much is a taxi from the airport to the beach?',
          answer:
            'Around €20–30 to the centre depending on time of day and luggage, with a 20–30 minute drive in normal traffic.',
        },
        {
          question: 'How long does the airport transfer take?',
          answer:
            'By train about 15 minutes to the centre plus the walk; by taxi or bus roughly 20–30 minutes depending on traffic.',
        },
      ],
      updated: 'October 2026',
    },
    es: {
      title: 'Del Aeropuerto de Málaga a la Playa de la Malagueta',
      description:
        'Cómo ir del Aeropuerto de Málaga-Costa del Sol (AGP) a la Playa de la Malagueta en tren, autobús, taxi y VTC, con tiempos y precios.',
      intro:
        'El Aeropuerto de Málaga (AGP) está unos 11 km al suroeste de la ciudad. Llegar a la Playa de la Malagueta es sencillo gracias al tren Cercanías C1, que une el aeropuerto con el centro en unos 15 minutos.',
      sections: [
        {
          id: 'by-train',
          title: 'En tren (Cercanías C1)',
          content:
            'El tren de cercanías C1 va del aeropuerto a Málaga Centro-Alameda y María Zambrano. Desde Centro-Alameda hay un paseo llano de 15–20 minutos o un corto trayecto en autobús hasta la playa. Los trenes pasan cada 20–30 minutos y son la opción fiable más económica.',
        },
        {
          id: 'by-taxi',
          title: 'En taxi o VTC',
          content:
            'Los taxis tienen una tarifa aproximada al centro (unos 20–30 € según hora y equipaje). El trayecto dura 20–30 minutos con tráfico normal. La recogida de VTC está señalizada fuera de las terminales.',
        },
        {
          id: 'by-bus',
          title: 'En autobús exprés',
          content:
            'El Exprés Aeropuerto (línea A) une el aeropuerto con el centro (Paseo del Parque), desde donde la playa está a 15 minutos a pie. Es cómodo si llevas mucho equipaje y quieres un asiento directo.',
        },
      ],
      faq: [
        {
          question: '¿Hay tren del aeropuerto de Málaga a la Playa de la Malagueta?',
          answer:
            'Sí. El tren Cercanías C1 va del aeropuerto a Málaga Centro-Alameda; desde allí son 15–20 minutos a pie o un corto autobús hasta la playa.',
        },
        {
          question: '¿Cuánto cuesta un taxi del aeropuerto a la playa?',
          answer:
            'Unos 20–30 € al centro según la hora y el equipaje, con un trayecto de 20–30 minutos en tráfico normal.',
        },
        {
          question: '¿Cuánto dura el traslado desde el aeropuerto?',
          answer:
            'En tren unos 15 minutos al centro más el paseo; en taxi o autobús unos 20–30 minutos según el tráfico.',
        },
      ],
      updated: 'October 2026',
    },
  },

  'train-station-to-malagueta': {
    category: 'beach',
    related: ['getting-here', 'airport-to-malagueta', 'cruise-port-to-malagueta', 'parking'],
    en: {
      title: 'Málaga Train Station to Malagueta Beach',
      description:
        'How to get from María Zambrano / Centro-Alameda station to Playa de la Malagueta by bus, on foot and by taxi.',
      intro:
        'Málaga’s main rail hub is María Zambrano, with the adjacent Centro-Alameda Cercanías stop. From either, Malagueta Beach is a short hop east along the promenade.',
      sections: [
        {
          id: 'walking',
          title: 'Walking from Centro-Alameda',
          content:
            'Centro-Alameda is the closest station to the beach. Cross the river Guadalmedina and follow the seafront north-east; the walk is about 15–20 minutes on flat ground.',
        },
        {
          id: 'by-bus',
          title: 'By bus from María Zambrano',
          content:
            'From María Zambrano you can take EMT line 11 towards the beach, or walk 5 minutes to Centro-Alameda and continue on foot. Buses are frequent during daylight hours.',
        },
        {
          id: 'taxi',
          title: 'Taxi',
          content:
            'A taxi from María Zambrano to the beach is a quick 5–10 minute ride and costs only a few euros, useful if you have luggage or kids.',
        },
      ],
      faq: [
        {
          question: 'Which station is closest to Malagueta Beach?',
          answer:
            'Centro-Alameda (Cercanías) is the closest, about 15–20 minutes on foot. María Zambrano is the main long-distance hub a few minutes further west.',
        },
        {
          question: 'Can I walk from the train station to the beach?',
          answer:
            'Yes. From Centro-Alameda it is a flat 15–20 minute walk along the seafront; from María Zambrano add about 5 minutes.',
        },
      ],
      updated: 'October 2026',
    },
    es: {
      title: 'De la Estación de Málaga a la Playa de la Malagueta',
      description:
        'Cómo ir de la estación María Zambrano / Centro-Alameda a la Playa de la Malagueta en autobús, a pie y en taxi.',
      intro:
        'El principal nudo ferroviario de Málaga es María Zambrano, con la parada de Cercanías Centro-Alameda junto a ella. Desde cualquiera de las dos, la Playa de la Malagueta está a un corto trayecto hacia el este por el paseo.',
      sections: [
        {
          id: 'walking',
          title: 'A pie desde Centro-Alameda',
          content:
            'Centro-Alameda es la estación más cercana a la playa. Cruza el río Guadalmedina y sigue el frente marítimo hacia el noreste; el paseo es de unos 15–20 minutos por terreno llano.',
        },
        {
          id: 'by-bus',
          title: 'En autobús desde María Zambrano',
          content:
            'Desde María Zambrano puedes tomar la línea 11 de EMT hacia la playa, o caminar 5 minutos hasta Centro-Alameda y continuar a pie. Los autobuses son frecuentes en horario diurno.',
        },
        {
          id: 'taxi',
          title: 'Taxi',
          content:
            'Un taxi de María Zambrano a la playa es un trayecto rápido de 5–10 minutos y cuesta solo unos pocos euros, útil si llevas equipaje o niños.',
        },
      ],
      faq: [
        {
          question: '¿Qué estación está más cerca de la Playa de la Malagueta?',
          answer:
            'Centro-Alameda (Cercanías) es la más cercana, a unos 15–20 minutos a pie. María Zambrano es la principal de larga distancia, unos minutos más al oeste.',
        },
        {
          question: '¿Se puede ir andando de la estación a la playa?',
          answer:
            'Sí. Desde Centro-Alameda son 15–20 minutos llano por el frente marítimo; desde María Zambrano suma unos 5 minutos más.',
        },
      ],
      updated: 'October 2026',
    },
  },

  'cruise-port-to-malagueta': {
    category: 'beach',
    related: ['getting-here', 'airport-to-malagueta', 'muelle-uno', 'promenade-walk'],
    en: {
      title: 'Cruise Port to Malagueta Beach',
      description:
        'How cruise passengers at the Port of Málaga can reach Playa de la Malagueta on foot, by shuttle and by taxi.',
      intro:
        'The Port of Málaga (Puerto de Málaga) is one of the main cruise calls in the Mediterranean. Malagueta Beach is only about 1 km east of the passenger terminal, an easy walk along the water.',
      sections: [
        {
          id: 'on-foot',
          title: 'On foot',
          content:
            'From the cruise terminal, exit towards the city and follow the promenade east past Muelle Uno. The beach is roughly a 12–15 minute walk along the seafront.',
        },
        {
          id: 'shuttle',
          title: 'Port shuttle and taxis',
          content:
            'Cruise days often have a free port shuttle to the terminal gate. Taxis wait near the terminal; the short ride to the beach takes only a few minutes.',
        },
        {
          id: 'combine',
          title: 'Combine with Muelle Uno',
          content:
            'Muelle Uno shopping and dining area sits between the terminal and the beach, so you can stroll the port, grab a coffee, then continue to the sand.',
        },
      ],
      faq: [
        {
          question: 'How far is Malagueta Beach from the cruise port?',
          answer:
            'About 1 km, roughly a 12–15 minute walk east along the seafront promenade past Muelle Uno.',
        },
        {
          question: 'Can cruise passengers walk to the beach?',
          answer:
            'Yes. Exit the terminal towards the city, follow the promenade past Muelle Uno and the beach is a short walk east.',
        },
      ],
      updated: 'October 2026',
    },
    es: {
      title: 'Del Puerto de Cruceros a la Playa de la Malagueta',
      description:
        'Cómo llegar los pasajeros de crucero del Puerto de Málaga a la Playa de la Malagueta a pie, en lanzadera y en taxi.',
      intro:
        'El Puerto de Málaga es uno de los principales puertos de cruceros del Mediterráneo. La Playa de la Malagueta está solo unos 1 km al este de la terminal de pasajeros, un paseo fácil junto al agua.',
      sections: [
        {
          id: 'on-foot',
          title: 'A pie',
          content:
            'Desde la terminal de cruceros, sal hacia la ciudad y sigue el paseo hacia el este pasando Muelle Uno. La playa está a unos 12–15 minutos a pie por el frente marítimo.',
        },
        {
          id: 'shuttle',
          title: 'Lanzadera del puerto y taxis',
          content:
            'En días de crucero suele haber una lanzadera gratuita hasta la puerta de la terminal. Los taxis esperan cerca; el corto trayecto a la playa dura solo unos minutos.',
        },
        {
          id: 'combine',
          title: 'Combínalo con Muelle Uno',
          content:
            'La zona comercial y de restauración Muelle Uno está entre la terminal y la playa, así puedes pasear por el puerto, tomar un café y seguir hasta la arena.',
        },
      ],
      faq: [
        {
          question: '¿A qué distancia está la Playa de la Malagueta del puerto de cruceros?',
          answer:
            'Unos 1 km, aproximadamente 12–15 minutos a pie hacia el este por el paseo marítimo pasando Muelle Uno.',
        },
        {
          question: '¿Pueden los pasajeros de crucero ir andando a la playa?',
          answer:
            'Sí. Sal de la terminal hacia la ciudad, sigue el paseo pasando Muelle Uno y la playa está a un corto paseo hacia el este.',
        },
      ],
      updated: 'October 2026',
    },
  },

  'parking': {
    category: 'beach',
    related: ['getting-here', 'sunbeds-and-umbrellas', 'facilities', 'beach-safety'],
    en: {
      title: 'Parking Near Malagueta Beach',
      description:
        'Where to park near Playa de la Malagueta: seafront pay-and-display spaces, underground car parks and tips to avoid the summer scramble.',
      intro:
        'Malagueta has limited on-street parking right by the sand, so it pays to know the options before you drive. The seafront and the nearby underground car parks are the most convenient, but they fill up in peak season.',
      sections: [
        {
          id: 'street',
          title: 'Seafront pay-and-display',
          content:
            'Metered blue-zone spaces line the Paseo Marítimo. They are the closest to the sand but limited and time-restricted, especially in summer mornings. Have coins or a parking app ready.',
        },
        {
          id: 'underground',
          title: 'Underground car parks',
          content:
            'The parking under the Paseo del Parque and near the port are a short walk from the beach and offer shade and security. Rates are higher than street parking but you are guaranteed a space outside the very busiest days.',
        },
        {
          id: 'tips',
          title: 'Tips to avoid stress',
          content:
            'Arrive before 11:00 in summer, consider the bus or bike instead of driving, and park a little further west near the centre if the seafront is full. Never leave valuables in the car.',
        },
      ],
      faq: [
        {
          question: 'Is there parking at Malagueta Beach?',
          answer:
            'Yes, there is metered seafront parking and underground car parks nearby, but spaces are limited and fill quickly in summer.',
        },
        {
          question: 'How much does parking cost?',
          answer:
            'Street blue-zone parking is cheap by the hour; underground car parks charge more but offer shade and guaranteed spaces.',
        },
        {
          question: 'When should I arrive to find parking?',
          answer:
            'Before 11:00 in high season. Later in the day the seafront fills up and you may need to park near the centre and walk.',
        },
      ],
      updated: 'October 2026',
    },
    es: {
      title: 'Aparcamiento cerca de la Playa de la Malagueta',
      description:
        'Dónde aparcar cerca de la Playa de la Malagueta: plazas de zona azul en el frente, parkings subterráneos y trucos para evitar la aglomeración estival.',
      intro:
        'La Malagueta tiene aparcamiento en superficie limitado junto a la arena, así que conviene conocer las opciones antes de venir en coche. El frente marítimo y los parkings subterráneos cercanos son los más cómodos, pero se llenan en temporada alta.',
      sections: [
        {
          id: 'street',
          title: 'Zona azul en el frente',
          content:
            'Las plazas de pago del Paseo Marítimo son las más cercanas a la arena, pero limitadas y con tiempo restringido, sobre todo por las mañanas de verano. Lleva monedas o una app de aparcamiento.',
        },
        {
          id: 'underground',
          title: 'Parkings subterráneos',
          content:
            'El parking bajo el Paseo del Parque y cerca del puerto están a pocos pasos de la playa y ofrecen sombra y seguridad. La tarifa es mayor que en superficie, pero garantizan plaza salvo los días de más afluencia.',
        },
        {
          id: 'tips',
          title: 'Trucos para evitar el estrés',
          content:
            'Llega antes de las 11:00 en verano, plantéate el autobús o la bici en lugar del coche, y aparca un poco más al oeste cerca del centro si el frente está lleno. Nunca dejes objetos de valor en el coche.',
        },
      ],
      faq: [
        {
          question: '¿Hay aparcamiento en la Playa de la Malagueta?',
          answer:
            'Sí, hay zona azul en el frente y parkings subterráneos cercanos, pero las plazas son limitadas y se llenan pronto en verano.',
        },
        {
          question: '¿Cuánto cuesta aparcar?',
          answer:
            'La zona azul en superficie es barata por hora; los parkings subterráneos cuestan más pero ofrecen sombra y plaza garantizada.',
        },
        {
          question: '¿Cuándo debo llegar para encontrar aparcamiento?',
          answer:
            'Antes de las 11:00 en temporada alta. Más tarde el frente se llena y puede que debas aparcar cerca del centro y venir andando.',
        },
      ],
      updated: 'October 2026',
    },
  },

  'sunbeds-and-umbrellas': {
    category: 'beach',
    related: ['facilities', 'beach-safety', 'chiringuitos', 'budget-food'],
    en: {
      title: 'Sunbeds & Umbrellas at Malagueta Beach',
      description:
        'How sun lounger and umbrella rental works at Playa de la Malagueta, typical prices and what is included in a beach set.',
      intro:
        'Malagueta is a serviced urban beach, so you can rent a sun lounger and parasol right on the sand instead of bringing your own. Rental is run by the beach concessions and chiringuitos along the promenade.',
      sections: [
        {
          id: 'how',
          title: 'How rental works',
          content:
            'Look for the rows of loungers with attendants along the central beach. You pay per set (usually two loungers and one parasol) for the day. Pay at the attendant or the adjoining chiringuito; keep the receipt.',
        },
        {
          id: 'prices',
          title: 'Typical prices',
          content:
            'A standard set of two sunbeds and an umbrella is usually a few euros each; prices rise a little in peak summer. Rates are posted on signs at the concession. Bring cash as a backup.',
        },
        {
          id: 'free',
          title: 'Free sand option',
          content:
            'If you prefer, large stretches of Malagueta are free public sand where you can lay your own towel. The rental rows are clearly separated from the free areas.',
        },
      ],
      faq: [
        {
          question: 'Can I rent sunbeds at Malagueta Beach?',
          answer:
            'Yes. Concessions along the central beach rent sets of sun loungers and parasols by the day.',
        },
        {
          question: 'How much are sunbeds and umbrellas?',
          answer:
            'Typically a few euros per lounger; a set of two beds and one umbrella is posted at the concession and rises slightly in peak summer.',
        },
        {
          question: 'Is there free beach at Malagueta?',
          answer:
            'Yes. Much of the sand is free public space for your own towel; only the concession rows are paid.',
        },
      ],
      updated: 'October 2026',
    },
    es: {
      title: 'Hamacas y Sombrillas en la Playa de la Malagueta',
      description:
        'Cómo funciona el alquiler de hamacas y sombrillas en la Playa de la Malagueta, precios habituales y qué incluye el conjunto de playa.',
      intro:
        'La Malagueta es una playa urbana servicios, por lo que puedes alquilar hamaca y parasol justo en la arena en lugar de traer los tuyos. El alquiler lo gestionan las concesiones y chiringuitos del paseo.',
      sections: [
        {
          id: 'how',
          title: 'Cómo funciona el alquiler',
          content:
            'Busca las filas de hamacas con socorrista o encargado en la playa central. Pagas por conjunto (suele ser dos hamacas y una sombrilla) para el día. Paga al encargado o en el chiringuito contiguo y guarda el recibo.',
        },
        {
          id: 'prices',
          title: 'Precios habituales',
          content:
            'Un conjunto de dos hamacas y una sombrilla suele costar unos pocos euros cada una; los precios suben algo en pleno verano. Las tarifas están en carteles en la concesión. Lleva efectivo por si acaso.',
        },
        {
          id: 'free',
          title: 'Opción de arena gratuita',
          content:
            'Si lo prefieres, gran parte de la Malagueta es arena pública gratuita donde puedes extender tu propia toalla. Las filas de alquiler están claramente separadas de las zonas libres.',
        },
      ],
      faq: [
        {
          question: '¿Se pueden alquilar hamacas en la Playa de la Malagueta?',
          answer:
            'Sí. Las concesiones de la playa central alquilan conjuntos de hamacas y parasoles por el día.',
        },
        {
          question: '¿Cuánto cuestan hamacas y sombrillas?',
          answer:
            'Suele ser unos pocos euros por hamaca; un conjunto de dos camas y una sombrilla tiene tarifa fijada en la concesión y sube algo en pleno verano.',
        },
        {
          question: '¿Hay playa gratuita en la Malagueta?',
          answer:
            'Sí. Gran parte de la arena es zona pública gratuita para tu toalla; solo las filas de concesión son de pago.',
        },
      ],
      updated: 'October 2026',
    },
  },

  facilities: {
    category: 'beach',
    related: ['sunbeds-and-umbrellas', 'accessibility', 'beach-safety', 'chiringuitos'],
    en: {
      "title": "Malagueta Beach facilities, showers and assisted bathing",
      "description": "Find toilets and walkways, check shower availability and book assisted bathing at the Reyes Católicos access point in Málaga.",
      "intro": "The city lists toilets, showers, walkways and a play area. Check the signs at your entrance for closures and water availability before settling in.",
      "sections": [
        {
          "id": "services",
          "title": "Before unpacking",
          "content": "Look for the signs marked aseos (toilets) and duchas (showers). With children, pick a walkway near the play area and agree where to meet if you lose sight of each other."
        },
        {
          "id": "family",
          "title": "Assisted bathing at La Malagueta",
          "content": "The city’s 2026–27 Disfruta la Playa guide requires an appointment. Call +34 687 674 105 to confirm dates and equipment. The meeting point is beside Residencia Militar Reyes Católicos on Paseo Marítimo Ciudad de Melilla."
        },
        {
          "id": "season",
          "title": "What to check on the day",
          "content": "A fixed walkway can be in place even when assistance is off duty. Check the rescue post for staffed hours and current flags. Ask the rental attendant about shade and prices before choosing a spot."
        }
      ],
      "faq": [
        {
          "question": "How can I find an open toilet?",
          "answer": "Follow the aseos signs from the promenade. If the first block is closed, check the next access along the pavement before carrying bags onto the sand."
        },
        {
          "question": "Can I count on a shower after swimming?",
          "answer": "The city lists showers, but check the tap and any water notices first. If you need to change before a train or flight, leave time to return to your accommodation."
        },
        {
          "question": "Does a walkway guarantee help into the sea?",
          "answer": "No. A walkway helps you cross the sand. For a transfer or an amphibious chair, ask about equipment and a time slot when booking Disfruta la Playa."
        },
        {
          "question": "Do I need to rent a sunbed?",
          "answer": "No. Bring a towel and use the free stretch of sand. For a bed, ask whether the quoted rate includes a parasol and when the rental ends."
        },
        {
          "question": "Can I use the play area as a meeting point?",
          "answer": "Yes, but share the nearest walkway too. A child returning from the shore can use the walkway to find the right part of the promenade."
        },
        {
          "question": "What should I check before going into the sea?",
          "answer": "Check the flag and lifeguard hours at your entrance before swimming. A red flag means no swimming."
        }
      ],
      "updated": "December 2026"
    },
    es: {
      "title": "Servicios de la playa de la Malagueta, duchas y baño asistido",
      "description": "Localiza aseos y pasarelas, comprueba si funcionan las duchas y consulta cómo reservar el baño asistido junto a la Residencia Militar Reyes Católicos.",
      "intro": "La ficha municipal recoge aseos, duchas, pasarelas y juegos infantiles. Consulta los avisos del acceso por si hay cierres o restricciones de agua antes de instalarte.",
      "sections": [
        {
          "id": "services",
          "title": "Antes de instalarte",
          "content": "Busca las señales de aseos y duchas. Si vas con niños, elige una pasarela cerca de los juegos infantiles y acordad dónde reuniros si os perdéis de vista."
        },
        {
          "id": "family",
          "title": "Baño asistido en la Malagueta",
          "content": "La guía municipal 2026–27 exige cita previa para Disfruta la Playa. Llama al 687 674 105 para confirmar fechas y material. El punto está junto a la Residencia Militar Reyes Católicos, en el paseo marítimo Ciudad de Melilla."
        },
        {
          "id": "season",
          "title": "Qué comprobar ese día",
          "content": "La pasarela puede estar instalada aunque no haya personal de apoyo. Consulta el horario y la bandera en el puesto de socorro. Pregunta por la sombra y el precio antes de alquilar una hamaca."
        }
      ],
      "faq": [
        {
          "question": "¿Dónde encuentro un aseo abierto?",
          "answer": "Sigue las señales de aseos desde el paseo. Si el módulo está cerrado, comprueba el siguiente acceso por el paseo antes de bajar con las bolsas."
        },
        {
          "question": "¿Podré ducharme después del baño?",
          "answer": "El Ayuntamiento incluye duchas en la ficha. Comprueba si sale agua y lee los avisos. Si tienes tren o avión, deja margen para cambiarte en el alojamiento."
        },
        {
          "question": "¿La pasarela garantiza ayuda para entrar al mar?",
          "answer": "No. La pasarela facilita el paso por la arena. Si necesitas una transferencia o silla anfibia, confirma el material y la hora al reservar Disfruta la Playa."
        },
        {
          "question": "¿Es obligatorio alquilar una hamaca?",
          "answer": "No. Puedes poner la toalla en la zona libre. Si alquilas una hamaca, pregunta si incluye sombrilla y hasta qué hora puedes usarla."
        },
        {
          "question": "¿Conviene quedar en los juegos infantiles?",
          "answer": "Sí, pero señala también la pasarela más cercana. Al volver de la orilla, los niños podrán seguirla hasta el punto acordado del paseo."
        },
        {
          "question": "¿Qué debo mirar antes de entrar en el mar?",
          "answer": "Antes de bañarte, mira la bandera y el horario de socorrismo del acceso. Con bandera roja está prohibido bañarse."
        }
      ],
      "updated": "Diciembre de 2026"
    },
  },

  accessibility: {
    category: 'beach',
    related: ['facilities', 'with-kids', 'getting-here', 'beach-safety'],
    en: {
      title: 'Accessibility at Malagueta Beach',
      description:
        'Step-free access, accessible promenade, beach wheelchairs and facilities for visitors with reduced mobility at Playa de la Malagueta.',
      intro:
        'Malagueta is a flat, urban beach with good step-free access from the promenade. The city beach service provides accessible ramps and, in season, adapted beach wheelchairs.',
      sections: [
        {
          id: 'access',
          title: 'Getting onto the sand',
          content:
            'Wooden boardwalks and ramps lead from the promenade to the sand at several points. The promenade itself is smooth, step-free and suitable for wheelchairs and pushchairs.',
        },
        {
          id: 'wheelchairs',
          title: 'Beach wheelchairs',
          content:
            'During the summer season, adapted amphibious wheelchairs and companion support are often available through the municipal beach service. Ask at the lifeguard post or the information point for availability.',
        },
        {
          id: 'facilities',
          title: 'Accessible facilities',
          content:
            'Public toilets include accessible cubicles, and the seafront is well lit in the evening. Parking for disabled badge holders is available in the blue zone near the beach.',
        },
      ],
      faq: [
        {
          question: 'Is Malagueta Beach wheelchair accessible?',
          answer:
            'Yes. Ramps and boardwalks connect the step-free promenade with the sand, and accessible toilets are available.',
        },
        {
          question: 'Are beach wheelchairs available?',
          answer:
            'In summer, adapted amphibious wheelchairs are often offered by the municipal beach service; ask at the lifeguard post for availability.',
        },
      ],
      updated: 'October 2026',
    },
    es: {
      title: 'Accesibilidad en la Playa de la Malagueta',
      description:
        'Acceso sin barreras, paseo accesible, sillas anfibias y servicios para visitantes con movilidad reducida en la Playa de la Malagueta.',
      intro:
        'La Malagueta es una playa urbana y llana con buen acceso sin barreras desde el paseo. El servicio municipal de playa ofrece rampas adaptadas y, en temporada, sillas anfibias.',
      sections: [
        {
          id: 'access',
          title: 'Acceso a la arena',
          content:
            'Pasarelas y rampas de madera unen el paseo con la arena en varios puntos. El propio paseo es llano, sin peldaños y apto para sillas de ruedas y cochecitos.',
        },
        {
          id: 'wheelchairs',
          title: 'Sillas anfibias',
          content:
            'En temporada estival suele haber sillas anfibias adaptadas y acompañamiento a través del servicio municipal de playa. Pregunta en el puesto de socorrismo o en el punto de información por disponibilidad.',
        },
        {
          id: 'facilities',
          title: 'Servicios accesibles',
          content:
            'Los aseos públicos incluyen cabinas accesibles y el frente está bien iluminado por la noche. Hay aparcamiento para titulares de tarjeta de discapacidad en la zona azul cerca de la playa.',
        },
      ],
      faq: [
        {
          question: '¿Es accesible la Playa de la Malagueta en silla de ruedas?',
          answer:
            'Sí. Rampas y pasarelas unen el paseo sin barreras con la arena, y hay aseos accesibles.',
        },
        {
          question: '¿Hay sillas anfibias en la playa?',
          answer:
            'En verano el servicio municipal suele ofrecer sillas anfibias adaptadas; pregunta en el puesto de socorrismo por disponibilidad.',
        },
      ],
      updated: 'October 2026',
    },
  },

  'promenade-walk': {
    category: 'beach',
    related: ['getting-here', 'photo-spots', 'muelle-uno', 'la-farola'],
    en: {
      title: 'Malagueta Promenade Walk',
      description:
        'A flat seafront walking route along the Paseo Marítimo Pablo Ruiz Picasso, from the port past Malagueta to the eastern beaches.',
      intro:
        'The Paseo Marítimo Pablo Ruiz Picasso is a wide, shaded promenade perfect for a relaxed seaside stroll. It links the port, Malagueta and the beaches further east in one continuous walk.',
      sections: [
        {
          id: 'route',
          title: 'The route',
          content:
            'Start at Muelle Uno by the port, walk east past the Malagueta beach bars and the bullring viewpoint, and continue towards La Caleta and Pedregalejo. The whole stretch is flat and about 3 km one way to Pedregalejo.',
        },
        {
          id: 'features',
          title: 'What you pass',
          content:
            'Along the way you will find chiringuitos, exercise zones, bike lanes, public art and open sea views. It is popular with walkers, runners and skaters from early morning to sunset.',
        },
        {
          id: 'tips',
          title: 'Walking tips',
          content:
            'Go early or late to avoid the midday sun in summer, carry water, and keep to the shaded side where the palms line the path. The promenade is lit in the evening.',
        },
      ],
      faq: [
        {
          question: 'How long is the Malagueta promenade walk?',
          answer:
            'It is about 3 km one way from the port to Pedregalejo, all flat and continuous along the seafront.',
        },
        {
          question: 'Is the promenade good for walking and running?',
          answer:
            'Yes. It is wide, flat, shaded in parts and popular with walkers, runners and skaters from morning to sunset.',
        },
      ],
      updated: 'October 2026',
    },
    es: {
      title: 'Paseo Marítimo de la Malagueta',
      description:
        'Ruta a pie llana junto al Paseo Marítimo Pablo Ruiz Picasso, desde el puerto pasando la Malagueta hasta las playas orientales.',
      intro:
        'El Paseo Marítimo Pablo Ruiz Picasso es un paseo ancho y sombreado perfecto para un paseo tranquilo junto al mar. Une el puerto, la Malagueta y las playas más al este en un solo recorrido continuo.',
      sections: [
        {
          id: 'route',
          title: 'La ruta',
          content:
            'Empieza en Muelle Uno junto al puerto, camina hacia el este pasando los chiringuitos de la Malagueta y el mirador de la plaza de toros, y continúa hacia La Caleta y Pedregalejo. Todo el tramo es llano y unos 3 km en una dirección hasta Pedregalejo.',
        },
        {
          id: 'features',
          title: 'Qué encuentras',
          content:
            'Por el camino hay chiringuitos, zonas de ejercicio, carril bici, arte público y vistas abiertas al mar. Es muy frecuentado por paseantes, corredores y patinadores desde la mañana hasta la puesta de sol.',
        },
        {
          id: 'tips',
          title: 'Consejos para caminar',
          content:
            'Ve temprano o al final del día para evitar el sol del mediodía en verano, lleva agua y camina por la zona sombreada donde palmeras bordean el camino. El paseo está iluminado por la noche.',
        },
      ],
      faq: [
        {
          question: '¿Cuánto mide el paseo de la Malagueta?',
          answer:
            'Unos 3 km en una dirección desde el puerto hasta Pedregalejo, todo llano y continuo junto al frente marítimo.',
        },
        {
          question: '¿Es buen paseo para caminar y correr?',
          answer:
            'Sí. Es ancho, llano, sombreado en tramos y muy frecuentado por paseantes, corredores y patinadores de mañana a tarde.',
        },
      ],
      updated: 'October 2026',
    },
  },

  'photo-spots': {
    category: 'beach',
    related: ['promenade-walk', 'la-farola', 'boat-trips', 'best-time-to-visit'],
    en: {
      title: 'Best Photo Spots at Malagueta Beach',
      description:
        'Where to take photos at Playa de la Malagueta: the promenade, chiringuitos, sea views and the best light for sunrise and sunset.',
      intro:
        'Malagueta’s golden sand, blue water and city skyline make it an easy place to shoot. The light is best in the early morning and late afternoon.',
      sections: [
        {
          id: 'promenade',
          title: 'Promenade and palms',
          content:
            'The shaded palm promenade gives clean leading lines and a classic Málaga postcard frame. Shoot low for reflections after the morning cleaning.',
        },
        {
          id: 'chiringuitos',
          title: 'Chiringuitos and beach life',
          content:
            'The colourful beach bars and rows of sunbeds make natural foreground subjects. Early morning, before crowds, keeps the scene calm.',
        },
        {
          id: 'light',
          title: 'Best light',
          content:
            'Sunrise lights the water from the east; sunset warms the promenade and the city behind the beach. The blue hour after sunset is great for long exposures of the lit seafront.',
        },
      ],
      faq: [
        {
          question: 'When is the best light for photos at Malagueta?',
          answer:
            'Early morning for calm, empty scenes and sunrise over the water; late afternoon and blue hour for warm, lit promenade shots.',
        },
        {
          question: 'Where are the most photogenic spots?',
          answer:
            'The palm promenade, the rows of chiringuitos and the open sea horizon are the classic frames.',
        },
      ],
      updated: 'October 2026',
    },
    es: {
      title: 'Mejores Rincones para Fotos en la Playa de la Malagueta',
      description:
        'Dónde hacer fotos en la Playa de la Malagueta: el paseo, los chiringuitos, las vistas al mar y la mejor luz para amaneceres y atardeceres.',
      intro:
        'La arena dorada, el agua azul y el skyline de la ciudad hacen de la Malagueta un lugar fácil de fotografiar. La luz es mejor al amanecer y al final de la tarde.',
      sections: [
        {
          id: 'promenade',
          title: 'Paseo y palmeras',
          content:
            'El paseo sombreado de palmeras da líneas de fuga limpias y un encuadre de postal clásica de Málaga. Dispara desde abajo para reflejos tras la limpieza matutina.',
        },
        {
          id: 'chiringuitos',
          title: 'Chiringuitos y vida de playa',
          content:
            'Los coloridos chiringuitos y las filas de hamacas son un primer plano natural. Por la mañana, antes de la gente, la escena queda tranquila.',
        },
        {
          id: 'light',
          title: 'La mejor luz',
          content:
            'El amanecer ilumina el agua desde el este; la puesta de sol calienta el paseo y la ciudad detrás de la playa. La hora azul tras el ocaso es ideal para largas exposiciones del frente iluminado.',
        },
      ],
      faq: [
        {
          question: '¿Cuándo hay mejor luz para fotos en la Malagueta?',
          answer:
            'Por la mañana temprano para escenas tranquilas y amanecer sobre el agua; al final de la tarde y en la hora azul para planos cálidos del paseo iluminado.',
        },
        {
          question: '¿Dónde están los rincones más fotogénicos?',
          answer:
            'El paseo de palmeras, las filas de chiringuitos y el horizonte abierto al mar son los encuadres clásicos.',
        },
      ],
      updated: 'October 2026',
    },
  },

  'boat-trips': {
    category: 'beach',
    related: ['photo-spots', 'getting-here', 'muelle-uno', 'best-time-to-visit'],
    en: {
      title: 'Boat Trips from Malagueta Beach',
      description:
        'Sightseeing boats,glass-bottom catamarans and short cruises that depart near Playa de la Malagueta and the Port of Málaga.',
      intro:
        'The waterfront by Malagueta and the adjacent Port of Málaga is the launch point for short sightseeing boats along the Costa del Sol coast.',
      sections: [
        {
          id: 'options',
          title: 'Types of trips',
          content:
            'Options range from glass-bottom catamaran rides to see the seabed, to sunset and dolphin-watch cruises. Most leave from the port quays a short walk west of the beach.',
        },
        {
          id: 'booking',
          title: 'Where to book',
          content:
            'Tickets are sold at kiosks along Muelle Uno and the port, or online in advance in summer. Trips usually run from spring to autumn, with fewer departures in winter.',
        },
        {
          id: 'tips',
          title: 'Tips',
          content:
            'Bring sun protection and water, arrive 20 minutes early, and pick a morning trip if you are prone to seasickness. Check the cancellation policy for rough-sea days.',
        },
      ],
      faq: [
        {
          question: 'Where do boat trips leave from near Malagueta?',
          answer:
            'Most sightseeing and catamaran trips leave from the Port of Málaga quays, a short walk west of the beach at Muelle Uno.',
        },
        {
          question: 'Are there glass-bottom boat trips?',
          answer:
            'Yes. Glass-bottom catamarans and short coastal cruises are common from the port, mainly from spring to autumn.',
        },
      ],
      updated: 'October 2026',
    },
    es: {
      title: 'Paseos en Barco desde la Playa de la Malagueta',
      description:
        'Barcos de turismo, catamaranes de fondo de cristal y cortas travesías que salen cerca de la Playa de la Malagueta y el Puerto de Málaga.',
      intro:
        'El frente marítimo de la Malagueta y el adyacente Puerto de Málaga son el punto de salida de cortas travesías turísticas por la costa del Sol.',
      sections: [
        {
          id: 'options',
          title: 'Tipos de paseos',
          content:
            'Las opciones van desde catamaranes de fondo de cristal para ver el fondo marino hasta cruceros al atardecer y avistamiento de delfines. La mayoría salen de los muelles del puerto, a pocos pasos al oeste de la playa.',
        },
        {
          id: 'booking',
          title: 'Dónde reservar',
          content:
            'Los billetes se venden en quioscos por Muelle Uno y el puerto, o en línea con antelación en verano. Suelen funcionar de primavera a otoño, con menos salidas en invierno.',
        },
        {
          id: 'tips',
          title: 'Consejos',
          content:
            'Lleva protección solar y agua, llega 20 minutos antes y elige un paseo de mañana si sufres mareo. Revisa la política de cancelación por mar gruesa.',
        },
      ],
      faq: [
        {
          question: '¿De dónde salen los barcos cerca de la Malagueta?',
          answer:
            'La mayoría de los barcos turísticos y catamaranes salen de los muelles del Puerto de Málaga, a pocos pasos al oeste de la playa en Muelle Uno.',
        },
        {
          question: '¿Hay catamaranes de fondo de cristal?',
          answer:
            'Sí. Los catamaranes de fondo de cristal y cortas travesías costeras son habituales desde el puerto, sobre todo de primavera a otoño.',
        },
      ],
      updated: 'October 2026',
    },
  },

  'beach-safety': {
    category: 'beach',
    related: ['facilities', 'accessibility', 'sunbeds-and-umbrellas', 'best-time-to-visit'],
    en: {
      title: 'Beach Safety at Malagueta',
      description:
        'Flags, lifeguards, sun care and swimming advice for a safe day at Playa de la Malagueta.',
      intro:
        'Malagueta is a supervised city beach, but a few simple habits keep your beach day safe and comfortable.',
      sections: [
        {
          id: 'flags',
          title: 'Lifeguards and flags',
          content:
            'In summer a lifeguard post is staffed and coloured flags show sea conditions: green for calm, yellow for caution, red for no swimming. Always follow the flag and the lifeguards’ instructions.',
        },
        {
          id: 'sun',
          title: 'Sun and heat',
          content:
            'The Andalusian sun is strong from late spring to early autumn. Use sunscreen, a hat and shade in the middle of the day, and drink water regularly. Umbrellas and the promenade palms help.',
        },
        {
          id: 'swim',
          title: 'Swimming tips',
          content:
            'Swim within the marked areas, watch for boats near the harbour mouth, and keep children within arm’s reach. Showers and foot-rinse points are there to wash off salt and sand.',
        },
      ],
      faq: [
        {
          question: 'Is Malagueta Beach safe for swimming?',
          answer:
            'Yes, it is a supervised city beach with lifeguards in summer and flagged swimming zones; follow the flag colours and lifeguard advice.',
        },
        {
          question: 'What do the beach flags mean?',
          answer:
            'Green means calm seas, yellow means caution, red means do not swim. Always obey the posted flag.',
        },
      ],
      updated: 'October 2026',
    },
    es: {
      title: 'Seguridad en la Playa de la Malagueta',
      description:
        'Banderas, socorristas, cuidado solar y consejos de baño para un día seguro en la Playa de la Malagueta.',
      intro:
        'La Malagueta es una playa urbana vigilada, pero unos hábitos sencillos hacen tu día de playa seguro y cómodo.',
      sections: [
        {
          id: 'flags',
          title: 'Socorristas y banderas',
          content:
            'En verano hay puesto de socorrismo y banderas de colores indican el estado del mar: verde para calma, amarilla para precaución, roja para no bañarse. Respeta siempre la bandera y las indicaciones de los socorristas.',
        },
        {
          id: 'sun',
          title: 'Sol y calor',
          content:
            'El sol andaluz es fuerte de finales de primavera a principios de otoño. Usa protección solar, gorra y sombra a mediodía, y bebe agua con frecuencia. Las sombrillas y las palmeras del paseo ayudan.',
        },
        {
          id: 'swim',
          title: 'Consejos de baño',
          content:
            'Bañate dentro de las zonas señalizadas, vigila las embarcaciones cerca de la bocana y mantén a los niños al alcance. Las duchas y puntos de aclarado sirven para quitar sal y arena.',
        },
      ],
      faq: [
        {
          question: '¿Es segura la Playa de la Malagueta para bañarse?',
          answer:
            'Sí, es una playa urbana vigilada con socorristas en verano y zonas de baño balizadas; respeta los colores de bandera y el consejo de los socorristas.',
        },
        {
          question: '¿Qué significan las banderas de la playa?',
          answer:
            'Verde significa mar en calma, amarilla precaución, roja no bañarse. Obedece siempre la bandera expuesta.',
        },
      ],
      updated: 'October 2026',
    },
  },
};
