import React from "react";

const Contact = () => {
  return (
    <div id="contact">
      <div className="px-36 py-11 flex flex-row justify-around">
        <div className="flex items-center">
          {/*About*/}
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg dark:shadow-none">
              L
            </div>
            <span className="font-bold text-2xl text-slate-800 dark:text-slate-100 tracking-tight">
              Lecturely.ai
            </span>
          </a>
        </div>
        <div>
          {/*Social Media*/}

          {/*Tools Info*/}
          <ul>
            <h1 className="pb-3 font-bold">Tools</h1>
            <hr className="border-t-2 border-slate-950 dark:border-slate-300" />
            <div className="pt-5 text-gray-500">
              <li>Video Translator</li>
              <li>Audio Translator</li>
              <li>Video to Text</li>
              <li>Audio to Text</li>
            </div>
          </ul>
        </div>
      </div>
      <br />
      <hr className="border-t-2 border-slate-950 dark:border-slate-300" />
      <footer className="p-5 flex justify-center">
        <h1>© 2025 Lecturely AI. All rights reserved.</h1>
      </footer>
    </div>
  );
};

export default Contact;
