import { SpeakingTask } from '@/lib/types';

export const speakingTasks: SpeakingTask[] = [
  {
    id: 'speaking-1',
    type: 'independent',
    taskNumber: 1,
    prompt: 'Some people prefer to live in a small town. Others prefer to live in a big city. Which place would you prefer to live in? Use specific reasons and details to support your answer.',
    prepTime: 15,
    responseTime: 45
  },
  {
    id: 'speaking-2',
    type: 'integrated',
    taskNumber: 2,
    prompt: 'The university is planning to implement a new policy. Read the announcement and then listen to two students discussing it. Then explain the man\'s opinion of the policy and the reasons he gives for holding that opinion.',
    readingText: `University Announces New Parking Policy

Effective next semester, the university will implement a new parking permit system. All students who wish to park on campus will be required to purchase a parking permit for $200 per semester. Previously, parking was free for all students. The university administration states that this change is necessary to fund the construction of a new parking garage and to improve campus transportation services. The revenue generated will also be used to expand the campus shuttle bus system and add more bike racks throughout campus.`,
    listeningText: `Male Student: Did you see this announcement about the new parking fees? I can't believe they're going to charge us $200 per semester!

Female Student: Yeah, I saw it. I guess they need the money for the new parking garage.

Male Student: But that's the thing—we don't need a new parking garage! There's plenty of parking available in the lots on the east side of campus. The problem is that everyone wants to park right next to their classes. If people were willing to walk a few extra minutes, there wouldn't be any parking shortage.

Female Student: That's true. I never have trouble finding a spot when I'm willing to park a bit farther away.

Male Student: Exactly. And another thing—they say they'll use the money to expand the shuttle bus system, but the current shuttle system is already underused. I hardly ever see more than a few people on those buses. Instead of charging us for parking, they should be encouraging more people to use the shuttles they already have. Maybe make the routes more convenient or run them more frequently.

Female Student: I see your point. So you think the fee is unnecessary?

Male Student: Absolutely. It's just going to be a financial burden on students who are already struggling with tuition and other expenses. There are better solutions to the parking situation that don't involve charging us more money.`,
    prepTime: 30,
    responseTime: 60
  },
  {
    id: 'speaking-3',
    type: 'integrated',
    taskNumber: 3,
    prompt: 'Using the example from the lecture, explain the concept of cognitive dissonance.',
    readingText: `Cognitive Dissonance

Cognitive dissonance is a psychological phenomenon that occurs when a person holds two or more contradictory beliefs, values, or attitudes simultaneously, or when their behavior conflicts with their beliefs. This inconsistency creates psychological discomfort, which motivates the person to reduce the dissonance by changing their beliefs, attitudes, or behaviors, or by justifying or rationalizing the inconsistency. The theory was first proposed by psychologist Leon Festinger in 1957 and has become one of the most influential theories in social psychology.`,
    listeningText: `Professor: Let me give you a concrete example of cognitive dissonance that many people can relate to. Imagine someone who considers themselves environmentally conscious—they recycle, they're concerned about climate change, and they believe people should reduce their carbon footprint. However, this same person drives a large SUV that gets poor gas mileage.

Now, this creates cognitive dissonance because their behavior—driving a gas-guzzling vehicle—conflicts with their belief that people should minimize their environmental impact. This inconsistency causes psychological discomfort. So how might this person reduce their dissonance?

They have several options. First, they could change their behavior by selling the SUV and buying a more fuel-efficient car or using public transportation. This would align their actions with their beliefs. Second, they could change their beliefs—maybe deciding that individual actions don't really matter much for the environment, or that other factors are more important than fuel efficiency. Third, they could add new cognitions to justify the inconsistency. For example, they might rationalize that they need the SUV for safety reasons, or because they have a large family, or because they live in an area with harsh weather conditions.

Most people, when faced with cognitive dissonance, will take the path of least resistance. Changing behavior can be difficult and expensive—selling a car and buying a new one is a major undertaking. So instead, people often adjust their beliefs or add justifications. They might start emphasizing other environmental actions they take, like recycling or using reusable bags, to offset the guilt about the SUV. This is cognitive dissonance in action—the mind working to reduce the discomfort of inconsistency.`,
    prepTime: 30,
    responseTime: 60
  },
  {
    id: 'speaking-4',
    type: 'integrated',
    taskNumber: 4,
    prompt: 'Using points and examples from the lecture, explain two ways that animals use camouflage to survive.',
    listeningText: `Professor: Today I want to talk about camouflage in the animal kingdom. Camouflage is one of nature's most effective survival strategies, and animals use it in various sophisticated ways.

The first type of camouflage is called background matching, or crypsis. This is when an animal's coloration and patterns blend in with its environment, making it difficult for predators—or prey—to see them. A great example is the Arctic hare. During winter, when the landscape is covered in snow, the Arctic hare's fur is completely white, allowing it to blend seamlessly with its snowy surroundings. This makes it nearly invisible to predators like Arctic foxes and wolves. But here's what's really interesting: when spring comes and the snow melts, the Arctic hare's fur changes to a grayish-brown color that matches the rocky tundra. This seasonal color change, called molting, ensures the hare remains camouflaged year-round.

The second type of camouflage is called disruptive coloration. Instead of blending into the background, animals with disruptive coloration have bold patterns that break up their body outline, making it hard for observers to recognize them as a single object. The zebra is a perfect example. You might think those bold black and white stripes would make zebras easy to spot, but actually, the opposite is true. When zebras are in a group, their stripes create a visual confusion effect. The patterns make it difficult for predators, like lions, to single out an individual zebra from the herd. The stripes blur together, and the predator can't easily determine where one zebra ends and another begins. This confusion can be just enough to give the zebras time to escape. Some researchers also believe the stripes may confuse biting flies, providing an additional survival benefit.

Both of these camouflage strategies—background matching and disruptive coloration—demonstrate how evolution has equipped animals with remarkable adaptations for survival.`,
    prepTime: 20,
    responseTime: 60
  }
];
