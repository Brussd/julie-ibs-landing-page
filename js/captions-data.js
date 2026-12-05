/* Captions for the data licensing video: [start seconds, end seconds, text].
   They live in a script because browsers block a separate caption file when the page
   is opened straight from a computer. The same captions are in assets/video/datasupply.vtt
   (for YouTube, Vimeo and similar). If you correct a caption here, correct it there too. */
(function () {
  "use strict";

  var video = document.querySelector("#video video");
  if (!video || !window.VTTCue) return;

  var CUES = [
    [0.0, 2.64, "Right now, the biggest\ntechnology companies"],
    [2.64, 6.6, "on earth are spending billions\nof dollars on one thing."],
    [7.3, 8.5, "Not chips."],
    [9.1, 10.3, "Not talent."],
    [10.88, 12.08, "Data."],
    [12.16, 14.28, "And there is a very good\nchance that the data"],
    [14.28, 18.8, "they need most is sitting on\nyour company servers right now."],
    [19.64, 20.84, "Here is what happened."],
    [21.12, 24.84, "To get smarter, artificial\nintelligence has to consume data."],
    [24.84, 28.12, "For years, it fed on the public internet."],
    [28.56, 32.1, "Every website, every article,\nevery forum post."],
    [32.64, 34.35, "That well has run dry."],
    [34.88, 38.34, "AI has scraped nearly everything\nthat is publicly available."],
    [38.92, 41.16, "There is almost nothing left."],
    [42.1, 46.2, "So the next frontier of intelligence\nwill not be built on public data."],
    [46.4, 48.8, "It will be built on private data."],
    [49.18, 52.7, "The data that lives inside real\ncompanies all over the world."],
    [52.7, 56.38, "And what the AI labs\nwant is very specific."],
    [56.9, 59.46, "They want to learn how\npeople actually work."],
    [59.86, 62.2, "How decisions get made inside software."],
    [62.58, 64.64, "How a team member handles a customer,"],
    [64.78, 68.4, "solves a problem, or moves\na job from start to finish."],
    [68.88, 71.68, "Your calls, your emails, your tickets,"],
    [71.86, 74.98, "your CRM, your scheduling, your workflows."],
    [75.54, 78.36, "Years of real people doing real work."],
    [78.72, 81.12, "To you, that is just\nhow the business runs."],
    [81.12, 84.3, "To an AI lab, it is training data."],
    [84.6, 86.8, "And they are paying for it."],
    [87.46, 90.08, "If your company has\nmore than 20 employees,"],
    [90.28, 94.82, "at least 3 years of operational data,\nand 5 or more software systems,"],
    [95.04, 98.02, "you are exactly what these\nlabs are looking for."],
    [98.46, 101.36, "In our experience,\nmore than 90% of companies"],
    [101.36, 105.42, "that fit that profile are ones\nthe labs want to transact with."],
    [105.76, 110.46, "Licenses typically range from\n$250,000 to over $2 million."],
    [111.72, 115.5, "Now, you might be thinking,\nI'm not selling my company's data."],
    [115.9, 117.1, "You're not."],
    [117.14, 119.56, "This is a license, not a sale."],
    [119.68, 121.08, "You keep ownership."],
    [121.38, 124.04, "You decide who gets access and for what."],
    [124.6, 127.8, "You might be thinking,\nwhat about my customer's privacy?"],
    [128.16, 130.92, "Raw data is not usable\nto these labs anyway."],
    [131.26, 133.94, "Before anything is licensed,\nit is refined."],
    [134.44, 138.42, "Personal information is anonymized\nthrough redaction and transformation."],
    [138.82, 143.52, "So what is licensed is compliant and\nonly what you are allowed to license."],
    [144.0, 146.9, "And you might be thinking,\nthis sounds complicated."],
    [147.22, 148.32, "It isn't."],
    [148.32, 151.32, "It starts with a simple\ninventory called a manifest."],
    [151.94, 153.14, "Three questions."],
    [153.24, 154.7, "What software do you use?"],
    [154.98, 156.34, "How long have you used it?"],
    [156.52, 159.06, "And roughly, how much data do you have?"],
    [159.26, 160.46, "That's it."],
    [161.02, 163.78, "From there, DataSupply positions your data"],
    [163.78, 167.08, "so it stands out to the\ntop AI labs in the world."],
    [167.42, 171.4, "We bring you multiple offers so\nyou transact at the highest value,"],
    [171.62, 174.1, "not the first price someone\nputs in front of you."],
    [174.42, 176.98, "The lab you choose\nassigns a forward-deployed"],
    [176.98, 180.72, "engineer to handle the anonymization\nand extraction with your team."],
    [180.96, 185.22, "Once you transact, the process is\ntypically complete in four to six weeks."],
    [185.54, 187.42, "There is nothing to pay up front."],
    [187.52, 189.42, "We only get paid when you do."],
    [190.04, 192.18, "But here is the part most owners miss."],
    [192.18, 196.06, "This window will not stay open forever."],
    [196.7, 200.42, "The labs need your data because\nAI cannot yet teach itself."],
    [200.76, 203.96, "The moment AI reaches the point\nwhere it can improve on its own,"],
    [204.04, 207.0, "it will no longer need data\nfrom companies like yours."],
    [207.28, 211.54, "And when that happens, the value of\nyour data drops to almost nothing."],
    [212.48, 214.56, "Right now, there is a land grab."],
    [214.9, 217.02, "Billions of dollars are\nmoving from the largest"],
    [217.02, 219.64, "companies in the world\ninto ordinary businesses."],
    [219.64, 223.16, "In exchange for data those\nbusinesses already own."],
    [223.52, 225.96, "The companies that move early get paid."],
    [226.24, 229.64, "The ones that wait may find\nthe door has already closed."],
    [230.32, 232.08, "So here is your next step."],
    [232.34, 234.04, "Book a short call with our team."],
    [234.28, 237.42, "We will walk through your systems,\ntell you whether your data qualifies,"],
    [237.42, 239.82, "and show you what it could be worth."],
    [239.92, 242.0, "It costs you nothing to find out,"],
    [242.0, 246.02, "but waiting could cost you\neverything your data is worth today."],
    [246.36, 248.9, "Click the button below\nand book your call now."]
  ];

  var track = video.addTextTrack("captions", "English", "en");
  /* off by default; viewers turn them on in the player menu */
  CUES.forEach(function (c) { track.addCue(new VTTCue(c[0], c[1], c[2])); });
  track.mode = "disabled";
})();
