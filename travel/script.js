function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    {
      pageLanguage: "ja",
      includedLanguages: "ja,en,ko",
      layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
      autoDisplay: false
    },
    "google_translate_element"
  );
}
