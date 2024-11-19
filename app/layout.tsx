import 'react-toastify/dist/ReactToastify.css';
import 'simplebar-react/dist/simplebar.min.css';
import 'flatpickr/dist/themes/light.css';
import 'react-svg-map/lib/index.css';
import 'leaflet/dist/leaflet.css';
import './scss/app.scss';

export const metadata = {
  title: 'Wax Scanner',
  description: 'WAX - Scanner.',
};


import ThemeProvider from './theme-provider';
import { NetworkProvider } from '@/contexts/NetworkContext';

export default function RootLayout({ children }) {
  return (
    <>
      <html lang="en" className="scroll-smooth">
        <body className="font-inter  custom-tippy wax-app">
          <NetworkProvider>
            <ThemeProvider>{children}</ThemeProvider>
          </NetworkProvider>
        </body>
      </html>
    </>
  );
}
