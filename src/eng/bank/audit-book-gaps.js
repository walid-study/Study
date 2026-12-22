// Priority 2: Student's Book items missing from the first book banks (audit 22-12-2026)
const L = (l, q) => Object.assign({ l }, q);
const P = p => "Student's Book p. " + p;
const U = (n, q) => Object.assign(q, { unv: n });
module.exports = { pri: 2, make: E => [
  L("5b", E.ch("reading", "c2", P("62") + " ex. 1B", "Read the articles quickly (skim) and match the titles with the articles A-C.", "Which title matches article A (the telegram '?' and '!')?", ["Hello from Earth", "Keep it short", "Internet firsts"], 1)),
  L("5b", E.ch("reading", "c2", P("62") + " ex. 1B", "Read the articles quickly (skim) and match the titles with the articles A-C.", "Which title matches article B (messages sent to planet Gliese 581d)?", ["Hello from Earth", "Keep it short", "Internet firsts"], 0)),
  L("5b", E.ch("reading", "c2", P("62") + " ex. 1B", "Read the articles quickly (skim) and match the titles with the articles A-C.", "Which title matches article C (the first email, Skype call and tweet)?", ["Hello from Earth", "Keep it short", "Internet firsts"], 2)),
  L("5c", U("no key in book; answered from the notices", E.wr("reading", "c2", P("64") + " ex. 2D", "Scan the notices, then read carefully and answer the questions.", "Which notice(s) use the exclamation mark to show excitement?", "c (New school play!) and g (School canteen: fresh fruit juices will also be available!)"))),
  L("5c", U("no key in book; answered from the notices", E.wr("reading", "c2", P("64") + " ex. 2D", "Scan the notices, then read carefully and answer the questions.", "Which use(s) it to add force to the statement?", "d (Museum trip: Don't be late!) and e (No mobile phone use in the library!)"))),
  L("5d", U("no key in book", E.wr("reading", "c2", P("66") + " ex. 2B", "Skim the two web pages about voicemail.", "Which of the three links on the first web page takes you to the second web page?", "'listen to your voicemail' (the pink link on the Voicemail Service page)."))),
] };
