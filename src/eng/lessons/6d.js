// Lesson 6d: Chef John's Caring Kitchen (Student's Book pp. 78-79)
const S = "Practice from the textbook (pp. 78-79)";
module.exports = {
  title: "6d Food and recipes", unit: "Module 6: Making a difference", pages: "Student's Book pp. 78-79",
  concepts: { c1: "Vocabulary: the menu and food", c2: "Language Functions: ordering food at a restaurant", c3: "Vocabulary: cooking verbs, kitchen items and recipes" },
  cards: [
    { c: "c1", title: "The menu: Chef John's Caring Kitchen",
      body: ["'Make a difference with your meal!' <b>15%</b> of the restaurant's profits go to <b>local charities</b>."],
      table: { head: ["Part of the menu", "Dishes"], rows: [["Starters", "French Onion Soup · Creamy Mushroom Soup · Chicken Wings"], ["Salads", "English Garden (potatoes, onions, green beans, cheese, mayonnaise, mustard, honey) · Caesar (lettuce, chicken, parmesan cheese, olive oil, egg, garlic)"], ["Main Courses", "Roast Chicken / Grilled Steak (with chips or rice) · Pasta with broccoli and cheese · Beef Lasagne · Vegetarian Lasagne"], ["Desserts", "Strawberry Cheesecake · Apple Pie · Chocolate Cake (with ice cream)"], ["Drinks", "Mineral water (sparkling or still) · Tea · Soft drinks · Coffee · Fresh juices · Strawberry lemonade"]] },
      between: "<b>starter</b> = small dish before the main course; <b>dessert</b> = sweet food at the end; <b>vegetarian</b> = someone who doesn't eat meat; <b>today's specials</b> = special dishes of the day.",
      check: { q: "Apple pie is a ______.", o: ["dessert", "starter", "main course", "drink"], a: 0, why: "Sweet food at the end of the meal = dessert." } },
    { c: "c2", title: "Ordering food",
      table: { head: ["Waiter / Waitress", "Customer"], rows: [["Are you ready to order? / Can I take your order?", "Excuse me, I'd like to order. / I'd like…, please."], ["Would you like to order? / And for you?", "Could I have… (instead)? / I'll have…"], ["I'm afraid there isn't any… left.", "I'm not sure what I want. What do you recommend?"], ["Would you like… with that? / Our dishes come with…", "What does that come with? / Have you got…? / Is there any…?"], ["Would you like something to drink / for dessert?", "Does the… have… in it? / Can I have it without…?"], ["Anything else? / Could I get you anything else? / Is that all?", "Yes, please. / No, thank you. / Yes/No, that's all."], ["Very well. / Certainly. / Of course, no problem.", "Could we have the bill, please?"]] },
      between: "'What do you recommend?' → 'Well, I'd say the beef lasagne or the roast chicken.' 'Would you like something for dessert?' → 'No, that's all.' 'Are you ready to order?' → 'I'd like a cheeseburger, please.'",
      check: { q: "A: Would you like something for dessert? B: ______", o: ["No, that's all.", "Can I give you a hand?", "Of course not.", "Take your time."], a: 0, why: "Answering the waiter: No, that's all." } },
    { c: "c3", title: "Cooking verbs, kitchen items and a recipe",
      table: { head: ["Cooking verb", "Example"], rows: [["melt", "melt the butter"], ["fry", "fry the eggs"], ["cut", "cut the vegetables"], ["mix", "mix them together"], ["pour", "pour it over the potatoes"], ["stir", "stir the sauce until it boils"], ["boil", "boil the fruit and sugar"], ["bake", "bake the biscuits and the cake"], ["roast", "roast the chicken"]] },
      body: ["<b>Kitchen items:</b> napkin · fork · spoon · knife · bowl · plate · frying pan · saucepan · oven · baking tray · cake tin.",
        "<b>Strawberry cheesecake</b> — ingredients: strawberries, biscuits, butter, cheese, eggs, sugar.",
        "Instructions: 1. Break the biscuits into pieces. 2. Melt the butter, add it to the biscuits and stir. 3. Press the biscuit mix into the cake tin. 4. Mix the cheese and sugar together. 5. Add the eggs and pour the mixture into the cake tin. 6. Bake the cake for about an hour. 7. Boil the fruit and sugar in a pan. 8. When the cake's ready, add the topping and leave to cool."],
      between: "A <b>recipe</b> has two parts: <b>Ingredients</b> (a list) and <b>Instructions</b> (numbered steps, imperative verbs: Cut…, Mix…, Pour…). <b>napkin</b> = paper or cloth to wipe your mouth. <b>bake sale</b> = selling cakes to raise money.",
      check: { q: "You have to ______ the sauce very well while it's boiling.", o: ["stir", "melt", "cut", "roast"], a: 0, why: "stir the sauce = move it round with a spoon." } }
  ],
  summary: {
    sections: [
      { h: "Menu", list: ["Starters · Salads · Main Courses · Desserts · Drinks · vegetarian dish · today's specials."] },
      { h: "Ordering food", list: ["Waiter: Are you ready to order? / Can I take your order? / Anything else? / Would you like something for dessert?", "Customer: I'd like… / I'll have… / What do you recommend? / Can I have it without…? / That's all. / Could we have the bill, please?"] },
      { h: "Cooking", table: { head: ["Verbs", "Kitchen items"], rows: [["melt · fry · cut · mix · pour · stir · boil · bake · roast", "napkin · fork · spoon · knife · bowl · plate · frying pan · saucepan · oven · baking tray · cake tin"]] } },
      { h: "Recipe", list: ["Ingredients + Instructions (imperatives, numbered steps)."] }
    ],
    between: ["stir a sauce; melt butter/chocolate; roast chicken; bake a cake.", "15% of Chef John's profits go to local charities."]
  },
  drills: E => [
    E.ch("vocab", "c3", S, "Choose the correct answer.", "______ the butter in a pan.", ["Melt", "Roast", "Cut", "Pour"], 0),
    E.ch("vocab", "c3", S, "Choose the correct answer.", "______ the chicken in the oven for an hour.", ["Roast", "Stir", "Melt", "Mix"], 0),
    E.ch("vocab", "c3", S, "Choose the correct answer.", "Use a ______ to cut the meat.", ["knife", "spoon", "napkin", "bowl"], 0),
    E.ch("vocab", "c3", S, "Choose the correct answer.", "______ the milk into the bowl.", ["Pour", "Fry", "Bake", "Roast"], 0),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "French Onion Soup is on the menu as a ______.", ["starter", "dessert", "drink", "salad"], 0),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "My brother doesn't eat meat. He's a ______.", ["vegetarian", "waiter", "chef", "customer"], 0),
    E.ch("lf", "c2", S, "Choose the correct response.", "Waiter: Can I take your order? Customer: ______", ["Yes, I'll have the roast chicken, please.", "Can I give you a hand?", "Take your time.", "No need to panic."], 0),
    E.ch("lf", "c2", S, "Choose the correct response.", "Waiter: Anything else? Customer: ______", ["No, that's all, thank you.", "I'm all ears.", "Let's get a move on.", "Of course not."], 0),
    E.ch("lf", "c2", S, "Choose the correct response.", "Customer: ______ Waiter: Of course. Here you are.", ["Could we have the bill, please?", "Are you ready to order?", "Would you like something to drink?", "Is that all?"], 0)
  ]
};
