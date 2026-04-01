import React from 'react';
import { Home } from './pages/Home';
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Produccion } from './pages/Produccion';
import { AnalisisDatos } from './pages/AnalisisDatos';
import { Financiero } from './pages/Financiero';
import { AudioVisual } from './pages/AudioVisual';
import { Portafolio } from './pages/Portafolio';
import { FloatingAgent } from './components/FloatingAgent';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/produccion" component={Produccion} />
          <Route path="/analisis-datos" component={AnalisisDatos} />
          <Route path="/financiero" component={Financiero} />
          <Route path="/audiovisual" component={AudioVisual} />
          <Route path="/portafolio" component={Portafolio} />
          <Route>
            <div className="min-h-screen flex items-center justify-center font-mono">404 - Not Found</div>
          </Route>
        </Switch>
        <FloatingAgent />
      </WouterRouter>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
