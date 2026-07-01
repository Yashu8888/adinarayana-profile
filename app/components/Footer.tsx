export default function Footer() {
  return (
    <footer className="border-t border-yellow-500/20 py-8 mt-20">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h3 className="text-xl font-bold text-yellow-400">
          Saladi Adinarayana
        </h3>

        <p className="mt-2 text-gray-400">
          Chief Agency Development Manager
        </p>

        <p className="text-gray-400">
          PNB MetLife India Insurance Co. Ltd.
        </p>

        <div className="w-20 h-px bg-yellow-500/30 mx-auto my-6"></div>

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Saladi Adinarayana. All Rights Reserved.
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Designed & Developed by{" "}
          <span className="text-yellow-400 font-semibold">
            Yashwanth Saladi
          </span>
        </p>

      </div>
    </footer>
  );
}