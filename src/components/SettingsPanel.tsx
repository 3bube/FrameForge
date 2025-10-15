import React, { useState } from "react";
import { Key, CheckCircle, AlertCircle, Save } from "lucide-react";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface Settings {
  apiProvider: "openai" | "gemini";
  apiKey: string;
  licenseKey: string;
}

export const SettingsPanel: React.FC = () => {
  const [settings, setSettings] = useLocalStorage<Settings>(
    "frameforge-settings",
    {
      apiProvider: "openai",
      apiKey: "",
      licenseKey: "",
    }
  );

  const [showApiKey, setShowApiKey] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [licenseStatus, setLicenseStatus] = useState<
    "valid" | "invalid" | "unchecked"
  >("unchecked");

  const handleSave = () => {
    setIsSaving(true);

    // Simulate save operation
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }, 500);
  };

  const validateLicense = () => {
    // Mock license validation
    setTimeout(() => {
      if (settings.licenseKey.length > 10) {
        setLicenseStatus("valid");
      } else {
        setLicenseStatus("invalid");
      }
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-neutral-900">
      {/* Header */}
      <div className="px-4 py-3 border-b border-neutral-700">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Key className="w-5 h-5 text-blue-400" />
          Settings
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Configure your API keys and license
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {/* API Provider */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">
            AI Provider
          </label>
          <select
            value={settings.apiProvider}
            onChange={(e) =>
              setSettings({
                ...settings,
                apiProvider: e.target.value as "openai" | "gemini",
              })
            }
            className="input"
          >
            <option value="openai">OpenAI (GPT-4o-mini)</option>
            <option value="gemini">Google Gemini (Flash 1.5)</option>
          </select>
          <p className="text-xs text-gray-500">
            Choose your preferred AI model for parsing commands
          </p>
        </div>

        {/* API Key */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">
            API Key (BYOK)
          </label>
          <div className="relative">
            <input
              type={showApiKey ? "text" : "password"}
              value={settings.apiKey}
              onChange={(e) =>
                setSettings({ ...settings, apiKey: e.target.value })
              }
              placeholder="sk-..."
              className="input pr-20"
            />
            <button
              type="button"
              onClick={() => setShowApiKey(!showApiKey)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-blue-400 hover:text-blue-300"
            >
              {showApiKey ? "Hide" : "Show"}
            </button>
          </div>
          <p className="text-xs text-gray-500">
            Bring your own API key. Never stored on our servers.
          </p>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={isSaving}
          className={`btn-primary w-full flex items-center justify-center gap-2 ${
            saveSuccess ? "bg-green-600 hover:bg-green-600" : ""
          }`}
        >
          {isSaving ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Saving...</span>
            </>
          ) : saveSuccess ? (
            <>
              <CheckCircle className="w-4 h-4" />
              <span>Saved!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </>
          )}
        </button>

        <div className="border-t border-neutral-700 pt-6">
          {/* License Key */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-300">
              License Key
            </label>
            <input
              type="text"
              value={settings.licenseKey}
              onChange={(e) =>
                setSettings({ ...settings, licenseKey: e.target.value })
              }
              placeholder="XXXX-XXXX-XXXX-XXXX"
              className="input"
            />
            <p className="text-xs text-gray-500">
              Enter your lifetime license key
            </p>
          </div>

          {/* Validate License */}
          <button
            onClick={validateLicense}
            className="btn-secondary w-full mt-3 flex items-center justify-center gap-2"
          >
            <Key className="w-4 h-4" />
            <span>Validate License</span>
          </button>

          {/* License Status */}
          {licenseStatus !== "unchecked" && (
            <div
              className={`mt-3 p-3 rounded-lg flex items-center gap-2 ${
                licenseStatus === "valid"
                  ? "bg-green-500/10 border border-green-500/30"
                  : "bg-red-500/10 border border-red-500/30"
              }`}
            >
              {licenseStatus === "valid" ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <div>
                    <p className="text-sm text-green-400 font-medium">
                      Valid License
                    </p>
                    <p className="text-xs text-green-300/70">
                      Full features unlocked
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <div>
                    <p className="text-sm text-red-400 font-medium">
                      Invalid License
                    </p>
                    <p className="text-xs text-red-300/70">
                      Please check your key
                    </p>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <h3 className="text-sm font-medium text-blue-400 mb-2">
            💡 Free Tier
          </h3>
          <p className="text-xs text-gray-400">
            You're currently using the free tier with limited AI actions.
            Purchase a lifetime license for unlimited access.
          </p>
          <button className="mt-3 text-xs text-blue-400 hover:text-blue-300 underline">
            Buy Lifetime License ($49)
          </button>
        </div>
      </div>
    </div>
  );
};
