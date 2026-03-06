import React, { useState, useEffect } from 'react';
import { Globe, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../i18n';

export function Settings() {
  const { language: currentLanguage, setLanguage: setGlobalLanguage, t } = useLanguage();
  const [localLanguage, setLocalLanguage] = useState<Language>(currentLanguage);

  useEffect(() => {
    setLocalLanguage(currentLanguage);
  }, [currentLanguage]);

  const handleSave = () => {
    setGlobalLanguage(localLanguage);
    alert(t('languageSaved'));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{t('settingsTitle')}</h1>
        <p className="text-sm text-gray-500 mt-1">{t('settingsDesc')}</p>
      </div>

      <div className="max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-gray-500" />
              {t('languagePrefs')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                {t('selectLanguage')}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div 
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${localLanguage === 'fr' ? 'border-[#E53935] bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
                  onClick={() => setLocalLanguage('fr')}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🇫🇷</span>
                      <span className={`font-medium ${localLanguage === 'fr' ? 'text-[#E53935]' : 'text-gray-900'}`}>Français</span>
                    </div>
                    {localLanguage === 'fr' && (
                      <div className="w-4 h-4 rounded-full bg-[#E53935] border-4 border-red-200"></div>
                    )}
                  </div>
                </div>
                
                <div 
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${localLanguage === 'en' ? 'border-[#E53935] bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
                  onClick={() => setLocalLanguage('en')}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🇬🇧</span>
                      <span className={`font-medium ${localLanguage === 'en' ? 'text-[#E53935]' : 'text-gray-900'}`}>English</span>
                    </div>
                    {localLanguage === 'en' && (
                      <div className="w-4 h-4 rounded-full bg-[#E53935] border-4 border-red-200"></div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />
                {t('saveChanges')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
