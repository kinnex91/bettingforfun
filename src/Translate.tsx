import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import Select, { SingleValue } from 'react-select';
import ClipLoader from 'react-spinners/ClipLoader';
import './i18n';
import { useLocation } from 'react-router-dom';
import './css/loader.css';

interface LanguageOption {
  value: string;
  label: string;
}

const Translate: React.FC = () => {
  const { i18n } = useTranslation();

  const [actualLang, setActualLang] = useState<string>(() => localStorage.getItem('selectedLang') || 'en');
  const [languages, setLanguages] = useState<LanguageOption[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const location = useLocation();

  const LIBRETRANSLATE_SERVER = import.meta.env.VITE_LIBRETRANSLATE_SERVER as string || 'https://libretranslate.com';

  useEffect(() => {
    console.log('Fetching languages...');
    fetchLanguages();

    if (actualLang !== 'en') {
      translatePage(actualLang);
    }
  }, [location]);

  useEffect(() => {
    console.log('Languages:', languages);
  }, [languages]);

  const fetchLanguages = async () => {
    try {
      const response = await axios.get(`${LIBRETRANSLATE_SERVER}/languages`);
      if (!response.data || !Array.isArray(response.data)) {
        console.error('Invalid response:', response.data);
        return;
      }

      const languageOptions = response.data.map((lang: { code: string; name: string }) => ({
        value: lang.code,
        label: `${lang.name} (${lang.code.toUpperCase()})`
      }));

      setLanguages(languageOptions);
      localStorage.setItem('languages', JSON.stringify(languageOptions));
    } catch (error) {
      console.error('Error fetching languages:', error);
    }
  };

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
    const collectTextNodes = (currentNode: Node) => {
      if (currentNode.nodeType === Node.ELEMENT_NODE) {
        const element = currentNode as HTMLElement;
        if (
          element.classList.contains('doNotTraduct') ||
          element.tagName.toUpperCase() === 'SCRIPT' ||
          element.tagName.toUpperCase() === 'NOSCRIPT'
        ) {
          return;
        }
        Array.from(currentNode.childNodes).forEach(collectTextNodes);
      } else if (currentNode.nodeType === Node.TEXT_NODE) {
        const textNode = currentNode as Text;
        if (textNode.textContent?.trim()) {
          textNodes.push(textNode);
        }
      }
    };
    collectTextNodes(node);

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
      console.error('Error translating text:', error);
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
          defaultValue={languages.length > 0 ? { value: 'en', label: 'English (EN)' } : undefined}
          value={languages.find(option => option.value === actualLang)}
          isSearchable
          className="doNotTraduct"
          placeholder={languages.length === 0 ? 'No languages available' : 'Choose language'}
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
