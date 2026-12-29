/* All numbers shown in charts and tables on the page live here.
   Source: the iSanketik paper (WACV 2027). The table or figure number is given
   above each block, so a value can be checked against the paper before editing. */
window.ISANKETIK = {

  /* Table 1. hours are approximate; null means the split does not exist */
  tasks: [
    { id:"slr", level:"lexical", name:"Sign language recognition", type:"One-shot classification", train:4924, val:null, test:109, hours:"15" },
    { id:"wpp", level:"lexical", name:"Word presence prediction", type:"Binary classification", train:25432, val:1413, test:1413, hours:"12" },
    { id:"fsd", level:"lexical", name:"Fingerspelling detection", type:"Binary classification", train:11154, val:1394, test:1395, hours:"30" },
    { id:"slt", level:"sentence", name:"Translation, ISL to English", type:"Sequence to sequence", train:233412, val:5653, test:6069, hours:"444" },
    { id:"slt", level:"sentence", name:"Translation, ISL to Hindi", type:"Sequence to sequence", train:40205, val:4251, test:4010, hours:"71" },
    { id:"slg", level:"sentence", name:"Generation, English to ISL", type:"Text to pose", train:233412, val:5653, test:6069, hours:"444" },
    { id:"slg", level:"sentence", name:"Generation, Hindi to ISL", type:"Text to pose", train:40205, val:4251, test:4010, hours:"71" },
    { id:"topic", level:"contextual", name:"Topic modeling", type:"Unsupervised clustering", train:15690, val:null, test:null, hours:"444" },
    { id:"coref", level:"contextual", name:"Co-reference resolution", type:"Pairwise binary classification", train:110932, val:13002, test:13625, hours:"173" },
    { id:"emotion", level:"contextual", name:"Sign emotion recognition", type:"Nine-class classification", train:61980, val:7747, test:7748, hours:"171" },
    { id:"sli", level:"cross", name:"Sign language identification", type:"Eight-class classification", train:329506, val:30383, test:39651, hours:"1,007" }
  ],

  /* Table 2 */
  results: [
    { level:"lexical", id:"slr", task:"Sign language recognition", model:"I3D features, cosine nearest neighbor", scores:[["Top-1","25.69"],["Top-2","32.11"],["Top-5","39.45"]] },
    { level:"lexical", id:"wpp", task:"Word presence prediction", model:"BERT-based Transformer encoder", scores:[["Accuracy","82.38"],["Macro-F1","82.37"]] },
    { level:"lexical", id:"fsd", task:"Fingerspelling detection", model:"BERT-based Transformer encoder", scores:[["Accuracy","79.57"],["Macro-F1","79.50"]] },
    { level:"sentence", id:"slt", task:"Translation, ISL to English", model:"BERT–GPT2 hybrid", scores:[["BLEU-4","4.20"],["SacreBLEU","4.20"],["ROUGE-L","19.39"]] },
    { level:"sentence", id:"slt", task:"Translation, ISL to Hindi", model:"BERT–GPT2 hybrid", scores:[["BLEU-4","1.53"],["SacreBLEU","1.52"],["ROUGE-L","7.40"]] },
    { level:"sentence", id:"slg", task:"Generation, English to ISL", model:"VAE + DiT, rectified flow", scores:[["MPJPE ↓","0.469"],["DTW ↓","3.64"]] },
    { level:"sentence", id:"slg", task:"Generation, Hindi to ISL", model:"VAE + DiT, rectified flow", scores:[["MPJPE ↓","0.53"],["DTW ↓","4.94"]] },
    { level:"contextual", id:"topic", task:"Topic modeling", model:"MoCo v2 pose encoder + BERTopic", scores:[["Silhouette","0.515"],["Spearman ρ","0.250"]] },
    { level:"contextual", id:"coref", task:"Co-reference resolution", model:"BERT-based Transformer encoder", scores:[["Accuracy","66.16"],["Macro-F1","66.16"]] },
    { level:"contextual", id:"emotion", task:"Sign emotion recognition", model:"BERT-based Transformer encoder", scores:[["Accuracy","57.34"],["Macro-F1","38.31"]] },
    { level:"cross", id:"sli", task:"Sign language identification", model:"Transformer encoder", scores:[["Accuracy","97.94"],["Macro-F1","97.36"]] }
  ],

  /* Table 3 */
  datasets: [
    ["iSanketik (combined)","2026","Indian, with English and Hindi","515+",515,"281k","47,089",">25",1],
    ["iSanketik-English","2026","Indian, with English","444+",444,"233k","42,941",">20",1],
    ["iSanketik-Hindi","2026","Indian, with Hindi","71+",71,"48k","3,095",">10",1],
    ["iSign","2024","Indian, with English","252",252,"100k","31,563","–"],
    ["ISLTranslate","2023","Indian, with English","–",0,"31k","11,000","–"],
    ["BBC-Oxford (BOBSL)","2021","British","1,467",1467,"–","2,281","39"],
    ["OpenASL","2022","American","288",288,"98k","33,549",">200"],
    ["How2Sign","2021","American","79",79,"35k","15,686","9"],
    ["SIGNUM","2010","German","55.3",55.3,"33k","450","25"],
    ["KETI","2018","Korean","28",28,"14k","419","14"],
    ["LSA-T","2022","Argentine","21.78",21.78,"14k","14,239","103"],
    ["GSL","2020","Greek","9.51",9.51,"10k","310","7"]
  ],

  /* Table 11 */
  oov: [["Validation","iSign",10.29],["Validation","iSanketik-English",7.34],["Test","iSign",10.91],["Test","iSanketik-English",8.25]],

  /* Table 17; source corpora from Supplementary B.4 */
  signLanguages: [
    { code:"ISL", name:"Indian Sign Language", train:90070, val:4792, test:5355, total:100217, source:"iSign", note:"Uses the original iSign splits. This is the largest class in the identification task." },
    { code:"BSL", name:"British Sign Language", train:72155, val:7220, test:12000, total:91375, source:"BOBSL", note:"350 randomly selected training videos with a fixed seed, plus the original 250 test and 32 validation videos, clipped by subtitle time. BOBSL media is not redistributed; request it from its maintainers." },
    { code:"CSL", name:"Chinese Sign Language", train:60190, val:8484, test:7977, total:76651, source:"CSL-News", note:"A partial subset of 76,651 videos from the CSL-News corpus." },
    { code:"VGT", name:"Flemish Sign Language", train:28878, val:3525, test:3781, total:36184, source:"Content4All news corpus", note:"Broadcast footage cut into 10-second segments aligned to subtitles." },
    { code:"ASL", name:"American Sign Language", train:30859, val:1527, test:1969, total:34355, source:"How2Sign", note:"The full How2Sign dataset with its provided splits." },
    { code:"DSGS", name:"Swiss German Sign Language", train:21611, val:2665, test:2718, total:26994, source:"Content4All news corpus", note:"Prepared the same way as the Flemish portion." },
    { code:"DGS", name:"German Sign Language", train:17143, val:1170, test:1451, total:19764, source:"RWTH-PHOENIX-Weather 2014 and 2014T", note:"Official splits. Videos are rebuilt from the original frame sequences, and multi-signer sequences are excluded." },
    { code:"SSL", name:"Saudi Sign Language", train:8600, val:1000, test:4400, total:14000, source:"Isharah-1000", note:"Recorded by signers on smartphones in unconstrained settings. This is the smallest class." }
  ],

  /* Table 24 */
  translation: [
    ["iSign","Validation","19.97","10.32","6.67","4.74","4.75","17.92"],
    ["iSign","Test","19.32","9.35","5.60","3.66","3.66","17.25"],
    ["iSanketik-English","Validation","21.03","10.87","6.66","4.31","4.33","19.50"],
    ["iSanketik-English","Test","21.04","10.75","6.52","4.20","4.20","19.39"],
    ["iSanketik-Hindi","Validation","7.56","5.55","4.79","4.42","4.41","9.66"],
    ["iSanketik-Hindi","Test","5.20","2.91","2.00","1.53","1.52","7.40"]
  ],

  /* Table 25 */
  examples: [
    ["The Maharashtra State Government has now set up a committee.","The Maharashtra government has set up a committee."],
    ["The Supreme Court has ordered special courts to be set up in districts all over India.","The Supreme Court has ordered the special courts to set up a committee."],
    ["The news went viral on social media.","The video went viral on social media."],
    ["It was held in New Delhi on 3rd March 2019.","The incident occured in New Delhi on 3rd March 2019."],
    ["The girl has an umbrella.","I have an umbrella."],
    ["This is the lesson 7.","This is the lesson 7."]
  ],

  /* Table 26 */
  generation: [["iSign","0.529","3.79"],["iSanketik-English","0.469","3.64"],["iSanketik-Hindi","0.53","4.94"]],

  /* Table 16, totals */
  emotions: [["Neutral",43293],["Happy",7450],["Sad",6782],["Frustrated",5747],["Angry",4024],["Fear",3183],["Shock",2701],["Surprise",2170],["Excited",2125]],

  /* Table 29 groups with document counts summed from Table 28 */
  topicGroups: [["Indian news and current affairs",5523,"12 topics"],["General knowledge and mixed",3435,"7 topics"],["Deaf community and sign language",1838,"5 topics"],["Mathematics and science education",1598,"4 topics"],["Not assigned to a topic",3296,"left as noise"]],

  /* Table 28 */
  topics: [["News Events",1034],["General Knowledge",794],["Israel-Hamas & Indian Crime",718],["Children’s Measurement Activities",577],["General Information",590],["Indian Politics & Social Issues",555],["Current Events & Concepts",580],["Deaf Community & Sign Language",549],["Assorted Knowledge",498],["Indian News Briefs",450],["Indian Politics and Law",423],["India-US Relations & Science",393],["Indian Current Events",419],["Maharashtra & Social Issues",413],["Indian General Knowledge",363],["Mathematics & Social Empowerment",360],["Science & Electricity",390],["General Knowledge Updates",333],["General News and Concepts",344],["Deaf Interpreter Content",305],["Mathematics & Geometry",271],["Informative Texts",296],["High-Profile Criminal Cases",292],["Deaf Athlete & Education Policy",310],["Ecology and Social Affairs",268],["News and Events",307],["Current Affairs",281],["Sign Language & Space Exploration",281]],

  /* Tables 20, 22, 31, 33, 34 */
  classification: [
    ["Word presence prediction","82.87","82.87","82.38","82.37"],
    ["Fingerspelling detection","77.76","77.57","79.57","79.50"],
    ["Co-reference resolution","67.35","67.35","66.16","66.16"],
    ["Sign emotion recognition","58.37","40.26","57.34","38.31"],
    ["Sign language identification","98.96","98.80","97.94","97.36"]
  ],

  /* Test-set confusion counts: Figures 18 and 17. Rows are true labels. */
  confusion: {
    sli: { labels:["ISL","ASL","CSL","DGS","DSGS","VGT","BSL","SSL"], rows:[
      [5277,16,8,6,1,2,31,1],[118,1803,0,2,0,1,44,0],[3,0,7968,0,0,0,3,1],[2,2,3,1444,0,0,0,0],
      [7,0,0,0,2691,18,0,0],[8,0,1,0,49,3720,2,1],[110,77,3,2,3,7,11779,3],[79,8,14,0,109,21,75,4094]] },
    emotion: { labels:["Neutral","Happy","Sad","Frustrated","Angry","Fear","Shock","Surprise","Excited"], rows:[
      [3110,261,195,290,130,139,86,84,46],[246,351,32,26,15,22,11,13,22],[141,35,317,71,21,43,41,11,2],
      [163,12,51,219,67,28,16,12,1],[92,18,22,72,158,13,21,8,1],[86,11,33,36,28,96,19,7,3],
      [56,9,34,8,12,18,114,19,0],[73,20,14,23,6,7,21,39,9],[90,46,11,8,3,3,5,7,39]] }
  }
};
