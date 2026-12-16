// Year 12 Ethics: 50-question knowledge check (ethical terms, natural law, situation ethics)
// All the quiz CONTENT lives here. To make a new quiz, replace this file only.
// Each question: q = question text, o = the four options A-D, a = correct letter.

const QUIZ = {
  title: "Year 12 Ethics: 50-question knowledge check",
  subtitle: "Ethical terms · Natural law · Situation ethics",
  sections: [
    {
      term: "Ethical terms",
      name: "A. What is ethics?",
      questions: [
        { q: "Ben says: ‘Obviously you should turn the tram. Everyone would.’ Amira asks: ‘But why is it right?’ What is Amira doing that Ben is not?", o: ["Showing that the tram case has no right answer", "Giving a subjective opinion in place of an objective fact", "Asking for the reasons behind a moral belief, which is the work of ethics", "Applying a rule without looking at the consequences"], a: "C" },
        { q: "Natural law and situation ethics are both normative theories. What does that mean?", o: ["They set out how we ought to act and decide what is right", "They describe how most people in a society actually behave", "They examine what moral words such as ‘good’ really mean", "They deal with one practical issue, such as euthanasia"], a: "A" },
        { q: "Which of these is a question in meta-ethics?", o: ["Is it right for a business to pay as little tax as the law allows?", "Should we judge an action by its results or by duty?", "What do we mean when we call an action ‘good’?", "How many people in Britain think that lying is wrong?"], a: "C" },
      ],
    },
    {
      term: "Ethical terms",
      name: "B. Objective and subjective",
      questions: [
        { q: "Which statement treats morality as objective?", o: ["Torture is wrong for me, but it may well be right for you or for others", "Torture is wrong because the society I live in strongly disapproves of it", "Torture is wrong whether or not anyone believes that it is", "Torture is wrong because I find it upsetting"], a: "C" },
        { q: "Which claim would a subjectivist make and an objectivist reject?", o: ["Some acts are wrong even if a whole society approves of them", "Reason can discover moral truths that hold for everyone", "A moral belief can be mistaken, just as a factual belief can", "A moral judgement only reports the view of whoever makes it"], a: "D" },
      ],
    },
    {
      term: "Ethical terms",
      name: "C. Absolutism and relativism",
      questions: [
        { q: "Which of these is an absolutist claim?", o: ["Killing is wrong in most cases, but each case must be judged on its merits", "Whether killing is wrong depends on the culture you live in", "Killing is wrong only when it leads to more harm than good", "Killing an innocent person is always wrong, whatever the situation or outcome"], a: "D" },
        { q: "An absolutist and a relativist both say that lying is usually wrong. Where do they disagree?", o: ["On whether telling lies usually has bad consequences for other people", "On whether morality comes from God", "On whether lying could ever be right in a particular situation", "On whether most people tell lies"], a: "C" },
      ],
    },
    {
      term: "Ethical terms",
      name: "D. Deontological and teleological",
      questions: [
        { q: "What makes an ethical theory teleological?", o: ["It judges an act by the end or outcome it brings about", "It judges an act by whether it follows a duty or a rule", "It is based on belief in God", "It says that right and wrong are a matter of personal opinion"], a: "A" },
        { q: "Which pairing matches the way the two theories are usually classified?", o: ["Natural law is deontological; situation ethics is teleological", "Natural law is teleological; situation ethics is deontological", "Both are deontological, because both are Christian theories", "Both are teleological, because both judge an act only by its results"], a: "A" },
        { q: "Which line of reasoning about the tram and the surgeon is deontological?", o: ["Turn the tram: five deaths are a worse outcome than one", "Kill the one patient: five lives saved is the better result", "Do whatever leads to the most loving outcome for everyone involved", "The surgeon must not kill one patient to save five: the duty not to harm comes first"], a: "D" },
      ],
    },
    {
      term: "Natural law",
      name: "E. Telos: Aristotle and Aquinas",
      questions: [
        { q: "What did Aristotle mean by telos?", o: ["The end or purpose that a thing aims at by its nature", "The rule that a thing has been commanded to follow by its maker", "The pleasure or satisfaction that a thing produces when it is used", "The cause that first brought a thing into being"], a: "A" },
        { q: "For Aristotle, what is eudaimonia?", o: ["Flourishing over a whole life", "A feeling of pleasure or contentment", "Obedience to the laws of the city in which you live", "Life with God after death"], a: "A" },
        { q: "Aristotle’s function argument concludes that the human good is reasoning well. What is its key step?", o: ["Humans were designed by God, so they must obey him", "Most people say they want happiness, so happiness is good", "Reason is what is distinctive about humans, so a good human uses it well", "Humans are animals, so the human good is survival and reproduction"], a: "C" },
        { q: "How does Aquinas develop Aristotle’s idea of telos?", o: ["He says our purpose can be known only from the Bible", "He says God gives each thing its purpose, which reason can work out", "He rejects telos and replaces it with obedience to the rules of the Church", "He says each person chooses their own purpose in life"], a: "B" },
        { q: "An acorn and a knife both have a telos. What is the important difference between them?", o: ["The acorn is a living thing, so it cannot be said to have a purpose at all", "The knife can fail to achieve its purpose, but the acorn cannot", "Only the knife’s purpose can be worked out by reason", "The knife’s purpose comes from its maker; the acorn’s from its own nature"], a: "D" },
      ],
    },
    {
      term: "Natural law",
      name: "F. The four tiers of law",
      questions: [
        { q: "Which of these is an example of divine law?", o: ["The speed limit on a motorway", "The precept to preserve life, known by reason", "God’s plan for the universe, known fully only to him", "The Ten Commandments"], a: "D" },
        { q: "According to Aquinas, what is natural law?", o: ["The laws of physics that govern the natural world", "The part of the eternal law that human reason can grasp", "Whatever behaviour is found among animals", "The laws a society passes for the common good"], a: "B" },
        { q: "In 1963 Martin Luther King broke segregation laws and cited Aquinas in his defence. Which of Aquinas’ ideas supports him?", o: ["Human law is the highest tier, so it must be changed before it is broken", "Divine law tells Christians to obey those in authority", "A human law that conflicts with natural law is ‘a perversion of law’", "Secondary precepts can never be broken"], a: "C" },
        { q: "Which list gives the four tiers in order, from highest to lowest?", o: ["Divine, eternal, natural, human", "Eternal, divine, natural, human", "Eternal, natural, divine, human", "Natural, eternal, divine, human"], a: "B" },
        { q: "Why, for Aquinas, is divine law needed as well as natural law?", o: ["Natural law applies only to people who are Christians", "Revelation guides us where reason alone cannot reach", "Human reason can know nothing at all about right and wrong", "Divine law replaces the primary precepts"], a: "B" },
      ],
    },
    {
      term: "Natural law",
      name: "G. Primary and secondary precepts",
      questions: [
        { q: "Which is Aquinas’ first precept, known through synderesis?", o: ["Good is to be done and pursued, and evil is to be avoided", "Love your neighbour as yourself", "Act so as to produce the greatest happiness", "Never treat a person merely as a means"], a: "A" },
        { q: "Which of these is NOT one of the five primary precepts?", o: ["Pursue pleasure", "Live in an ordered society", "Educate the young", "Worship God"], a: "A" },
        { q: "How do secondary precepts differ from primary precepts?", o: ["They are revealed in scripture, while primary precepts come from reason", "Reason works them out, and they can fail in particular cases", "They matter less, so they can be ignored when they are inconvenient", "They are made by governments, while primary precepts come from God"], a: "B" },
        { q: "Aquinas says goods held in trust should normally be returned, but not if the owner wants them back to fight against his own country. What does this example show?", o: ["Primary precepts can be set aside whenever the most loving outcome demands it", "Secondary precepts usually hold but can fail in some circumstances", "The end always justifies the means", "Promises never have to be kept if keeping them has become inconvenient"], a: "B" },
        { q: "A student cheats in an exam to get the grade she wants. How would Aquinas describe what she is pursuing?", o: ["A real good, because she is using her reason to succeed", "Evil for its own sake, because she knows that cheating is wrong", "A secondary precept, because it applies to her situation", "An apparent good: it looks good but takes her away from her true end"], a: "D" },
      ],
    },
    {
      term: "Natural law",
      name: "H. Double effect and evaluating natural law",
      questions: [
        { q: "A surgeon removes a pregnant woman’s cancerous womb to save her life, and the foetus dies. Why can double effect permit this?", o: ["A good result makes the act right, whatever was intended", "The foetus is not yet a person, so no wrong is done", "The mother has given her consent to the operation", "The death is foreseen, but it is not intended"], a: "D" },
        { q: "A man is pushed off a footbridge so that his body stops a tram and saves five people. Which condition of double effect does this break?", o: ["There must be a proportionately serious reason for allowing the bad effect", "The good effect must not come about by means of the bad effect", "The bad effect must not be foreseen at all by the person who is acting", "The act must save more lives than it costs"], a: "B" },
        { q: "Which of these is a criticism of the doctrine of double effect?", o: ["It forbids every act that has a bad side effect, however good the aim", "It takes no account at all of what a person meant to do", "It can be used only by people who believe in God", "Nobody can see an intention from outside"], a: "D" },
        { q: "‘Humans can reproduce, so they ought to reproduce.’ Which criticism targets this step?", o: ["Secondary precepts can fail in particular cases (Aquinas)", "Intentions cannot be seen from outside by anyone else", "You cannot derive an ‘ought’ from an ‘is’ (Hume)", "Rules pile up and override the person (Fletcher)"], a: "C" },
        { q: "Which strength would a supporter of natural law claim for it?", o: ["It lets each person decide what is the most loving thing in the situation", "It rests on reason, so anyone can work out the primary precepts", "It judges every act by its consequences alone", "It needs no view about human nature or purpose"], a: "B" },
      ],
    },
    {
      term: "Situation ethics",
      name: "I. Fletcher’s three approaches and agape",
      questions: [
        { q: "Why does Fletcher reject legalism?", o: ["Every rule is wrong, so rules should be ignored", "Rules come from the Church and not from the Bible", "Rules pile up to cover every case, until the law matters more than the person", "Rules cannot be worked out by human reason"], a: "C" },
        { q: "In Christian theology, what is antinomianism?", o: ["The view that rules are advice which love may set aside", "The view that people should do whatever makes them happiest", "The view that moral rules apply whatever the situation", "The view that grace frees believers from the moral law"], a: "D" },
        { q: "A situationist and an antinomian both break a rule. What is the difference between them?", o: ["The situationist breaks a rule only when the law of the land allows it", "The antinomian breaks rules out of love; the situationist does so for pleasure", "The situationist respects the rule and breaks it only for love’s sake", "There is no difference: Fletcher treats the two positions as the same"], a: "C" },
        { q: "Which is the best description of agape?", o: ["The warm affection that we feel for our own family and close friends", "Unconditional love that wills the good of the other person", "Romantic love between two people", "A feeling of sympathy for people who are suffering"], a: "B" },
        { q: "Why can agape be commanded when other kinds of love cannot?", o: ["It is an attitude of the will, not a feeling", "It is the strongest feeling, so it is the hardest to resist", "It comes naturally to everyone", "It applies only to people we already care about"], a: "A" },
      ],
    },
    {
      term: "Situation ethics",
      name: "J. The six propositions",
      questions: [
        { q: "‘Only one thing is intrinsically good; namely love.’ What does ‘intrinsically’ mean here?", o: ["Good because of the results it leads to", "Good because God has commanded it", "Good in itself", "Good because most people value it"], a: "C" },
        { q: "Fletcher says that ‘justice is love distributed’. Which example fits this proposition?", o: ["A judge gives every offender the same sentence, whatever the case", "A passer-by feels pity for a stranger in the street", "A doctor with one unit of plasma works out who should receive it", "A soldier obeys an order that he believes is wrong"], a: "C" },
        { q: "‘Only the end justifies the means.’ What does Fletcher say a situationist must weigh?", o: ["The end only: a loving aim makes any act right", "The end, the means, the motive and the foreseeable consequences", "The motive only: a person who means well cannot do wrong", "The rule first, and then whether an exception is allowed"], a: "B" },
        { q: "What does it mean to say that love’s decisions are made ‘situationally, not prescriptively’?", o: ["There is no rule book: love decides each case as it arises", "Every situation has a rule that fits it exactly", "Love follows whatever the majority decide in each case", "Decisions should be made by trained experts and not by individuals"], a: "A" },
        { q: "Mrs Bergmeier, held in a prison camp, became pregnant by a guard so that she would be sent home to her family. What does Fletcher use this case to show?", o: ["That breaking a rule can be the most loving act", "That adultery is wrong whatever good comes of it", "That people in extreme situations cannot be blamed for anything", "That a loving feeling is enough to make an act right"], a: "A" },
      ],
    },
    {
      term: "Situation ethics",
      name: "K. The four working principles and conscience",
      questions: [
        { q: "Which question does pragmatism tell the situationist to ask?", o: ["What is true in theory?", "What will work here?", "What does the rule say?", "What would most people do in this situation?"], a: "B" },
        { q: "Fletcher says situation ethics ‘relativizes the absolute, it does not absolutize the relative’. What does he mean?", o: ["Nothing at all is absolute, and that includes love", "Each person’s opinion is as good as any other", "Rules are absolute, but love changes with the situation", "Rules are relative to love, but love itself is not relative to anything"], a: "D" },
        { q: "A situationist says: ‘I cannot prove that love is the highest good. I start from faith that it is, and reason from there.’ Which working principle is this?", o: ["Pragmatism", "Positivism", "Personalism", "Relativism"], a: "B" },
        { q: "‘Things are to be used; people are to be loved.’ Which of these gets that the wrong way round?", o: ["Breaking a promise in order to save a life", "Giving money to a charity whose work you have never seen", "Buying cheap clothes made by badly treated workers", "Selling a car that you no longer need"], a: "C" },
        { q: "What does Fletcher mean by calling conscience ‘a verb, not a noun’?", o: ["It is the activity of weighing up a decision before we act", "It is an inner voice that speaks when we are about to do wrong", "It is the feeling of guilt that follows when we make a bad decision", "It is the set of rules that our culture has taught us"], a: "A" },
      ],
    },
    {
      term: "Situation ethics",
      name: "L. Evaluating situation ethics",
      questions: [
        { q: "What was William Barclay’s objection to situation ethics?", o: ["It gives people so many rules that they cannot think for themselves", "It takes no interest in the results of an action", "It cares more about laws than about persons", "It trusts people to be wise and loving enough to decide without rules"], a: "D" },
        { q: "John Macquarrie called situation ethics ‘incurably individualist’. What problem does he see?", o: ["It cannot be a shared morality for a whole society", "It gives individuals too little freedom to decide for themselves", "It treats individuals as less important than rules", "It was written only for Christians, so it cannot guide anyone else"], a: "A" },
        { q: "Which text would a critic use to argue that Fletcher’s reading of Jesus is one-sided?", o: ["‘The Sabbath was made for man, not man for the Sabbath’ (Mark 2:27)", "‘If you love me, keep my commandments’ (John 14:15)", "‘Love your neighbour as yourself’ (Mark 12:31)", "‘Love your enemies’ (Matthew 5:44)"], a: "B" },
        { q: "A critic says: ‘Situation ethics is just personal opinion.’ What is Fletcher’s best reply?", o: ["Love is the one absolute: decisions are relative to love, not preference", "Everyone’s opinion is equally valid", "Rules are always wrong, so opinion is all we have", "Most people agree with situation ethics"], a: "A" },
        { q: "How could a defender of natural law answer Fletcher’s charge that it is ‘legalism’?", o: ["Natural law has no rules at all, only love", "The primary precepts change from one situation to the next", "Natural law judges acts only by their consequences", "Secondary precepts are not absolute: they can fail in particular cases"], a: "D" },
      ],
    },
  ],
};
