const Footer = () => {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 py-10 text-center">

        <h3 className="text-2xl font-bold text-white">
          Swastik Kumar Purohit
        </h3>

        <p className="text-gray-400 mt-2">
          Developer of Smart Shopping Calculator
        </p>

        {/* Email */}
        <div className="mt-4">
<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=swastikpurohit2007@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-400 hover:underline"
>
  📧 swastikpurohit2007@gmail.com
</a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-6 flex-wrap">

          <a
            href="https://github.com/Swastik-purohit-coder"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/swastik777/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition"
          >
            LinkedIn
          </a>

        </div>

        {/* Digital Heroes Button */}
        <div className="mt-8">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            Built for Digital Heroes
          </a>
        </div>

        <p className="text-gray-500 text-sm mt-6">
          © {new Date().getFullYear()} Smart Shopping Calculator. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;