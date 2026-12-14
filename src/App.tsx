import React, { useEffect, useState } from 'react';
import { PageRoute } from './data/quickshipData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { RateCalculatorPage } from './pages/RateCalculatorPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DashboardPage } from './pages/DashboardPage';
import { AuthPage } from './pages/AuthPage';
import { PolicyPage } from './pages/PolicyPage';
import { ShopPage } from './pages/ShopPage';

function parseRouteFromPath(pathname: string): PageRoute {
  switch (pathname) {
    case '/services':
      return '/services';
    case '/rate-calculator':
      return '/rate-calculator';
    case '/about':
      return '/about';
    case '/contact':
      return '/contact';
    case '/dashboard':
      return '/dashboard';
    case '/login':
      return '/login';
    case '/signup':
      return '/signup';
    case '/privacy-policy':
      return '/privacy-policy';
    case '/terms-and-conditions':
      return '/terms-and-conditions';
    case '/refund-and-returns-policy':
      return '/refund-and-returns-policy';
    case '/shipping-policy':
      return '/shipping-policy';
    case '/shop':
      return '/shop';
    default:
      return '/';
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    parseRouteFromPath(window.location.pathname)
  );
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [pendingBooking, setPendingBooking] = useState<{
    courier: string;
    rate: number;
    mode: string;
    eta: string;
    paymentMode: 'Prepaid' | 'COD';
    weight: string;
    pickupPin: string;
    deliveryPin: string;
  } | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E0B3B]">
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        loggedInUser={loggedInUser}
      />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/services' && <ServicesPage onNavigate={navigate} />}
        {route === '/rate-calculator' && (
          <RateCalculatorPage
            onNavigate={navigate}
            onBookCourier={(booking) => setPendingBooking(booking)}
          />
        )}
        {route === '/about' && <AboutPage onNavigate={navigate} />}
        {route === '/contact' && <ContactPage onNavigate={navigate} />}
        {route === '/dashboard' && (
          <DashboardPage
            onNavigate={navigate}
            pendingBooking={pendingBooking}
            onClearPendingBooking={() => setPendingBooking(null)}
          />
        )}
        {(route === '/login' || route === '/signup') && (
          <AuthPage
            initialMode={route === '/signup' ? 'signup' : 'login'}
            onNavigate={navigate}
            onAuthSuccess={(name) => setLoggedInUser(name)}
          />
        )}
        {route === '/privacy-policy' && (
          <PolicyPage slug="privacy-policy" onNavigate={navigate} />
        )}
        {route === '/terms-and-conditions' && (
          <PolicyPage slug="terms-and-conditions" onNavigate={navigate} />
        )}
        {route === '/refund-and-returns-policy' && (
          <PolicyPage slug="refund-and-returns-policy" onNavigate={navigate} />
        )}
        {route === '/shipping-policy' && (
          <PolicyPage slug="shipping-policy" onNavigate={navigate} />
        )}
        {route === '/shop' && <ShopPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
