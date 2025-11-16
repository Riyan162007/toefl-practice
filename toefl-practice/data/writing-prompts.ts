import { WritingTask } from '@/lib/types';

export const writingTasks: WritingTask[] = [
  {
    id: 'writing-1',
    type: 'integrated',
    prompt: 'Summarize the points made in the lecture, being sure to explain how they cast doubt on the specific points made in the reading passage.',
    readingText: `The Voynich Manuscript, a mysterious medieval document written in an unknown script, has puzzled scholars for centuries. Many researchers believe the manuscript is a genuine medieval text containing valuable information, possibly about herbal medicine, astronomy, or alchemy. There are several compelling reasons to believe the manuscript is authentic and meaningful.

First, radiocarbon dating of the manuscript's vellum (animal skin pages) indicates that it was created in the early 15th century, during the medieval period. This scientific evidence confirms that the manuscript is genuinely old, not a modern forgery. The materials and construction methods used are consistent with other medieval manuscripts from that era.

Second, statistical analysis of the text reveals patterns that are similar to natural languages. The manuscript shows appropriate word length distribution, and certain "words" appear more frequently than others, just as common words like "the" and "and" appear frequently in English. These linguistic patterns suggest that the text represents a real language or code, not random gibberish.

Third, the manuscript contains hundreds of detailed illustrations of plants, astronomical diagrams, and human figures. Many of these illustrations appear to depict real plants and astronomical phenomena, suggesting that the manuscript's creator had genuine knowledge to convey. The level of detail and consistency in the illustrations indicates serious scholarly work, not a hoax.`,
    listeningText: `Professor: While the reading presents some interesting points about the Voynich Manuscript, there are significant reasons to be skeptical about whether it contains any real information.

Let's start with the radiocarbon dating. Yes, the vellum is from the 15th century, but that doesn't prove the text itself is meaningful. Someone could have taken blank medieval vellum—which was sometimes reused or left over—and created a hoax on genuinely old material. The age of the vellum tells us when the animal skin was prepared, not necessarily when the text was written or whether it means anything.

As for the statistical patterns, this argument is less convincing than it might seem. Modern researchers have shown that it's actually quite easy to create meaningless text that mimics the statistical properties of natural language. There are even computer programs that can generate random text with realistic-looking word frequency distributions. Furthermore, the Voynich Manuscript's patterns, while superficially similar to language, lack many deeper linguistic structures that all real languages possess. For example, there's no clear evidence of grammar or syntax. The patterns might just be the result of a clever system for generating plausible-looking nonsense.

Finally, regarding the illustrations, many of the plants in the manuscript don't match any known species. Botanists have tried for years to identify them, and while a few might resemble real plants, most appear to be fantastical or imaginary. The astronomical diagrams are also problematic—they don't correspond to actual astronomical observations or theories from the medieval period. Rather than demonstrating genuine knowledge, the illustrations might simply be decorative elements designed to make the hoax more convincing. After all, if you wanted to create a mysterious-looking manuscript, you'd probably include elaborate drawings to make it seem more authentic.

In conclusion, while the Voynich Manuscript is certainly old and intriguing, the evidence doesn't necessarily support the idea that it contains real information. It could very well be an elaborate hoax created centuries ago.`,
    timeLimit: 20,
    minWords: 150
  },
  {
    id: 'writing-2',
    type: 'independent',
    prompt: 'Do you agree or disagree with the following statement? "The best way to travel is in a group led by a tour guide." Use specific reasons and examples to support your answer.',
    timeLimit: 30,
    minWords: 300
  }
];
