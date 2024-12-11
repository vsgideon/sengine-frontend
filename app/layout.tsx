import 'simplebar-react/dist/simplebar.min.css';
import './scss/app.scss';

export const metadata = {
  title: 'Sengine',
  description: 'Sengine - WAX Block Producer Scanner',
};


import ThemeProvider from './theme-provider';

export default function RootLayout({ children }) {
  return (
    <>
      <html lang="en" className="scroll-smooth">
        <body className="font-inter  custom-tippy wax-app">
          <ThemeProvider>{children}</ThemeProvider>
        </body>
      </html>
    </>
  );
}
