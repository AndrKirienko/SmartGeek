export default function SiteFooter() {
  return (
    <footer className="relative bg-gray-900 text-gray-400 py-10 overflow-hidden">
      <div className="relative container mx-auto px-4 text-center flex flex-col gap-2">
        <p className="text-sm">Learn. Practice. Grow. — with SmartGeek.</p>
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} SmartGeek
        </p>
      </div>
    </footer>
  );
}
