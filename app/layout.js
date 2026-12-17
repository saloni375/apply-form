import './globals.css';

export const metadata = {
  title: 'Application form prototype',
  description: 'Prototype: a step-by-step job application form',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
