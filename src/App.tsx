import { Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";

// Composant de chargement global aux couleurs de ton site
const GlobalLoader = () => (
  <div className="flex h-screen w-screen items-center justify-center bg-[#0a0a1a]">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-600 border-t-transparent"></div>
  </div>
);

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      {/* Suspense permet d'afficher le GlobalLoader pendant le téléchargement des pages */}
      <Suspense fallback={<GlobalLoader />}>
        <BrowserRouter basename={__BASE_PATH__}>
          <AppRoutes />
        </BrowserRouter>
      </Suspense>
    </I18nextProvider>
  );
}

export default App;