// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE. It is the only one you need to change.
// ─────────────────────────────────────────────────────────────
window.CONFIG = {
  // 1. Firebase console > Project settings > General > Your apps
  //    Leave both empty to try the site in demo mode.
  apiKey: "AIzaSyBFz_2NhEQWS4ZAX5Z1wOjMsSHiVz_Lrk4",
  projectId: "our-travel-memory",

  // 2. The words your guests see
  //    (\n starts a new line, \n\n starts a new paragraph)
  tabTitle: "A little favour",
  sealLetter: "J", // the letter on the envelope's wax seal
  popupTitle: "Hi stranger, this is Josie",
  popupText:
    "We recently got engaged and are heading back to Taiwan to get married. " +
    "If you have a moment, can you please help me capture our trip?\n\n" +
    "P.S. My fiancé doesn't know about this, so please capture us secretly. " +
    "You have 2 chances, and you can send me one or both.\nThank you so much!",
  privacyText: "The pictures you take won't be saved to your camera roll and will only be sent to us. Thank you!!",
  startButton: "Open camera",
  messagePlaceholder: "Write your message here",
  namePlaceholder: "Your name or nickname (optional)",
  sendButton: "Send",
  thanksTitle: "Thank you so much!",
  thanksText: 
    "Your pictures are on their way to me. " +
    "I wish you a beautiful day, safe travels, and a life full of love and happy moments.\n\n" +
    "Love, Josie",

  // 3. How many pictures each person can take: 1 or 2
  shots: 2,

  // 4. Which camera opens first: "environment" (back) or "user" (selfie)
  camera: "environment",
};
