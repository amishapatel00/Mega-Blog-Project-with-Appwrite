function Logo({ width = "100px" }) {
  return (
    <div style={{ width }} className="flex items-center gap-2 font-bold text-xl text-gray-900">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-7 h-7 text-blue-600 shrink-0"
      >
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
      </svg>
      <span>MegaBlog</span>
    </div>
  );
}

export default Logo;
