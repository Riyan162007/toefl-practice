import { ListeningContent } from '@/lib/types';

export const listeningContent: ListeningContent[] = [
  {
    id: 'listening-1',
    type: 'conversation',
    title: 'Student and Academic Advisor',
    audioText: `Student: Hi, Professor Martinez. Thanks for meeting with me. I wanted to talk about my course schedule for next semester.

Advisor: Of course, Sarah. Have a seat. What's on your mind?

Student: Well, I'm trying to decide between taking Advanced Statistics or Research Methods. I need one of them for my psychology major, but I'm not sure which one would be better for me.

Advisor: That's a good question. Both courses are valuable, but they serve different purposes. Advanced Statistics focuses more on the mathematical and computational aspects of data analysis. You'll learn about complex statistical tests, regression analysis, and how to use statistical software. Research Methods, on the other hand, is more about the overall process of conducting research—designing studies, collecting data, and interpreting results.

Student: I see. I have to admit, I'm not the strongest in math. I did okay in the introductory statistics course, but I found some of the concepts challenging.

Advisor: That's important to consider. Advanced Statistics does require a solid mathematical foundation. If you struggled with the intro course, you might find it quite demanding. However, Research Methods still involves some statistics, but it's more applied and less theoretical. You'll still need to understand statistical concepts, but the focus is on using them in real research contexts.

Student: That sounds more manageable. But I'm also thinking about graduate school. Would one course be better preparation than the other?

Advisor: Excellent question. If you're planning to pursue a PhD and conduct your own research, both courses would be beneficial. However, Research Methods might give you a broader skill set initially. You'll learn about different research designs, ethical considerations, and how to write research proposals. These are all crucial skills for graduate school. You can always take Advanced Statistics later, either as an elective or in graduate school itself.

Student: That makes sense. One more thing—I heard that Professor Chen teaches Research Methods, and everyone says she's really good.

Advisor: Yes, Dr. Chen is an excellent instructor. She has a lot of practical research experience and brings real-world examples into her teaching. That's another point in favor of Research Methods. A good instructor can make a significant difference in how much you learn and enjoy a course.

Student: Okay, I think I'm leaning toward Research Methods now. When should I register?

Advisor: Registration opens next Monday. I'd recommend signing up early because Dr. Chen's sections tend to fill up quickly. Also, make sure you've completed the prerequisite—Introduction to Psychology Research.

Student: Yes, I took that last year. Thanks so much for your help, Professor Martinez. This really clarified things for me.

Advisor: You're welcome, Sarah. Feel free to come back if you have any other questions. Good luck with your registration!`,
    duration: 180,
    questions: [
      {
        id: 'l1-q1',
        type: 'multiple-choice',
        question: 'Why does the student visit the advisor?',
        options: [
          'To drop a course she is currently taking',
          'To get help choosing between two courses',
          'To complain about a difficult professor',
          'To change her major'
        ],
        correctAnswer: 'To get help choosing between two courses',
        points: 1
      },
      {
        id: 'l1-q2',
        type: 'multiple-choice',
        question: 'According to the advisor, what is the main focus of Advanced Statistics?',
        options: [
          'Designing research studies',
          'Mathematical and computational data analysis',
          'Ethical considerations in research',
          'Writing research proposals'
        ],
        correctAnswer: 'Mathematical and computational data analysis',
        points: 1
      },
      {
        id: 'l1-q3',
        type: 'multiple-choice',
        question: 'What does the student imply about her mathematical abilities?',
        options: [
          'She excels at mathematics',
          'She has never taken a statistics course',
          'She finds mathematical concepts somewhat difficult',
          'She plans to major in mathematics'
        ],
        correctAnswer: 'She finds mathematical concepts somewhat difficult',
        points: 1
      },
      {
        id: 'l1-q4',
        type: 'multiple-choice',
        question: 'Why does the advisor recommend Research Methods for the student?',
        options: [
          'It is easier than Advanced Statistics',
          'It provides a broader skill set for graduate school preparation',
          'It does not involve any statistics',
          'It is only offered once a year'
        ],
        correctAnswer: 'It provides a broader skill set for graduate school preparation',
        points: 1
      },
      {
        id: 'l1-q5',
        type: 'multiple-choice',
        question: 'What does the advisor say about Professor Chen?',
        options: [
          'She is new to the university',
          'She only teaches Advanced Statistics',
          'She is an excellent instructor with practical experience',
          'She has limited availability for student meetings'
        ],
        correctAnswer: 'She is an excellent instructor with practical experience',
        points: 1
      },
      {
        id: 'l1-q6',
        type: 'multiple-choice',
        question: 'What does the advisor suggest the student do?',
        options: [
          'Wait until next year to take the course',
          'Register early because the course fills up quickly',
          'Take both courses simultaneously',
          'Meet with Professor Chen before registering'
        ],
        correctAnswer: 'Register early because the course fills up quickly',
        points: 1
      }
    ]
  },
  {
    id: 'listening-2',
    type: 'lecture',
    title: 'Biology Lecture: Symbiotic Relationships',
    audioText: `Professor: Good morning, everyone. Today we're going to discuss symbiotic relationships in nature. Now, I know we touched on this briefly last week, but today we're going to dive deeper into the different types of symbiosis and look at some fascinating examples.

So, let's start with the basics. Symbiosis refers to a close, long-term interaction between two different species. The word comes from Greek—"sym" meaning together and "biosis" meaning living. There are three main types of symbiotic relationships: mutualism, commensalism, and parasitism. Each type is characterized by how the relationship affects the organisms involved.

Let's begin with mutualism, which is probably the most positive type of symbiosis. In mutualistic relationships, both species benefit from the interaction. A classic example is the relationship between bees and flowering plants. Bees collect nectar and pollen from flowers for food. In the process, they transfer pollen from one flower to another, enabling the plants to reproduce. Both species benefit—the bees get food, and the plants get pollinated. It's a win-win situation.

Another remarkable example of mutualism involves cleaner fish and their clients. Cleaner fish, like the cleaner wrasse, set up what we call "cleaning stations" on coral reefs. Larger fish visit these stations and allow the cleaner fish to remove parasites, dead skin, and debris from their bodies, even from inside their mouths! The cleaner fish get a meal, and the larger fish get cleaned and stay healthy. What's particularly interesting is that this relationship is so important that the larger fish, which could easily eat the cleaner fish, don't. They recognize the value of the service being provided.

Now, let's move on to commensalism. In commensal relationships, one species benefits while the other is neither helped nor harmed. Think of it as a neutral relationship for one party. A good example is the relationship between cattle egrets and livestock. These birds follow cattle, horses, or other large animals and feed on the insects that are stirred up as the animals move through grass. The birds benefit by getting an easy meal, but the livestock are unaffected—they neither benefit nor suffer from the birds' presence.

Another example of commensalism is remoras and sharks. Remoras are fish that have a modified dorsal fin that acts like a suction cup. They attach themselves to sharks and get free transportation and access to food scraps from the shark's meals. The shark isn't harmed by this arrangement, though it doesn't really benefit either. The remora is just along for the ride.

Finally, we have parasitism, which is the type of symbiosis where one organism benefits at the expense of another. The parasite benefits while the host is harmed. Parasites can be external, like ticks and lice, or internal, like tapeworms and malaria parasites. Unlike predators, which typically kill their prey quickly, parasites usually keep their hosts alive for extended periods because they depend on the host for survival.

One particularly interesting example of parasitism is the relationship between cuckoo birds and other bird species. Cuckoos practice what's called brood parasitism. The female cuckoo lays her eggs in the nests of other bird species. When the cuckoo chick hatches, it often pushes the host's eggs or chicks out of the nest. The host parents then raise the cuckoo chick as their own, investing time and energy in feeding a chick that isn't even their offspring. The cuckoo benefits, but the host birds lose their own reproductive opportunity for that season.

It's important to note that these categories aren't always clear-cut. Some relationships can shift between types depending on environmental conditions or the specific circumstances. For example, some relationships that appear commensal might actually have subtle benefits or costs that we haven't detected yet. As we learn more about these interactions, we sometimes need to reclassify them.

Understanding symbiotic relationships is crucial for ecology because these interactions shape communities and ecosystems. They influence population dynamics, evolution, and even the distribution of species. Many symbiotic relationships are so ancient and so important that the species involved can no longer survive without each other. We call this coevolution—where two species evolve together, each adapting to changes in the other.

So, as you can see, symbiosis is far more than just organisms living together. It's a complex web of interactions that has profound implications for how life on Earth functions. Next week, we'll look at some specific case studies of symbiotic relationships that have been disrupted by human activity and what that means for conservation efforts.`,
    duration: 300,
    questions: [
      {
        id: 'l2-q1',
        type: 'multiple-choice',
        question: 'What is the main topic of the lecture?',
        options: [
          'The evolution of flowering plants',
          'Different types of symbiotic relationships in nature',
          'How parasites harm their hosts',
          'The behavior of cleaner fish'
        ],
        correctAnswer: 'Different types of symbiotic relationships in nature',
        points: 1
      },
      {
        id: 'l2-q2',
        type: 'multiple-choice',
        question: 'According to the professor, what characterizes a mutualistic relationship?',
        options: [
          'One species benefits while the other is unaffected',
          'Both species benefit from the interaction',
          'One species benefits at the expense of the other',
          'Both species are harmed by the interaction'
        ],
        correctAnswer: 'Both species benefit from the interaction',
        points: 1
      },
      {
        id: 'l2-q3',
        type: 'multiple-choice',
        question: 'Why does the professor mention cleaner fish?',
        options: [
          'To illustrate a parasitic relationship',
          'To show an example of commensalism',
          'To provide an example of mutualism',
          'To explain how fish communicate'
        ],
        correctAnswer: 'To provide an example of mutualism',
        points: 1
      },
      {
        id: 'l2-q4',
        type: 'multiple-choice',
        question: 'What is true about commensal relationships?',
        options: [
          'Both organisms are harmed',
          'One organism benefits and the other is harmed',
          'One organism benefits and the other is unaffected',
          'Both organisms benefit equally'
        ],
        correctAnswer: 'One organism benefits and the other is unaffected',
        points: 1
      },
      {
        id: 'l2-q5',
        type: 'multiple-choice',
        question: 'How do parasites differ from predators according to the lecture?',
        options: [
          'Parasites kill their hosts immediately',
          'Parasites typically keep their hosts alive for extended periods',
          'Parasites are always larger than their hosts',
          'Parasites only live outside their hosts'
        ],
        correctAnswer: 'Parasites typically keep their hosts alive for extended periods',
        points: 1
      },
      {
        id: 'l2-q6',
        type: 'multiple-choice',
        question: 'What does the professor say about the classification of symbiotic relationships?',
        options: [
          'The categories are always clear and never change',
          'All relationships are mutualistic',
          'Some relationships can shift between types or be reclassified',
          'Scientists have identified all possible symbiotic relationships'
        ],
        correctAnswer: 'Some relationships can shift between types or be reclassified',
        points: 1
      }
    ]
  }
];
