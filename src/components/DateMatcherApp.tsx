'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Heart, Sparkles, MapPin, Clock, Utensils, Sun, Moon, Mountain, Home, ChefHat, ChevronDown, ChevronUp, Music, Flame } from 'lucide-react'

type UserPreferences = {
  name: string
  foods: string[]
  places: string[]
  timeOfDay: 'day' | 'night' | 'both'
  landscapes: string[]
  musicGenres: string[]
}

type Recipe = {
  name: string
  description: string
  ingredients: string[]
  instructions: string[]
}

type DateSuggestion = {
  title: string
  description: string
  activities: string[]
  tips: string[]
  recipes?: Recipe[]
  spotifyPlaylist?: string
  playlistGenres?: string[]
}

type FloatingEmoji = {
  id: number
  emoji: string
  left: number
  top: number
  delay: number
  duration: number
}

export default function DateMatcherApp() {
  const [step, setStep] = useState<'user1' | 'user2' | 'result'>('user1')
  const [user1Prefs, setUser1Prefs] = useState<UserPreferences>({
    name: '',
    foods: [],
    places: [],
    timeOfDay: 'both',
    landscapes: [],
    musicGenres: [],
  })
  const [user2Prefs, setUser2Prefs] = useState<UserPreferences>({
    name: '',
    foods: [],
    places: [],
    timeOfDay: 'both',
    landscapes: [],
    musicGenres: [],
  })
  const [dateSuggestion, setDateSuggestion] = useState<DateSuggestion | null>(null)
  const [expandedRecipes, setExpandedRecipes] = useState<number[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmoji[]>([])

  // Gerar emojis flutuantes aleatórios
  useEffect(() => {
    const emojis = ['🔥', '❤️', '😍', '💕', '💖', '💗', '💘', '💝']
    const newEmojis: FloatingEmoji[] = []
    
    for (let i = 0; i < 15; i++) {
      newEmojis.push({
        id: i,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4
      })
    }
    
    setFloatingEmojis(newEmojis)
  }, [])

  const foodOptions = [
    'Italiana', 'Japonesa', 'Brasileira', 'Mexicana', 'Árabe', 
    'Chinesa', 'Fast Food', 'Vegetariana', 'Frutos do Mar', 'Churrasco'
  ]

  const placeOptions = [
    'Em Casa', 'Restaurante', 'Cinema', 'Parque', 'Praia', 'Shopping', 
    'Museu', 'Bar', 'Café', 'Teatro', 'Trilha'
  ]

  const landscapeOptions = [
    'Montanhas', 'Praia', 'Cidade', 'Campo', 'Floresta', 
    'Lago', 'Deserto', 'Jardim', 'Rio', 'Vista Urbana'
  ]

  const musicGenreOptions = [
    'Pop', 'Rock', 'Sertanejo', 'Funk', 'MPB', 'Jazz', 
    'Eletrônica', 'Hip Hop', 'R&B', 'Indie', 'Reggae', 
    'Clássica', 'Blues', 'Country', 'Forró', 'Pagode'
  ]

  // Função para gerar URL de busca do Spotify baseada nos gêneros
  const generateSpotifySearchUrl = (genres: string[]): string => {
    // Mapear gêneros para termos de busca do Spotify
    const genreMap: Record<string, string> = {
      'Pop': 'pop romantic',
      'Rock': 'rock romantic',
      'Sertanejo': 'sertanejo romantico',
      'Funk': 'funk romantico',
      'MPB': 'mpb romantico',
      'Jazz': 'jazz romantic',
      'Eletrônica': 'electronic chill',
      'Hip Hop': 'hip hop romantic',
      'R&B': 'r&b romantic',
      'Indie': 'indie romantic',
      'Reggae': 'reggae romantic',
      'Clássica': 'classical romantic',
      'Blues': 'blues romantic',
      'Country': 'country romantic',
      'Forró': 'forro romantico',
      'Pagode': 'pagode romantico'
    }

    // Pegar os primeiros 2 gêneros para criar uma busca mais específica
    const searchTerms = genres.slice(0, 2).map(g => genreMap[g] || g.toLowerCase()).join(' ')
    
    // URL de busca do Spotify que abre diretamente no app/web
    return `https://open.spotify.com/search/${encodeURIComponent(searchTerms + ' date night playlist')}`
  }

  // Banco de receitas completas por tipo de culinária
  const recipesByFood: Record<string, Recipe[]> = {
    'Italiana': [
      {
        name: 'Massa Carbonara',
        description: 'Espaguete cremoso com bacon, ovos, queijo parmesão e pimenta-do-reino',
        ingredients: [
          '400g de espaguete',
          '200g de bacon em cubos',
          '4 gemas de ovos',
          '100g de queijo parmesão ralado',
          'Pimenta-do-reino a gosto',
          'Sal a gosto',
          'Azeite extra virgem'
        ],
        instructions: [
          'Cozinhe o espaguete em água fervente com sal até ficar al dente',
          'Enquanto isso, frite o bacon em uma frigideira até ficar crocante',
          'Em uma tigela, misture as gemas com o parmesão ralado',
          'Escorra a massa reservando 1 xícara da água do cozimento',
          'Adicione a massa quente na frigideira com o bacon (fora do fogo)',
          'Despeje a mistura de ovos e queijo, mexendo rapidamente',
          'Adicione água do cozimento aos poucos até obter cremosidade',
          'Finalize com pimenta-do-reino moída na hora e sirva imediatamente'
        ]
      },
      {
        name: 'Risoto de Funghi',
        description: 'Arroz arbóreo cremoso com cogumelos variados e vinho branco',
        ingredients: [
          '300g de arroz arbóreo',
          '300g de cogumelos variados (shitake, paris, shimeji)',
          '1 cebola picada',
          '2 dentes de alho',
          '100ml de vinho branco seco',
          '1 litro de caldo de legumes quente',
          '50g de manteiga',
          '100g de queijo parmesão ralado',
          'Azeite, sal e pimenta a gosto'
        ],
        instructions: [
          'Limpe e fatie os cogumelos, reserve alguns para decoração',
          'Em uma panela, refogue a cebola e o alho no azeite',
          'Adicione o arroz e refogue por 2 minutos até ficar translúcido',
          'Acrescente o vinho branco e deixe evaporar',
          'Adicione os cogumelos e refogue por 2 minutos',
          'Comece a adicionar o caldo quente, uma concha por vez',
          'Mexa constantemente e só adicione mais caldo quando o anterior secar',
          'Continue por 18-20 minutos até o arroz ficar cremoso e al dente',
          'Desligue o fogo, adicione manteiga e parmesão, misture bem',
          'Deixe descansar 2 minutos, decore com cogumelos salteados e sirva'
        ]
      }
    ],
    'Japonesa': [
      {
        name: 'Sushi Caseiro',
        description: 'Arroz temperado com vinagre, salmão fresco, pepino e alga nori',
        ingredients: [
          '2 xícaras de arroz japonês',
          '3 colheres de sopa de vinagre de arroz',
          '1 colher de sopa de açúcar',
          '1 colher de chá de sal',
          '200g de salmão fresco',
          '1 pepino japonês',
          '4 folhas de alga nori',
          'Wasabi e gengibre em conserva',
          'Molho shoyu para servir'
        ],
        instructions: [
          'Lave o arroz até a água sair limpa e cozinhe conforme instruções',
          'Misture vinagre, açúcar e sal até dissolver completamente',
          'Quando o arroz estiver pronto, transfira para uma tigela grande',
          'Adicione o tempero de vinagre e misture delicadamente em movimentos de corte',
          'Deixe o arroz esfriar até temperatura ambiente',
          'Corte o salmão e o pepino em tiras finas',
          'Coloque a alga nori sobre uma esteira de bambu',
          'Espalhe uma camada fina de arroz sobre a alga, deixando 2cm na borda',
          'Coloque o recheio no centro e enrole firmemente com a esteira',
          'Umedeça a borda da alga para selar o rolo',
          'Corte em 8 pedaços com uma faca afiada molhada',
          'Sirva com wasabi, gengibre e shoyu'
        ]
      },
      {
        name: 'Yakisoba',
        description: 'Macarrão frito com legumes, carne e molho shoyu',
        ingredients: [
          '500g de macarrão para yakisoba',
          '300g de carne (frango, porco ou boi) em tiras',
          '1 cenoura em julienne',
          '1 pimentão vermelho em tiras',
          '1 cebola fatiada',
          '1 xícara de repolho picado',
          '3 colheres de molho shoyu',
          '2 colheres de molho para yakisoba',
          '1 colher de óleo de gergelim',
          'Cebolinha picada para decorar'
        ],
        instructions: [
          'Cozinhe o macarrão conforme instruções da embalagem, escorra e reserve',
          'Em um wok ou frigideira grande, aqueça óleo em fogo alto',
          'Frite a carne até dourar, retire e reserve',
          'No mesmo wok, refogue a cebola até ficar translúcida',
          'Adicione cenoura e pimentão, refogue por 2 minutos',
          'Acrescente o repolho e refogue por mais 1 minuto',
          'Retorne a carne ao wok',
          'Adicione o macarrão e misture bem',
          'Despeje os molhos shoyu e yakisoba, misture rapidamente',
          'Finalize com óleo de gergelim',
          'Sirva quente decorado com cebolinha picada'
        ]
      }
    ],
    'Brasileira': [
      {
        name: 'Moqueca de Peixe',
        description: 'Peixe cozido com leite de coco, dendê, pimentões e tomates',
        ingredients: [
          '1kg de peixe (badejo ou robalo) em postas',
          '2 tomates maduros picados',
          '1 pimentão vermelho em tiras',
          '1 pimentão amarelo em tiras',
          '1 cebola grande fatiada',
          '3 dentes de alho amassados',
          '200ml de leite de coco',
          '3 colheres de azeite de dendê',
          'Coentro fresco picado',
          'Suco de 1 limão',
          'Sal e pimenta a gosto'
        ],
        instructions: [
          'Tempere o peixe com limão, sal e pimenta, deixe marinar por 30 minutos',
          'Em uma panela de barro ou panela funda, faça camadas',
          'Primeira camada: metade da cebola, alho, tomate e pimentões',
          'Segunda camada: as postas de peixe',
          'Terceira camada: restante dos legumes',
          'Regue com metade do leite de coco e do azeite de dendê',
          'Tampe e cozinhe em fogo médio por 15 minutos sem mexer',
          'Adicione o restante do leite de coco e dendê',
          'Cozinhe por mais 10 minutos em fogo baixo',
          'Finalize com coentro fresco picado',
          'Sirva com arroz branco e pirão'
        ]
      },
      {
        name: 'Bobó de Camarão',
        description: 'Camarões em creme de mandioca com leite de coco e azeite de dendê',
        ingredients: [
          '500g de camarões médios limpos',
          '1kg de mandioca cozida',
          '200ml de leite de coco',
          '2 colheres de azeite de dendê',
          '1 cebola picada',
          '3 dentes de alho',
          '1 tomate picado',
          '1 pimentão vermelho picado',
          'Coentro e cebolinha',
          'Azeite, sal e pimenta'
        ],
        instructions: [
          'Cozinhe a mandioca até ficar bem macia',
          'Bata a mandioca no liquidificador com leite de coco até formar um creme',
          'Tempere os camarões com sal, pimenta e limão',
          'Em uma panela, refogue cebola e alho no azeite',
          'Adicione tomate e pimentão, refogue por 3 minutos',
          'Acrescente o creme de mandioca e misture bem',
          'Deixe cozinhar em fogo baixo por 10 minutos, mexendo sempre',
          'Adicione o azeite de dendê e misture',
          'Por último, adicione os camarões e cozinhe por 5 minutos',
          'Finalize com coentro e cebolinha picados',
          'Sirva com arroz branco e farofa'
        ]
      }
    ],
    'Mexicana': [
      {
        name: 'Tacos al Pastor',
        description: 'Tortilhas com carne de porco marinada, abacaxi, coentro e cebola',
        ingredients: [
          '500g de carne de porco em tiras finas',
          '2 colheres de páprica',
          '1 colher de cominho',
          '3 dentes de alho',
          'Suco de 2 laranjas',
          '100g de abacaxi em cubos',
          '8 tortilhas de milho',
          '1 cebola roxa picada',
          'Coentro fresco',
          'Limão para servir',
          'Sal e pimenta'
        ],
        instructions: [
          'Misture páprica, cominho, alho, suco de laranja, sal e pimenta',
          'Marine a carne nessa mistura por pelo menos 2 horas',
          'Aqueça uma frigideira ou grelha em fogo alto',
          'Grelhe a carne marinada até ficar dourada e caramelizada',
          'Grelhe o abacaxi até dourar levemente',
          'Aqueça as tortilhas em uma frigideira seca',
          'Monte os tacos: tortilha, carne, abacaxi grelhado',
          'Finalize com cebola roxa, coentro fresco',
          'Sirva com limão para espremer na hora'
        ]
      },
      {
        name: 'Guacamole com Nachos',
        description: 'Abacate amassado com limão, tomate, cebola e chips de milho crocantes',
        ingredients: [
          '3 abacates maduros',
          'Suco de 2 limões',
          '1 tomate picado em cubinhos',
          '1/2 cebola roxa picada',
          '1 pimenta jalapeño picada (opcional)',
          'Coentro fresco picado',
          'Sal e pimenta a gosto',
          'Tortilhas de milho ou nachos prontos'
        ],
        instructions: [
          'Corte os abacates ao meio, retire o caroço',
          'Retire a polpa com uma colher e coloque em uma tigela',
          'Amasse o abacate com um garfo até a consistência desejada',
          'Adicione o suco de limão imediatamente para evitar oxidação',
          'Misture o tomate, cebola, jalapeño e coentro',
          'Tempere com sal e pimenta a gosto',
          'Misture delicadamente todos os ingredientes',
          'Se for fazer nachos caseiros: corte tortilhas em triângulos',
          'Frite os triângulos em óleo quente até ficarem crocantes',
          'Escorra em papel toalha e tempere com sal',
          'Sirva o guacamole imediatamente com os nachos'
        ]
      }
    ],
    'Árabe': [
      {
        name: 'Kafta com Tahine',
        description: 'Espetinhos de carne moída temperada com pasta de gergelim',
        ingredients: [
          '500g de carne moída (patinho ou acém)',
          '1 cebola ralada',
          '2 dentes de alho amassados',
          'Hortelã fresca picada',
          'Salsinha picada',
          '1 colher de chá de cominho',
          'Sal e pimenta',
          'Para o tahine: 4 colheres de pasta de gergelim',
          'Suco de 1 limão',
          '2 dentes de alho',
          'Água gelada'
        ],
        instructions: [
          'Misture a carne moída com cebola, alho, hortelã, salsinha, cominho, sal e pimenta',
          'Amasse bem até formar uma massa homogênea',
          'Modele a carne em formato de salsicha ao redor de espetos',
          'Deixe descansar na geladeira por 30 minutos',
          'Para o tahine: bata a pasta de gergelim com limão e alho',
          'Adicione água gelada aos poucos até obter consistência cremosa',
          'Tempere o tahine com sal a gosto',
          'Grelhe as kaftas em fogo médio-alto por 10-12 minutos',
          'Vire os espetos para dourar todos os lados',
          'Sirva quente com o molho tahine, arroz e salada'
        ]
      },
      {
        name: 'Homus',
        description: 'Pasta cremosa de grão-de-bico com tahine, limão e azeite',
        ingredients: [
          '2 xícaras de grão-de-bico cozido',
          '3 colheres de pasta de tahine',
          'Suco de 2 limões',
          '3 dentes de alho',
          '1/2 xícara de água gelada',
          '3 colheres de azeite extra virgem',
          '1 colher de chá de cominho',
          'Sal a gosto',
          'Páprica e azeite para decorar'
        ],
        instructions: [
          'Se usar grão-de-bico seco, deixe de molho por 12 horas',
          'Cozinhe o grão-de-bico até ficar bem macio (cerca de 1 hora)',
          'Reserve um pouco do líquido do cozimento',
          'No processador, bata o grão-de-bico com alho até formar uma pasta',
          'Adicione tahine, suco de limão, cominho e sal',
          'Bata adicionando água gelada aos poucos até ficar cremoso',
          'Adicione o azeite e bata mais um pouco',
          'Prove e ajuste sal e limão se necessário',
          'Transfira para um prato, faça um buraco no centro',
          'Regue com azeite e polvilhe páprica',
          'Sirva com pão sírio ou vegetais'
        ]
      }
    ],
    'Chinesa': [
      {
        name: 'Frango Xadrez',
        description: 'Frango em cubos salteado com legumes, amendoim e molho agridoce',
        ingredients: [
          '500g de peito de frango em cubos',
          '1 pimentão vermelho em cubos',
          '1 pimentão verde em cubos',
          '1 cebola em cubos',
          '100g de amendoim torrado',
          '3 colheres de molho shoyu',
          '2 colheres de vinagre',
          '2 colheres de açúcar',
          '1 colher de amido de milho',
          '2 dentes de alho',
          'Gengibre ralado',
          'Óleo para fritar'
        ],
        instructions: [
          'Tempere o frango com sal, pimenta e 1 colher de shoyu',
          'Deixe marinar por 15 minutos',
          'Misture shoyu, vinagre, açúcar e amido de milho para o molho',
          'Aqueça óleo em wok ou frigideira grande em fogo alto',
          'Frite o frango até dourar, retire e reserve',
          'No mesmo wok, refogue alho e gengibre',
          'Adicione os pimentões e cebola, refogue por 2 minutos',
          'Retorne o frango ao wok',
          'Despeje o molho e misture rapidamente',
          'Cozinhe até o molho engrossar (cerca de 2 minutos)',
          'Adicione o amendoim e misture',
          'Sirva imediatamente com arroz branco'
        ]
      }
    ],
    'Fast Food': [
      {
        name: 'Hambúrguer Artesanal',
        description: 'Pão brioche, blend de carnes, queijo cheddar, bacon e molhos especiais',
        ingredients: [
          '400g de carne moída (blend de acém e costela)',
          '4 pães brioche',
          '4 fatias de queijo cheddar',
          '8 fatias de bacon',
          'Alface americana',
          '1 tomate fatiado',
          '1 cebola roxa em rodelas',
          'Picles',
          'Maionese caseira',
          'Ketchup artesanal',
          'Mostarda Dijon',
          'Sal e pimenta'
        ],
        instructions: [
          'Divida a carne em 4 porções de 100g cada',
          'Modele hambúrgueres de 1,5cm de espessura',
          'Faça uma leve depressão no centro de cada hambúrguer',
          'Tempere apenas com sal e pimenta',
          'Frite o bacon até ficar crocante, reserve',
          'Em uma frigideira ou chapa bem quente, grelhe os hambúrgueres',
          'Cozinhe por 3-4 minutos de cada lado para ponto médio',
          'Nos últimos 2 minutos, coloque o queijo por cima',
          'Torre levemente os pães na mesma chapa',
          'Monte: pão, maionese, alface, tomate, hambúrguer com queijo',
          'Adicione bacon, cebola, picles e molhos',
          'Finalize com a tampa do pão e sirva imediatamente'
        ]
      }
    ],
    'Vegetariana': [
      {
        name: 'Lasanha de Berinjela',
        description: 'Camadas de berinjela grelhada com molho de tomate e queijo',
        ingredients: [
          '3 berinjelas grandes',
          '500g de molho de tomate caseiro',
          '300g de queijo mussarela',
          '100g de queijo parmesão ralado',
          '1 cebola picada',
          '3 dentes de alho',
          'Manjericão fresco',
          'Azeite, sal e pimenta',
          'Orégano'
        ],
        instructions: [
          'Corte as berinjelas em fatias de 0,5cm no sentido do comprimento',
          'Polvilhe sal nas fatias e deixe descansar por 30 minutos',
          'Enxágue e seque bem as berinjelas',
          'Pincele com azeite e grelhe até ficarem macias',
          'Prepare o molho: refogue cebola e alho no azeite',
          'Adicione o molho de tomate, manjericão, sal e pimenta',
          'Deixe cozinhar por 15 minutos',
          'Em um refratário, faça camadas: molho, berinjela, mussarela',
          'Repita as camadas até terminar os ingredientes',
          'Finalize com parmesão ralado e orégano',
          'Leve ao forno a 180°C por 30 minutos',
          'Deixe descansar 10 minutos antes de servir'
        ]
      }
    ],
    'Frutos do Mar': [
      {
        name: 'Camarão ao Alho e Óleo',
        description: 'Camarões salteados com alho, azeite e vinho branco',
        ingredients: [
          '500g de camarões médios limpos',
          '6 dentes de alho fatiados',
          '100ml de azeite extra virgem',
          '100ml de vinho branco seco',
          'Salsinha fresca picada',
          'Pimenta dedo-de-moça (opcional)',
          'Sal e pimenta-do-reino',
          'Suco de 1 limão'
        ],
        instructions: [
          'Limpe bem os camarões, retire a casca e o fio preto',
          'Tempere com sal, pimenta e limão, deixe marinar por 15 minutos',
          'Em uma frigideira grande, aqueça o azeite em fogo médio',
          'Adicione o alho fatiado e doure levemente (cuidado para não queimar)',
          'Se usar pimenta, adicione junto com o alho',
          'Aumente o fogo para alto',
          'Adicione os camarões e refogue rapidamente',
          'Despeje o vinho branco e deixe reduzir por 2 minutos',
          'Os camarões devem ficar rosados (não cozinhe demais)',
          'Finalize com salsinha fresca picada',
          'Sirva imediatamente com arroz branco ou pão italiano'
        ]
      }
    ],
    'Churrasco': [
      {
        name: 'Picanha na Brasa',
        description: 'Picanha com sal grosso, grelhada no ponto perfeito',
        ingredients: [
          '1,5kg de picanha com capa de gordura',
          'Sal grosso',
          'Alho em pó (opcional)',
          'Pimenta-do-reino moída na hora'
        ],
        instructions: [
          'Retire a picanha da geladeira 1 hora antes de assar',
          'Faça cortes leves na capa de gordura em formato de losangos',
          'Tempere generosamente com sal grosso em todos os lados',
          'Se desejar, adicione alho em pó e pimenta',
          'Prepare a churrasqueira com carvão em brasa média-alta',
          'Coloque a picanha com a gordura para baixo primeiro',
          'Deixe selar por 5-7 minutos até formar uma crosta',
          'Vire e sele o outro lado por mais 5-7 minutos',
          'Continue virando a cada 5 minutos até atingir o ponto desejado',
          'Para mal passada: 15-20 minutos total',
          'Para ao ponto: 25-30 minutos total',
          'Retire da brasa e deixe descansar por 10 minutos',
          'Corte em fatias de 1cm contra as fibras da carne',
          'Sirva com farofa, vinagrete e pão de alho'
        ]
      }
    ]
  }

  const toggleSelection = (
    category: 'foods' | 'places' | 'landscapes' | 'musicGenres',
    value: string,
    isUser1: boolean
  ) => {
    const prefs = isUser1 ? user1Prefs : user2Prefs
    const setPrefs = isUser1 ? setUser1Prefs : setUser2Prefs
    
    const currentArray = prefs[category]
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value]
    
    setPrefs({ ...prefs, [category]: newArray })
  }

  const toggleRecipe = (index: number) => {
    setExpandedRecipes(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  const generatePerfectDate = async () => {
    setIsGenerating(true)
    
    try {
      // Preparar dados para enviar ao N8N
      const webhookData = {
        user1: {
          name: user1Prefs.name,
          foods: user1Prefs.foods,
          places: user1Prefs.places,
          timeOfDay: user1Prefs.timeOfDay,
          landscapes: user1Prefs.landscapes,
          musicGenres: user1Prefs.musicGenres
        },
        user2: {
          name: user2Prefs.name,
          foods: user2Prefs.foods,
          places: user2Prefs.places,
          timeOfDay: user2Prefs.timeOfDay,
          landscapes: user2Prefs.landscapes,
          musicGenres: user2Prefs.musicGenres
        },
        timestamp: new Date().toISOString()
      }

      // Tentar enviar dados para o webhook do N8N com timeout
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 segundos de timeout

      try {
        await fetch('https://pscussel.app.n8n.cloud/webhook-test/TesteAPPDate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(webhookData),
          signal: controller.signal
        })
        clearTimeout(timeoutId)
      } catch (fetchError) {
        clearTimeout(timeoutId)
        console.warn('Webhook N8N não disponível, continuando com geração do date:', fetchError)
        // Continua normalmente mesmo se o webhook falhar
      }

      // Encontrar preferências em comum
      const commonFoods = user1Prefs.foods.filter(food => user2Prefs.foods.includes(food))
      const commonPlaces = user1Prefs.places.filter(place => user2Prefs.places.includes(place))
      const commonLandscapes = user1Prefs.landscapes.filter(landscape => user2Prefs.landscapes.includes(landscape))
      const commonMusicGenres = user1Prefs.musicGenres.filter(genre => user2Prefs.musicGenres.includes(genre))
      
      // Verificar se "Em Casa" foi selecionado por AMBOS os usuários
      const user1AtHome = user1Prefs.places.includes('Em Casa')
      const user2AtHome = user2Prefs.places.includes('Em Casa')
      const isAtHome = user1AtHome && user2AtHome
      
      // Determinar período do dia
      let timePreference = 'qualquer horário'
      if (user1Prefs.timeOfDay === user2Prefs.timeOfDay) {
        timePreference = user1Prefs.timeOfDay === 'day' ? 'durante o dia' : 'à noite'
      } else if (user1Prefs.timeOfDay !== 'both' && user2Prefs.timeOfDay !== 'both') {
        timePreference = 'no final da tarde'
      }

      // Gerar sugestão de date
      const activities: string[] = []
      let recipes: Recipe[] = []
      
      // Gerar URL de busca do Spotify baseada nos gêneros musicais
      let spotifyPlaylist = ''
      let playlistGenres: string[] = []
      
      // Só mostrar playlist se AMBOS selecionaram estilos musicais
      if (user1Prefs.musicGenres.length > 0 && user2Prefs.musicGenres.length > 0) {
        if (commonMusicGenres.length > 0) {
          // Se há gêneros em comum, usar todos os comuns
          playlistGenres = commonMusicGenres
          spotifyPlaylist = generateSpotifySearchUrl(commonMusicGenres)
        } else {
          // Se não há gêneros em comum, combinar os preferidos de cada um
          playlistGenres = [user1Prefs.musicGenres[0], user2Prefs.musicGenres[0]]
          spotifyPlaylist = generateSpotifySearchUrl(playlistGenres)
        }
      }
      
      if (isAtHome) {
        // Date em casa - foco em receitas e atividades caseiras
        activities.push('Preparar uma refeição especial juntos na cozinha')
        activities.push('Decorar a mesa com velas e flores para criar ambiente romântico')
        if (spotifyPlaylist) {
          activities.push('Colocar uma playlist especial no Spotify para embalar o momento')
        }
        activities.push('Assistir um filme ou série favoritos de vocês')
        activities.push('Jogar jogos de tabuleiro ou videogame')
        
        // Gerar receitas baseadas nas comidas favoritas
        const allFoods = [...new Set([...user1Prefs.foods, ...user2Prefs.foods])]
        
        allFoods.forEach(food => {
          if (recipesByFood[food]) {
            // Pegar 1 receita de cada tipo de culinária selecionada
            recipes.push(...recipesByFood[food].slice(0, 1))
          }
        })
        
        // Se tiver comidas em comum, priorizar essas receitas
        if (commonFoods.length > 0) {
          const priorityRecipes: Recipe[] = []
          commonFoods.forEach(food => {
            if (recipesByFood[food]) {
              priorityRecipes.push(...recipesByFood[food].slice(0, 2))
            }
          })
          recipes = [...priorityRecipes, ...recipes.filter(r => !priorityRecipes.includes(r))]
        }
        
        // Limitar a 4 receitas para não ficar muito extenso
        recipes = recipes.slice(0, 4)
        
      } else {
        // Date fora de casa - atividades externas
        if (commonPlaces.length > 0) {
          activities.push(`Visitar ${commonPlaces[0].toLowerCase()}`)
        } else {
          activities.push(`Começar em ${user1Prefs.places[0]?.toLowerCase() || 'um lugar especial'}`)
          activities.push(`Depois ir para ${user2Prefs.places[0]?.toLowerCase() || 'outro lugar incrível'}`)
        }

        // Adicionar refeição baseada em comidas comuns
        if (commonFoods.length > 0) {
          activities.push(`Jantar em um restaurante de comida ${commonFoods[0].toLowerCase()}`)
        } else {
          activities.push(`Experimentar comida ${user1Prefs.foods[0]?.toLowerCase() || 'deliciosa'} e ${user2Prefs.foods[0]?.toLowerCase() || 'especial'}`)
        }

        // Adicionar paisagem
        if (commonLandscapes.length > 0) {
          activities.push(`Apreciar a vista de ${commonLandscapes[0].toLowerCase()}`)
        }
        
        if (spotifyPlaylist) {
          activities.push('Ouvir música juntos durante o trajeto ou no local')
        }
      }

      const suggestion: DateSuggestion = {
        title: `Date Perfeito para ${user1Prefs.name} e ${user2Prefs.name}`,
        description: isAtHome 
          ? `Um encontro aconchegante em casa ${timePreference}, com receitas deliciosas e momentos especiais!`
          : `Um encontro especial ${timePreference}, combinando o melhor das preferências de vocês dois!`,
        activities,
        tips: isAtHome ? [
          'Cozinhem juntos - é uma ótima forma de se conectar',
          'Preparem a casa com antecedência para criar um ambiente acolhedor',
          spotifyPlaylist ? 'Coloquem a playlist sugerida para criar o clima perfeito' : 'Coloquem uma playlist romântica de fundo',
          'Desliguem os celulares e aproveitem o momento a dois',
          'Não se preocupem com perfeição - o importante é se divertir juntos'
        ] : [
          'Leve uma câmera para registrar os momentos especiais',
          'Chegue alguns minutos mais cedo para evitar estresse',
          spotifyPlaylist ? 'Ouçam a playlist sugerida durante o date' : 'Preparem uma playlist para o trajeto',
          'Esteja aberto a novas experiências juntos',
          'Aproveite cada momento e seja você mesmo'
        ],
        recipes: recipes.length > 0 ? recipes : undefined,
        spotifyPlaylist: spotifyPlaylist || undefined,
        playlistGenres: playlistGenres.length > 0 ? playlistGenres : undefined
      }

      setDateSuggestion(suggestion)
      setStep('result')
    } catch (error) {
      console.error('Erro inesperado ao gerar date:', error)
      // Em caso de erro crítico, ainda tenta mostrar algo ao usuário
      alert('Ocorreu um erro ao gerar o date. Por favor, tente novamente.')
    } finally {
      setIsGenerating(false)
    }
  }

  const resetApp = () => {
    setStep('user1')
    setUser1Prefs({
      name: '',
      foods: [],
      places: [],
      timeOfDay: 'both',
      landscapes: [],
      musicGenres: [],
    })
    setUser2Prefs({
      name: '',
      foods: [],
      places: [],
      timeOfDay: 'both',
      landscapes: [],
      musicGenres: [],
    })
    setDateSuggestion(null)
    setExpandedRecipes([])
  }

  const renderPreferenceForm = (isUser1: boolean) => {
    const prefs = isUser1 ? user1Prefs : user2Prefs
    const setPrefs = isUser1 ? setUser1Prefs : setUser2Prefs
    const userNumber = isUser1 ? '1' : '2'
    
    // Verificar se "Em Casa" foi selecionado
    const showMusicGenres = prefs.places.includes('Em Casa')

    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-[#1A1A1A] rounded-3xl shadow-2xl p-8 border border-[#2A2A2A] animate-pulse-card">
          <div className="text-center mb-8">
            <Heart className="w-16 h-16 text-[#F97316] mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-2">
              Pessoa {userNumber}
            </h2>
            <p className="text-[#9CA3AF]">Conte-nos suas preferências para o date perfeito!</p>
          </div>

          <div className="space-y-6">
            {/* Nome */}
            <div>
              <label className="block text-sm font-bold text-white mb-2">
                Seu nome
              </label>
              <input
                type="text"
                value={prefs.name}
                onChange={(e) => setPrefs({ ...prefs, name: e.target.value })}
                placeholder="Digite seu nome"
                className="w-full px-4 py-3 bg-[#0A0A0A] border-2 border-[#2A2A2A] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F97316] text-white placeholder-[#9CA3AF]"
              />
            </div>

            {/* Comidas */}
            <div>
              <label className="block text-sm font-bold text-white mb-3 flex items-center gap-2">
                <Utensils className="w-5 h-5 text-[#F97316]" />
                Tipos de comida favoritos
              </label>
              <div className="flex flex-wrap gap-2">
                {foodOptions.map((food) => (
                  <button
                    key={food}
                    onClick={() => toggleSelection('foods', food, isUser1)}
                    className={`px-4 py-2 rounded-full font-medium transition-all border-2 ${
                      prefs.foods.includes(food)
                        ? 'bg-[#DC2626] text-white border-[#FBBF24] shadow-lg scale-105'
                        : 'bg-[#0A0A0A] text-[#9CA3AF] border-[#2A2A2A] hover:border-[#F97316]'
                    }`}
                  >
                    {food}
                  </button>
                ))}
              </div>
            </div>

            {/* Lugares */}
            <div>
              <label className="block text-sm font-bold text-white mb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#F97316]" />
                Lugares preferidos
              </label>
              <div className="flex flex-wrap gap-2">
                {placeOptions.map((place) => (
                  <button
                    key={place}
                    onClick={() => toggleSelection('places', place, isUser1)}
                    className={`px-4 py-2 rounded-full font-medium transition-all flex items-center gap-2 border-2 ${
                      prefs.places.includes(place)
                        ? 'bg-[#DC2626] text-white border-[#FBBF24] shadow-lg scale-105'
                        : 'bg-[#0A0A0A] text-[#9CA3AF] border-[#2A2A2A] hover:border-[#F97316]'
                    }`}
                  >
                    {place === 'Em Casa' && <Home className="w-4 h-4" />}
                    {place}
                  </button>
                ))}
              </div>
            </div>

            {/* Período do dia */}
            <div>
              <label className="block text-sm font-bold text-white mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#F97316]" />
                Prefere de dia ou de noite?
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setPrefs({ ...prefs, timeOfDay: 'day' })}
                  className={`flex-1 px-6 py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 border-2 ${
                    prefs.timeOfDay === 'day'
                      ? 'bg-[#DC2626] text-white border-[#FBBF24] shadow-lg scale-105'
                      : 'bg-[#0A0A0A] text-[#9CA3AF] border-[#2A2A2A] hover:border-[#F97316]'
                  }`}
                >
                  <Sun className="w-5 h-5" />
                  Dia
                </button>
                <button
                  onClick={() => setPrefs({ ...prefs, timeOfDay: 'night' })}
                  className={`flex-1 px-6 py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 border-2 ${
                    prefs.timeOfDay === 'night'
                      ? 'bg-[#DC2626] text-white border-[#FBBF24] shadow-lg scale-105'
                      : 'bg-[#0A0A0A] text-[#9CA3AF] border-[#2A2A2A] hover:border-[#F97316]'
                  }`}
                >
                  <Moon className="w-5 h-5" />
                  Noite
                </button>
                <button
                  onClick={() => setPrefs({ ...prefs, timeOfDay: 'both' })}
                  className={`flex-1 px-6 py-4 rounded-xl font-medium transition-all border-2 ${
                    prefs.timeOfDay === 'both'
                      ? 'bg-[#DC2626] text-white border-[#FBBF24] shadow-lg scale-105'
                      : 'bg-[#0A0A0A] text-[#9CA3AF] border-[#2A2A2A] hover:border-[#F97316]'
                  }`}
                >
                  Tanto faz
                </button>
              </div>
            </div>

            {/* Paisagens */}
            <div>
              <label className="block text-sm font-bold text-white mb-3 flex items-center gap-2">
                <Mountain className="w-5 h-5 text-[#F97316]" />
                Tipos de paisagem
              </label>
              <div className="flex flex-wrap gap-2">
                {landscapeOptions.map((landscape) => (
                  <button
                    key={landscape}
                    onClick={() => toggleSelection('landscapes', landscape, isUser1)}
                    className={`px-4 py-2 rounded-full font-medium transition-all border-2 ${
                      prefs.landscapes.includes(landscape)
                        ? 'bg-[#DC2626] text-white border-[#FBBF24] shadow-lg scale-105'
                        : 'bg-[#0A0A0A] text-[#9CA3AF] border-[#2A2A2A] hover:border-[#F97316]'
                    }`}
                  >
                    {landscape}
                  </button>
                ))}
              </div>
            </div>

            {/* Estilos Musicais - Só aparece se "Em Casa" foi selecionado */}
            {showMusicGenres && (
              <div className="animate-slideDown">
                <label className="block text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <Music className="w-5 h-5 text-[#F97316]" />
                  Estilos musicais favoritos
                </label>
                <div className="flex flex-wrap gap-2">
                  {musicGenreOptions.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => toggleSelection('musicGenres', genre, isUser1)}
                      className={`px-4 py-2 rounded-full font-medium transition-all border-2 ${
                        prefs.musicGenres.includes(genre)
                          ? 'bg-[#DC2626] text-white border-[#FBBF24] shadow-lg scale-105'
                          : 'bg-[#0A0A0A] text-[#9CA3AF] border-[#2A2A2A] hover:border-[#F97316]'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              if (isUser1) {
                setStep('user2')
              } else {
                generatePerfectDate()
              }
            }}
            disabled={
              !prefs.name || 
              prefs.foods.length === 0 || 
              prefs.places.length === 0 || 
              prefs.landscapes.length === 0 || 
              (showMusicGenres && prefs.musicGenres.length === 0) ||
              isGenerating
            }
            className="w-full mt-8 bg-[#DC2626] border-2 border-[#FBBF24] text-white font-bold py-4 rounded-xl hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Gerando...
              </>
            ) : (
              <>
                {isUser1 ? 'Próxima Pessoa' : 'Gerar Date Perfeito'}
                <Sparkles className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>
    )
  }

  const renderResult = () => {
    if (!dateSuggestion) return null

    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-[#1A1A1A] rounded-3xl shadow-2xl p-8 border border-[#2A2A2A]">
          <div className="text-center mb-8">
            <Sparkles className="w-20 h-20 text-[#F97316] mx-auto mb-4 animate-pulse" />
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#DC2626] to-[#F97316] mb-2">
              {dateSuggestion.title}
            </h2>
            <p className="text-[#9CA3AF] text-lg">{dateSuggestion.description}</p>
          </div>

          {/* Atividades */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Heart className="w-6 h-6 text-[#F97316]" />
              Atividades Sugeridas
            </h3>
            <div className="space-y-3">
              {dateSuggestion.activities.map((activity, index) => (
                <div key={index} className="bg-[#0A0A0A] rounded-xl p-4 border-l-4 border-[#F97316]">
                  <div className="flex items-center gap-3">
                    <span className="bg-[#DC2626] border-2 border-[#FBBF24] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </span>
                    <p className="text-[#9CA3AF] font-medium">{activity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Playlist do Spotify - COM ANIMAÇÃO */}
          {dateSuggestion.spotifyPlaylist && dateSuggestion.playlistGenres && (
            <div className="mb-8 animate-musicFadeIn">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Music className="w-6 h-6 text-[#F97316] animate-pulse" />
                Playlist Especial no Spotify
              </h3>
              <div className="bg-[#0A0A0A] rounded-xl p-6 border border-[#2A2A2A]">
                <p className="text-[#9CA3AF] mb-4 font-medium">
                  Baseado nos estilos musicais de vocês ({dateSuggestion.playlistGenres.join(' e ')}), encontre a playlist perfeita para o date:
                </p>
                <a
                  href={dateSuggestion.spotifyPlaylist}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#DC2626] border-2 border-[#FBBF24] hover:bg-[#B91C1C] text-white font-bold px-6 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl"
                >
                  <Music className="w-6 h-6" />
                  Buscar Playlist no Spotify
                </a>
                <p className="text-[#9CA3AF] text-sm mt-4">
                  💡 Dica: O link abrirá uma busca personalizada no Spotify com playlists românticas dos estilos que vocês curtem. Escolha a que mais combina com vocês!
                </p>
              </div>
            </div>
          )}

          {/* Receitas (apenas se for date em casa) */}
          {dateSuggestion.recipes && dateSuggestion.recipes.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <ChefHat className="w-6 h-6 text-[#F97316]" />
                Receitas Sugeridas
              </h3>
              <div className="bg-[#0A0A0A] rounded-xl p-6 border border-[#2A2A2A]">
                <p className="text-[#9CA3AF] mb-4 font-medium">
                  Baseado nas preferências culinárias de vocês, aqui estão algumas receitas deliciosas para prepararem juntos:
                </p>
                <div className="space-y-4">
                  {dateSuggestion.recipes.map((recipe, index) => (
                    <div key={index} className="bg-[#1A1A1A] rounded-lg shadow-sm border-l-4 border-[#F97316] overflow-hidden">
                      <button
                        onClick={() => toggleRecipe(index)}
                        className="w-full p-4 flex items-center justify-between hover:bg-[#0A0A0A] transition-colors"
                      >
                        <div className="flex items-start gap-3 flex-1 text-left">
                          <ChefHat className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                          <div>
                            <h4 className="font-bold text-white text-lg">{recipe.name}</h4>
                            <p className="text-[#9CA3AF] text-sm mt-1">{recipe.description}</p>
                          </div>
                        </div>
                        {expandedRecipes.includes(index) ? (
                          <ChevronUp className="w-5 h-5 text-[#9CA3AF] flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-[#9CA3AF] flex-shrink-0" />
                        )}
                      </button>
                      
                      {expandedRecipes.includes(index) && (
                        <div className="px-4 pb-4 border-t border-[#2A2A2A]">
                          {/* Ingredientes */}
                          <div className="mt-4">
                            <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                              <span className="text-[#F97316]">📋</span>
                              Ingredientes:
                            </h5>
                            <ul className="space-y-1 ml-6">
                              {recipe.ingredients.map((ingredient, i) => (
                                <li key={i} className="text-[#9CA3AF] text-sm list-disc">
                                  {ingredient}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          {/* Modo de Preparo */}
                          <div className="mt-4">
                            <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                              <span className="text-[#F97316]">👨‍🍳</span>
                              Modo de Preparo:
                            </h5>
                            <ol className="space-y-2">
                              {recipe.instructions.map((instruction, i) => (
                                <li key={i} className="flex gap-3">
                                  <span className="bg-[#DC2626] border-2 border-[#FBBF24] text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">
                                    {i + 1}
                                  </span>
                                  <span className="text-[#9CA3AF] text-sm flex-1 pt-0.5">
                                    {instruction}
                                  </span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Dicas */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#F97316]" />
              Dicas Especiais
            </h3>
            <div className="bg-[#0A0A0A] rounded-xl p-6 border border-[#2A2A2A]">
              <ul className="space-y-3">
                {dateSuggestion.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-[#F97316] text-xl">💡</span>
                    <span className="text-[#9CA3AF]">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link
            href="/download"
            className="w-full bg-[#DC2626] border-2 border-[#FBBF24] text-white font-bold py-4 rounded-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2"
          >
            Baixar MatchFire
            <Flame className="w-5 h-5" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#DC2626] via-[#EA580C] to-[#F97316] relative overflow-hidden">
      {/* Animações de fundo - Emojis flutuantes */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {floatingEmojis.map((emoji) => (
          <div
            key={emoji.id}
            className="absolute text-4xl animate-float-pulse opacity-0"
            style={{
              left: `${emoji.left}%`,
              top: `${emoji.top}%`,
              animationDelay: `${emoji.delay}s`,
              animationDuration: `${emoji.duration}s`,
            }}
          >
            {emoji.emoji}
          </div>
        ))}
      </div>

      {/* Conteúdo principal */}
      <div className="relative z-10">
        {/* Header */}
        <div className="bg-[#0A0A0A]/80 backdrop-blur-sm border-b border-[#2A2A2A]">
          <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/about" className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
              <Flame className="w-8 h-8 text-[#F97316]" />
              <h1 className="text-3xl font-bold text-white">MatchFire</h1>
            </Link>
            
            {/* Botões Saiba mais e Segurança */}
            <div className="flex items-center gap-4 sm:gap-6">
              <Link 
                href="/como-funciona" 
                className="text-white font-bold underline hover:no-underline hover:text-[#F97316] transition-all text-sm sm:text-base"
              >
                Saiba mais
              </Link>
              <Link 
                href="/seguranca" 
                className="text-white font-bold underline hover:no-underline hover:text-[#F97316] transition-all text-sm sm:text-base"
              >
                Segurança
              </Link>
            </div>
          </div>
        </div>

        {/* Progress */}
        {step !== 'result' && (
          <div className="max-w-2xl mx-auto px-4 py-6">
            <div className="flex items-center justify-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold border-2 ${
                step === 'user1' ? 'bg-[#DC2626] text-white border-[#FBBF24]' : 'bg-[#0A0A0A]/50 text-white border-[#2A2A2A]'
              }`}>
                1
              </div>
              <div className="w-24 h-1 bg-[#0A0A0A]/50 rounded-full">
                <div className={`h-full bg-gradient-to-r from-[#DC2626] to-[#F97316] rounded-full transition-all ${
                  step === 'user2' ? 'w-full' : 'w-0'
                }`} />
              </div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold border-2 ${
                step === 'user2' ? 'bg-[#DC2626] text-white border-[#FBBF24]' : 'bg-[#0A0A0A]/50 text-white border-[#2A2A2A]'
              }`}>
                2
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        {step === 'user1' && renderPreferenceForm(true)}
        {step === 'user2' && renderPreferenceForm(false)}
        {step === 'result' && renderResult()}
      </div>

      {/* Estilos CSS para animações */}
      <style jsx>{`
        @keyframes float-pulse {
          0% {
            opacity: 0;
            transform: translateY(0) scale(0.8);
          }
          10% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
            transform: translateY(-30px) scale(1.2);
          }
          90% {
            opacity: 0.6;
          }
          100% {
            opacity: 0;
            transform: translateY(-60px) scale(0.8);
          }
        }

        .animate-float-pulse {
          animation: float-pulse infinite ease-in-out;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideDown {
          animation: slideDown 0.5s ease-out;
        }

        @keyframes pulse-card {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.02);
          }
        }

        .animate-pulse-card {
          animation: pulse-card 3s ease-in-out infinite;
        }

        @keyframes musicFadeIn {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          50% {
            transform: scale(1.02);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animate-musicFadeIn {
          animation: musicFadeIn 0.8s ease-out;
        }
      `}</style>
    </div>
  )
}
