import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import Select, { SingleValue } from 'react-select';
import ClipLoader from 'react-spinners/ClipLoader';
import './i18n'; // Ensure this is your initialized i18n instance
import { useLocation } from 'react-router-dom';
import './css/loader.css';

interface LanguageOption {
  value: string;
  label: string;
}

const Translate: React.FC = () => {
  const { i18n } = useTranslation(); // Already initialized

  const [actualLang, setActualLang] = useState<string>(() => localStorage.getItem('selectedLang') || 'en');
  const [languages, setLanguages] = useState<LanguageOption[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const location = useLocation();

  const LIBRETRANSLATE_SERVER = import.meta.env.VITE_LIBRETRANSLATE_SERVER as string;

  useEffect(() => {
    fetchLanguages();

    if (actualLang !== 'en') {
      translatePage(actualLang);
    }
  }, [location]); // Refresh every time the route changes

  // Fetch the list of languages from the API
  const fetchLanguages = async () => {
    try {
      const response = await axios.get(`${LIBRETRANSLATE_SERVER}/languages`);
      const languageOptions = response.data.map((lang: { code: string; name: string }) => ({
        value: lang.code,
        label: `${lang.name} (${lang.code.toUpperCase()})`
      }));
      setLanguages(languageOptions);
      localStorage.setItem('languages', JSON.stringify(languageOptions));
    } catch (error) {
      console.error('Erreur lors de la récupération des langues:', error);
    }
  };

  // Change the language
  const changeLanguage = (selectedLang?: string) => {

    if (!selectedLang) return;

    setActualLang(selectedLang);
    i18n.changeLanguage(selectedLang);
    localStorage.setItem('selectedLang', selectedLang);

    translatePage(selectedLang);
  };

  const translatePage = async (targetLang: string) => {
    setLoading(true);
    if (document.readyState === 'complete') {
  
      const elements = document.body;
      await translateNode(elements, targetLang);
    }
    setLoading(false);
  };

  const translateNode = async (node: HTMLElement, targetLang: string) => {
    const textNodes: Text[] = [];
  
    // Fonction pour collecter les nœuds texte finaux
    const collectTextNodes = (currentNode: Node) => {
      if (currentNode.nodeType === Node.ELEMENT_NODE) {
        const element = currentNode as HTMLElement;
  
        // Ignorer les éléments marqués ou non pertinents
        if (
          element.classList.contains('doNotTraduct') ||
          element.tagName.toUpperCase() === 'SCRIPT' ||
          element.tagName.toUpperCase() === 'NOSCRIPT'
        ) {
          return;
        }
  
        // Parcourir les enfants
        Array.from(currentNode.childNodes).forEach(collectTextNodes);
      } else if (currentNode.nodeType === Node.TEXT_NODE) {
        const textNode = currentNode as Text;
  
        // Ajouter uniquement les nœuds texte non vides
        if (textNode.textContent?.trim()) {
          textNodes.push(textNode);
        }
      }
    };
  
    // Collecter tous les nœuds texte finaux depuis le nœud de départ
    collectTextNodes(node);
  
    // Traduire et appliquer la traduction à chaque nœud texte
    for (const textNode of textNodes) {
      const translatedText = await translateText(textNode.textContent || '', targetLang);
      textNode.textContent = translatedText;
    }
  };
  

  const translateText = async (text: string, targetLang: string): Promise<string> => {
    try {
      const response = await axios.post(`${LIBRETRANSLATE_SERVER}/translate`, {
        q: text,
        source: 'auto',
        target: targetLang,
        format: 'text'
      });
      return response.data.translatedText;
    } catch (error) {
      console.error('Erreur lors de la traduction:', error);
      return text;
    }
  };

  return (
    <>
      {loading && (
        <div className="loader">
          <ClipLoader size={50} color="#123abc" loading={loading} />
          <p className="doNotTraduct loading-text">Translation in progress ... please wait</p>
        </div>
      )}

      <div>
        <Select
          options={languages}
          onChange={(newValue: SingleValue<LanguageOption> | null) => {
            changeLanguage(newValue?.value);
          }}
          defaultValue={{ value: 'en', label: 'English (EN)' }}
          value={languages.find(option => option.value === actualLang)}
          isSearchable
          className="doNotTraduct"
          placeholder="Choose language"
          styles={{
            container: base => ({
              ...base,
              float: 'right',
              width: '80px'
            })
          }}
        />
      </div>
    </>
  );
};

export default Translate;
