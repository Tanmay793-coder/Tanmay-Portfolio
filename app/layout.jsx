import './globals.css';

export const metadata = {
  title: 'Pios - Digital Twin Command Center',
  description: 'Production-ready digital twin for meetings, email and autonomous workflows.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
