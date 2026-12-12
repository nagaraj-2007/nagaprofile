import { ChevronUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>&copy; {new Date().getFullYear()} Naga Raj. Built with React &amp; Vite.</p>
        <a href="#home" className="back-to-top" aria-label="Back to top">
          <span>Back to top</span>
          <ChevronUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
