export interface Question {
  id: number;
  passage: string;
  statement: string;
  correctAnswer: 'TRUE' | 'FALSE' | 'NOT GIVEN';
}

export const QUESTIONS: Question[] = [
  {
    id: 21,
    passage: "Honeybees perform a unique figure-eight movement known as the 'waggle dance' to share information with other members of the hive about the direction and distance to patches of flowers yielding nectar and pollen.",
    statement: "Bees use the waggle dance to tell other bees where to find water.",
    correctAnswer: "NOT GIVEN"
  },
  {
    id: 22,
    passage: "The Great Pyramid of Giza, constructed as a tomb for the Pharaoh Khufu, is not only the oldest of the Seven Wonders of the Ancient World but also the only one to remain largely intact today.",
    statement: "The Great Pyramid of Giza was built to serve as a royal tomb.",
    correctAnswer: "TRUE"
  },
  {
    id: 23,
    passage: "While dreams can occur in any stage of sleep, the most vivid and memorable dreaming happens during the Rapid Eye Movement (REM) stage, a period characterized by heightened brain activity.",
    statement: "Dreams only happen during the REM stage of sleep.",
    correctAnswer: "FALSE"
  },
  {
    id: 24,
    passage: "Johannes Gutenberg introduced the mechanical movable type printing press to Europe in the 15th century, though movable type technology had already been invented in China several centuries earlier.",
    statement: "Gutenberg was the very first person in the world to invent movable type technology.",
    correctAnswer: "FALSE"
  },
  {
    id: 25,
    passage: "Flamingos are famously known for their vibrant pink plumage, but they are actually born with dull grey or white feathers. Their color comes from a diet rich in alpha and beta carotenoid pigments found in algae and crustaceans.",
    statement: "Flamingos get their pink color from the food they eat.",
    correctAnswer: "TRUE"
  },
  {
    id: 26,
    passage: "Located in the western Pacific Ocean, the Mariana Trench is the deepest oceanic trench on Earth, reaching a maximum known depth of about 10,984 meters at the Challenger Deep.",
    statement: "The Mariana Trench is situated in the Atlantic Ocean.",
    correctAnswer: "FALSE"
  },
  {
    id: 27,
    passage: "Approximately 10% of the global human population is left-handed. Researchers believe that genetics play a significant role in determining handedness, although environmental factors may also contribute.",
    statement: "Left-handed individuals tend to be more artistic and creative than right-handed individuals.",
    correctAnswer: "NOT GIVEN"
  },
  {
    id: 28,
    passage: "Fingerprints are unique to every individual due to minor variations in the ridge patterns that form during fetal development. Even identical twins, who share the exact same DNA, have completely different fingerprints.",
    statement: "Identical twins have matching fingerprints because they share the same DNA.",
    correctAnswer: "FALSE"
  },
  {
    id: 29,
    passage: "The Colosseum in Rome is an ancient amphitheater that could hold an estimated 50,000 to 80,000 spectators. It was used primarily for gladiatorial contests, animal hunts, and public executions.",
    statement: "The Colosseum was primarily used for staging theatrical plays.",
    correctAnswer: "FALSE"
  },
  {
    id: 30,
    passage: "Unlike most animals, humans are unable to synthesize vitamin C internally due to a genetic mutation. Therefore, it is essential for humans to obtain this vital nutrient through their diet, typically from fruits and vegetables.",
    statement: "The human body can produce its own vitamin C if it is exposed to enough sunlight.",
    correctAnswer: "FALSE"
  },
  {
    id: 31,
    passage: "Saturn is famous for its spectacular ring system, which is composed mostly of ice particles with a smaller amount of rocky debris. However, Jupiter, Uranus, and Neptune also have ring systems, though they are much fainter.",
    statement: "Saturn is the only planet in our solar system that has rings.",
    correctAnswer: "FALSE"
  },
  {
    id: 32,
    passage: "Before it became a sweet, solid treat in Europe, chocolate was consumed by the ancient Aztecs and Mayans as a bitter, frothy liquid mixed with spices or corn puree.",
    statement: "The ancient Aztecs consumed chocolate as a sweet, solid food.",
    correctAnswer: "FALSE"
  },
  {
    id: 33,
    passage: "The adult housefly has a relatively short lifespan, typically living for only 15 to 30 days in the wild. Its short life is dedicated mainly to reproduction and scavenging for food.",
    statement: "Houseflies usually live for about one year in the wild.",
    correctAnswer: "FALSE"
  },
  {
    id: 34,
    passage: "Mount Kilimanjaro is a dormant volcano located in Tanzania. While it is the highest mountain in Africa, Mount Everest in Asia holds the title for the tallest mountain globally.",
    statement: "Mount Kilimanjaro is the tallest mountain in the world.",
    correctAnswer: "FALSE"
  },
  {
    id: 35,
    passage: "Leonardo da Vinci's masterpiece, the Mona Lisa, gained unprecedented international fame after it was famously stolen from the Louvre museum in Paris in 1911 by an Italian handyman.",
    statement: "The Mona Lisa was stolen in the 20th century.",
    correctAnswer: "TRUE"
  },
  {
    id: 36,
    passage: "The cheetah is the fastest land animal, capable of reaching speeds up to 70 miles per hour. However, it can only sustain this incredible speed for short bursts covering distances of about 200 to 300 meters.",
    statement: "A cheetah can maintain its top speed for several miles.",
    correctAnswer: "FALSE"
  },
  {
    id: 37,
    passage: "English is the most widely spoken language worldwide when counting both native and non-native speakers. However, Mandarin Chinese has the highest number of native speakers globally.",
    statement: "English has more native speakers than Mandarin Chinese.",
    correctAnswer: "FALSE"
  },
  {
    id: 38,
    passage: "The prevailing scientific theory regarding the extinction of non-avian dinosaurs is the Alvarez hypothesis, which suggests that a massive asteroid impact approximately 66 million years ago triggered a catastrophic global climate change.",
    statement: "Scientists believe a giant asteroid strike caused the extinction of the dinosaurs.",
    correctAnswer: "TRUE"
  },
  {
    id: 39,
    passage: "Photosynthesis is the process by which green plants use sunlight to synthesize nutrients from carbon dioxide and water. This process generates oxygen as a byproduct, which is released into the atmosphere.",
    statement: "Plants need oxygen from the air in order to carry out photosynthesis.",
    correctAnswer: "FALSE"
  },
  {
    id: 40,
    passage: "Unlike the other Nobel Prizes, which are awarded in Stockholm, Sweden, the Nobel Peace Prize is awarded annually in Oslo, Norway, according to the specific instructions left in Alfred Nobel's will.",
    statement: "Alfred Nobel's will specified that the Peace Prize must be awarded in Norway.",
    correctAnswer: "TRUE"
  }
];
