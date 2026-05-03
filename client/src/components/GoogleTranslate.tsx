import { useEffect, useRef } from "react";

const languageList = [
  "en", "es", "fr", "de", "it", "pt", "zh-CN", "ar", "hi"
];

const GoogleTranslate = () => {
  const scriptRef = useRef<HTMLScriptElement | null>(null);

  useEffect(() => {
    const loadGoogleTranslate = () => {
      if (!(window.google?.translate?.TranslateElement)) {
        setTimeout(loadGoogleTranslate, 100);
        return;
      }

      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: languageList.join(","),
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
        },
        "google_translate_element"
      );
    };

    if (!scriptRef.current) {
      const script = document.createElement("script");
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);

      window.googleTranslateElementInit = loadGoogleTranslate;
      scriptRef.current = script;
    } else {
      loadGoogleTranslate();
    }

    return () => {
      if (scriptRef.current) {
        document.body.removeChild(scriptRef.current);
      }
    };
  }, []);

  return <div id="google_translate_element"></div>;
};

export default GoogleTranslate;
