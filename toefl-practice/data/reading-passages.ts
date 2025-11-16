import { ReadingPassage } from '@/lib/types';

export const readingPassages: ReadingPassage[] = [
  {
    id: 'passage-1',
    title: 'The Cambrian Explosion',
    content: `The Cambrian Explosion, which occurred approximately 541 million years ago, represents one of the most significant events in the history of life on Earth. During a relatively brief period of geological time—roughly 13 to 25 million years—an unprecedented diversification of life forms occurred, with most major animal phyla appearing in the fossil record for the first time. This rapid evolutionary radiation has puzzled scientists for decades, as it seems to contradict the gradual pace of evolution proposed by Charles Darwin.

Prior to the Cambrian period, life on Earth consisted primarily of simple, single-celled organisms and some basic multicellular forms. The fossil record from the Precambrian era shows limited diversity, with most organisms lacking hard body parts that could be easily preserved. However, at the beginning of the Cambrian period, the situation changed dramatically. Suddenly, the fossil record reveals a remarkable variety of complex organisms with mineralized shells, exoskeletons, and other hard structures. These include arthropods, mollusks, echinoderms, and early chordates—the ancestors of vertebrates.

Several hypotheses have been proposed to explain this sudden burst of evolutionary innovation. One prominent theory suggests that a significant increase in atmospheric oxygen levels during the late Precambrian period provided the necessary energy for the development of larger, more complex organisms. Oxygen is essential for the metabolic processes that support active lifestyles and the construction of hard body parts. As oxygen levels rose, organisms could grow larger and develop more sophisticated body plans.

Another explanation focuses on the evolution of predation as a driving force behind the Cambrian Explosion. The development of predatory behavior would have created intense selective pressure, favoring organisms with protective shells, better mobility, and enhanced sensory capabilities. This "arms race" between predators and prey could have accelerated the pace of evolutionary change, leading to the rapid diversification observed in the fossil record. The appearance of eyes and other complex sensory organs during this period supports this hypothesis, as these adaptations would have been particularly advantageous in a world where predation was becoming increasingly common.

Genetic and developmental factors may also have played a crucial role. The evolution of Hox genes—master regulatory genes that control body plan development—may have provided the genetic toolkit necessary for building diverse body forms. Small changes in these regulatory genes can produce dramatic alterations in body structure, potentially explaining how such diverse forms could evolve in a relatively short time. Additionally, the evolution of developmental flexibility may have allowed organisms to experiment with new body plans more readily.

Environmental changes during the late Precambrian and early Cambrian periods may have created new ecological opportunities. The breakup of the supercontinent Rodinia led to the formation of extensive shallow seas, providing new habitats for marine organisms. Changes in ocean chemistry, including increased calcium availability, may have facilitated the evolution of mineralized skeletons. These environmental factors, combined with biological innovations, created conditions favorable for rapid evolutionary diversification.

The Cambrian Explosion had profound and lasting effects on the history of life. The basic body plans established during this period have persisted for over 500 million years, with subsequent evolution largely representing variations on these fundamental themes. Understanding this pivotal event continues to be a major focus of paleontological and evolutionary research, as it provides insights into the mechanisms of evolutionary change and the factors that promote biological diversity.`,
    questions: [
      {
        id: 'q1-1',
        type: 'multiple-choice',
        question: 'According to paragraph 1, what is true about the Cambrian Explosion?',
        options: [
          'It occurred gradually over hundreds of millions of years',
          'It resulted in the appearance of most major animal groups',
          'It was predicted by Charles Darwin\'s theory of evolution',
          'It primarily affected single-celled organisms'
        ],
        correctAnswer: 'It resulted in the appearance of most major animal groups',
        points: 1
      },
      {
        id: 'q1-2',
        type: 'multiple-choice',
        question: 'The word "unprecedented" in paragraph 1 is closest in meaning to',
        options: [
          'Unexpected',
          'Unparalleled',
          'Unfortunate',
          'Uncontrolled'
        ],
        correctAnswer: 'Unparalleled',
        points: 1
      },
      {
        id: 'q1-3',
        type: 'multiple-choice',
        question: 'Why does the author mention "mineralized shells, exoskeletons, and other hard structures" in paragraph 2?',
        options: [
          'To explain why Precambrian fossils are rare',
          'To illustrate the types of complex features that appeared during the Cambrian',
          'To argue that soft-bodied organisms did not exist before the Cambrian',
          'To demonstrate that all Cambrian organisms had similar body structures'
        ],
        correctAnswer: 'To illustrate the types of complex features that appeared during the Cambrian',
        points: 1
      },
      {
        id: 'q1-4',
        type: 'multiple-choice',
        question: 'According to paragraph 3, increased oxygen levels contributed to the Cambrian Explosion by',
        options: [
          'Allowing organisms to develop hard body parts',
          'Eliminating competition among species',
          'Reducing the number of predators',
          'Simplifying metabolic processes'
        ],
        correctAnswer: 'Allowing organisms to develop hard body parts',
        points: 1
      },
      {
        id: 'q1-5',
        type: 'inference',
        question: 'What can be inferred from paragraph 4 about the relationship between predation and evolution?',
        options: [
          'Predation slowed down the rate of evolutionary change',
          'The evolution of sensory organs preceded the development of predatory behavior',
          'Competition between predators and prey drove rapid evolutionary adaptations',
          'Predation was not a significant factor in the Cambrian Explosion'
        ],
        correctAnswer: 'Competition between predators and prey drove rapid evolutionary adaptations',
        points: 1
      },
      {
        id: 'q1-6',
        type: 'multiple-choice',
        question: 'The word "pivotal" in paragraph 7 is closest in meaning to',
        options: [
          'Controversial',
          'Crucial',
          'Mysterious',
          'Ancient'
        ],
        correctAnswer: 'Crucial',
        points: 1
      },
      {
        id: 'q1-7',
        type: 'multiple-choice',
        question: 'According to paragraph 5, Hox genes are significant because they',
        options: [
          'Control the development of body structures',
          'Increase the rate of genetic mutations',
          'Protect organisms from predators',
          'Regulate oxygen consumption'
        ],
        correctAnswer: 'Control the development of body structures',
        points: 1
      },
      {
        id: 'q1-8',
        type: 'multiple-choice',
        question: 'Which of the following is NOT mentioned in paragraph 6 as an environmental change that may have contributed to the Cambrian Explosion?',
        options: [
          'The breakup of a supercontinent',
          'The formation of shallow seas',
          'Changes in ocean chemistry',
          'A decrease in global temperatures'
        ],
        correctAnswer: 'A decrease in global temperatures',
        points: 1
      },
      {
        id: 'q1-9',
        type: 'insert-text',
        question: 'Look at the four squares [■] that indicate where the following sentence could be added to paragraph 4: "This evolutionary pressure would have been particularly intense in marine environments where visibility was improving." Where would the sentence best fit?',
        options: [
          'After the first sentence',
          'After the second sentence',
          'After the third sentence',
          'After the fourth sentence'
        ],
        correctAnswer: 'After the third sentence',
        points: 1
      },
      {
        id: 'q1-10',
        type: 'summary',
        question: 'Select THREE answer choices that express the most important ideas in the passage.',
        options: [
          'The Cambrian Explosion was a period of rapid evolutionary diversification that occurred about 541 million years ago',
          'Increased oxygen levels, predation, and genetic innovations are among the factors that may have caused the Cambrian Explosion',
          'All organisms that existed before the Cambrian period were single-celled',
          'The body plans established during the Cambrian period have remained largely unchanged for over 500 million years',
          'Charles Darwin was the first scientist to discover evidence of the Cambrian Explosion',
          'Environmental changes such as the breakup of continents created new habitats that supported diversification'
        ],
        correctAnswer: [
          'The Cambrian Explosion was a period of rapid evolutionary diversification that occurred about 541 million years ago',
          'Increased oxygen levels, predation, and genetic innovations are among the factors that may have caused the Cambrian Explosion',
          'Environmental changes such as the breakup of continents created new habitats that supported diversification'
        ],
        points: 2
      }
    ]
  },
  {
    id: 'passage-2',
    title: 'Urban Heat Islands',
    content: `Urban heat islands (UHIs) are metropolitan areas that experience significantly higher temperatures than their surrounding rural regions. This phenomenon, which has become increasingly pronounced as cities have grown larger and more densely populated, poses serious challenges for urban planning, public health, and environmental sustainability. The temperature difference between urban and rural areas can be as much as 5 to 7 degrees Celsius during the day and even more dramatic at night, when the difference can exceed 10 degrees Celsius.

The primary cause of urban heat islands is the modification of land surfaces in cities. Natural landscapes, such as forests and grasslands, are replaced with materials like concrete, asphalt, and metal, which have very different thermal properties. These urban materials absorb and retain heat much more effectively than natural surfaces. During the day, they soak up solar radiation, and at night, they slowly release this stored heat, keeping urban areas warm long after the sun has set. In contrast, vegetation and soil in rural areas absorb less heat and cool down more quickly through evapotranspiration—the process by which plants release water vapor into the atmosphere.

The geometry of cities also contributes to the heat island effect. Tall buildings and narrow streets create "urban canyons" that trap heat and reduce air circulation. These structures absorb solar radiation from multiple angles and re-radiate it, creating a greenhouse-like effect. Additionally, the lack of vegetation in many urban areas means there is less shade and less cooling through evapotranspiration. Trees and plants not only provide shade but also cool the air through the process of transpiration, where water evaporates from leaf surfaces.

Human activities in cities generate additional heat that exacerbates the urban heat island effect. Air conditioning systems, vehicles, industrial processes, and even human metabolism all produce waste heat that is released into the urban environment. This anthropogenic heat can be substantial, particularly in densely populated areas with high energy consumption. During summer months, the use of air conditioning creates a feedback loop: as temperatures rise, more air conditioning is used, which generates more waste heat, further increasing temperatures.

The consequences of urban heat islands are far-reaching and multifaceted. Elevated temperatures increase energy consumption for cooling, leading to higher electricity bills and greater strain on power grids. During heat waves, this increased demand can lead to power outages, which are particularly dangerous when they prevent the operation of air conditioning systems. The health impacts are also significant, as extreme heat can cause heat exhaustion, heat stroke, and exacerbate existing medical conditions. Vulnerable populations, including the elderly, children, and those with chronic illnesses, are at greatest risk.

Urban heat islands also have environmental implications. Higher temperatures can increase the formation of ground-level ozone, a harmful air pollutant that can cause respiratory problems. Warmer urban waters—from storm runoff heated by hot pavement—can stress aquatic ecosystems when they enter streams and rivers. Additionally, the increased energy consumption associated with cooling urban areas leads to higher greenhouse gas emissions, contributing to global climate change.

Various strategies have been developed to mitigate urban heat islands. Green infrastructure, such as parks, green roofs, and street trees, can significantly reduce urban temperatures by providing shade and cooling through evapotranspiration. Cool roofs and pavements, which are designed to reflect more sunlight and absorb less heat than conventional materials, can also help. Some cities have implemented policies requiring new buildings to incorporate these features. Urban planning strategies, such as increasing building spacing to improve air circulation and orienting streets to maximize shade, can also be effective.

The challenge of addressing urban heat islands requires coordinated efforts from city planners, architects, policymakers, and residents. As climate change continues to increase global temperatures, the importance of mitigating urban heat islands will only grow. Cities that successfully implement cooling strategies will not only improve the quality of life for their residents but also reduce their environmental impact and increase their resilience to climate change.`,
    questions: [
      {
        id: 'q2-1',
        type: 'multiple-choice',
        question: 'What is the main purpose of the passage?',
        options: [
          'To compare urban and rural temperature patterns',
          'To explain the causes and effects of urban heat islands',
          'To argue for the elimination of cities',
          'To describe the history of urban development'
        ],
        correctAnswer: 'To explain the causes and effects of urban heat islands',
        points: 1
      },
      {
        id: 'q2-2',
        type: 'multiple-choice',
        question: 'According to paragraph 2, urban materials contribute to heat islands because they',
        options: [
          'Reflect more sunlight than natural surfaces',
          'Are more expensive than natural materials',
          'Absorb and retain heat more effectively than natural surfaces',
          'Prevent the growth of vegetation'
        ],
        correctAnswer: 'Absorb and retain heat more effectively than natural surfaces',
        points: 1
      },
      {
        id: 'q2-3',
        type: 'multiple-choice',
        question: 'The word "exacerbates" in paragraph 4 is closest in meaning to',
        options: [
          'Worsens',
          'Explains',
          'Measures',
          'Prevents'
        ],
        correctAnswer: 'Worsens',
        points: 1
      },
      {
        id: 'q2-4',
        type: 'multiple-choice',
        question: 'According to paragraph 3, "urban canyons" are created by',
        options: [
          'Natural geological formations',
          'The arrangement of tall buildings and narrow streets',
          'Underground transportation systems',
          'Rivers flowing through cities'
        ],
        correctAnswer: 'The arrangement of tall buildings and narrow streets',
        points: 1
      },
      {
        id: 'q2-5',
        type: 'multiple-choice',
        question: 'Why does the author mention "air conditioning systems" in paragraph 4?',
        options: [
          'To suggest that air conditioning is the only solution to urban heat',
          'To illustrate how human activities generate additional heat in cities',
          'To argue that air conditioning should be banned in cities',
          'To explain how air conditioning reduces urban temperatures'
        ],
        correctAnswer: 'To illustrate how human activities generate additional heat in cities',
        points: 1
      },
      {
        id: 'q2-6',
        type: 'inference',
        question: 'What can be inferred from paragraph 5 about heat waves in urban areas?',
        options: [
          'They only affect people who work outdoors',
          'They can create dangerous situations when power systems fail',
          'They are less severe than heat waves in rural areas',
          'They have no impact on energy consumption'
        ],
        correctAnswer: 'They can create dangerous situations when power systems fail',
        points: 1
      },
      {
        id: 'q2-7',
        type: 'multiple-choice',
        question: 'According to paragraph 6, warmer urban waters can',
        options: [
          'Improve the quality of drinking water',
          'Increase fish populations in rivers',
          'Harm aquatic ecosystems',
          'Reduce air pollution'
        ],
        correctAnswer: 'Harm aquatic ecosystems',
        points: 1
      },
      {
        id: 'q2-8',
        type: 'multiple-choice',
        question: 'Which of the following is mentioned in paragraph 7 as a strategy to reduce urban heat islands?',
        options: [
          'Reducing the population of cities',
          'Installing cool roofs and pavements',
          'Eliminating all vehicles from urban areas',
          'Building taller skyscrapers'
        ],
        correctAnswer: 'Installing cool roofs and pavements',
        points: 1
      },
      {
        id: 'q2-9',
        type: 'multiple-choice',
        question: 'The word "resilience" in paragraph 8 is closest in meaning to',
        options: [
          'Resistance',
          'Response',
          'Ability to recover',
          'Awareness'
        ],
        correctAnswer: 'Ability to recover',
        points: 1
      },
      {
        id: 'q2-10',
        type: 'summary',
        question: 'Select THREE answer choices that express the most important ideas in the passage.',
        options: [
          'Urban heat islands occur when cities become significantly warmer than surrounding rural areas',
          'The replacement of natural surfaces with heat-absorbing materials is a primary cause of urban heat islands',
          'All cities experience the same temperature increase regardless of their size',
          'Urban heat islands have serious consequences for energy consumption, public health, and the environment',
          'Air conditioning is the only effective way to combat urban heat islands',
          'Green infrastructure and cool materials are among the strategies being used to mitigate urban heat islands'
        ],
        correctAnswer: [
          'Urban heat islands occur when cities become significantly warmer than surrounding rural areas',
          'Urban heat islands have serious consequences for energy consumption, public health, and the environment',
          'Green infrastructure and cool materials are among the strategies being used to mitigate urban heat islands'
        ],
        points: 2
      }
    ]
  }
];
