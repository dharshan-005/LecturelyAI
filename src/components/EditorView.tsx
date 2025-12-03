import React from 'react';
import { Play, Download, Globe, Edit3 } from 'lucide-react';
import { Subtitle } from '../types';

interface EditorViewProps {
  subtitles: Subtitle[];
  targetLang: string;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onSubtitleChange: (id: number, newText: string) => void;
  onDownload: () => void;
  onNewProject: () => void;
}

export const EditorView: React.FC<EditorViewProps> = ({
  subtitles, targetLang, isDarkMode, toggleTheme, onSubtitleChange, onDownload, onNewProject
}) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col h-screen overflow-hidden transition-colors duration-300">
      
      {/* Editor Navbar */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3 flex justify-between items-center z-10 transition-colors">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">L</div>
          <span className="font-bold text-xl text-slate-800 dark:text-slate-100">Lecturely.ai</span>
          <span className="bg-green-100 dark:bg-indigo-500/10 text-green-700 dark:text-indigo-400 text-xs px-2 py-0.5 rounded-full font-medium ml-2 border dark:border-indigo-500/20">Editor Mode</span>
        </div>
        <div className="flex items-center gap-3">
          {/* Toggle Theme Mini */}
          <button onClick={toggleTheme} className="text-slate-400 hover:text-indigo-500 mr-2">
             {isDarkMode ? "🌙" : "☀️"}
          </button>
          
          <button onClick={onNewProject} className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white">New Project</button>
          <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
          <button 
            onClick={onDownload}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
          >
            <Download className="w-4 h-4" /> Export SRT
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex flex-1 overflow-hidden">
        
        {/* Left: Video Preview */}
        <div className="w-1/2 bg-slate-900 dark:bg-black flex flex-col items-center justify-center relative p-8">
          <div className="w-full aspect-video bg-black dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden relative group border border-slate-700">
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-slate-500 font-medium">Video Preview Placeholder</p>
            </div>
            
            <div className="absolute bottom-10 left-0 right-0 text-center px-10">
              <span className="inline-block bg-black/70 text-white px-4 py-2 rounded text-lg leading-relaxed shadow-lg backdrop-blur-sm">
                {subtitles[0].translated}
              </span>
            </div>

            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center cursor-pointer">
               <button className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white hover:bg-white/40 transition">
                 <Play className="w-8 h-8 fill-current" />
               </button>
            </div>
          </div>
        </div>

        {/* Right: Subtitle Editor */}
        <div className="w-1/2 bg-white dark:bg-slate-900 flex flex-col border-l border-slate-200 dark:border-slate-800 transition-colors">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900">
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Subtitle Tracks</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">English (Original) &rarr; {targetLang}</p>
            </div>
            <div className="flex gap-2">
               <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-lg"><Globe className="w-4 h-4"/></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {subtitles.map((sub) => (
              <div key={sub.id} className="group border border-slate-200 dark:border-slate-700 rounded-xl p-4 hover:border-indigo-300 dark:hover:border-indigo-500 transition bg-white dark:bg-slate-800">
                <div className="flex justify-between items-center mb-3">
                  <span className="bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 text-xs font-mono px-2 py-1 rounded">
                    {sub.start} &rarr; {sub.end}
                  </span>
                  <Edit3 className="w-4 h-4 text-slate-300 dark:text-slate-500 group-hover:text-indigo-400" />
                </div>
                
                <div className="mb-3">
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1 font-medium">Original</p>
                  <div className="text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/50 p-2 rounded text-sm select-none border border-transparent dark:border-slate-700">
                    {sub.original}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400 mb-1 font-medium flex items-center gap-2">
                    {targetLang} <span className="text-[10px] bg-indigo-100 dark:bg-indigo-500/20 px-1.5 rounded text-indigo-700 dark:text-indigo-300">Editable</span>
                  </p>
                  <textarea 
                    className="w-full p-2 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 rounded-lg text-slate-800 dark:text-slate-100 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                    rows={2}
                    value={sub.translated}
                    onChange={(e) => onSubtitleChange(sub.id, e.target.value)}
                  />
                </div>
              </div>
            ))}
            <div className="h-10"></div>
          </div>
        </div>
      </main>
    </div>
  );
};

// import React from 'react';
// import { Play, Download, Globe, Edit3 } from 'lucide-react';
// import { Subtitle } from '../types';

// interface EditorViewProps {
//   subtitles: Subtitle[];
//   targetLang: string;
//   onSubtitleChange: (id: number, newText: string) => void;
//   onDownload: () => void;
//   onNewProject: () => void;
// }

// export const EditorView: React.FC<EditorViewProps> = ({
//   subtitles,
//   targetLang,
//   onSubtitleChange,
//   onDownload,
//   onNewProject
// }) => {
//   return (
//     <div className="min-h-screen bg-slate-50 flex flex-col h-screen overflow-hidden">
//       {/* Editor Navbar */}
//       <header className="bg-white border-b px-6 py-3 flex justify-between items-center z-10">
//         <div className="flex items-center gap-2">
//           <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">L</div>
//           <span className="font-bold text-xl text-slate-800">Lecturely.ai</span>
//           <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium ml-2">Editor Mode</span>
//         </div>
//         <div className="flex items-center gap-3">
//           <button onClick={onNewProject} className="text-sm font-medium text-slate-500 hover:text-slate-800">New Project</button>
//           <div className="h-6 w-px bg-slate-200 mx-2"></div>
//           <button 
//             onClick={onDownload}
//             className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
//           >
//             <Download className="w-4 h-4" /> Export SRT
//           </button>
//         </div>
//       </header>

//       {/* Main Workspace */}
//       <main className="flex flex-1 overflow-hidden">
//         {/* Left: Video Preview */}
//         <div className="w-1/2 bg-slate-900 flex flex-col items-center justify-center relative p-8">
//           <div className="w-full aspect-video bg-black rounded-xl shadow-2xl overflow-hidden relative group">
//             <div className="absolute inset-0 flex items-center justify-center">
//               <p className="text-slate-500 font-medium">Video Preview Placeholder</p>
//             </div>
            
//             <div className="absolute bottom-10 left-0 right-0 text-center px-10">
//               <span className="inline-block bg-black/70 text-white px-4 py-2 rounded text-lg leading-relaxed shadow-lg backdrop-blur-sm">
//                 {subtitles[0].translated}
//               </span>
//             </div>

//             <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center cursor-pointer">
//                <button className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white hover:bg-white/40 transition">
//                  <Play className="w-8 h-8 fill-current" />
//                </button>
//             </div>
//           </div>
//         </div>

//         {/* Right: Subtitle Editor */}
//         <div className="w-1/2 bg-white flex flex-col border-l border-slate-200">
//           <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
//             <div>
//               <h3 className="font-bold text-slate-800">Subtitle Tracks</h3>
//               <p className="text-xs text-slate-500">English (Original) &rarr; {targetLang} (AI Translated)</p>
//             </div>
//             <div className="flex gap-2">
//                <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><Globe className="w-4 h-4"/></button>
//             </div>
//           </div>

//           <div className="flex-1 overflow-y-auto p-4 space-y-4">
//             {subtitles.map((sub) => (
//               <div key={sub.id} className="group border border-slate-200 rounded-xl p-4 hover:border-indigo-300 hover:shadow-md transition bg-white">
//                 <div className="flex justify-between items-center mb-3">
//                   <span className="bg-slate-100 text-slate-500 text-xs font-mono px-2 py-1 rounded">
//                     {sub.start} &rarr; {sub.end}
//                   </span>
//                   <Edit3 className="w-4 h-4 text-slate-300 group-hover:text-indigo-400" />
//                 </div>
                
//                 <div className="mb-3">
//                   <p className="text-sm text-slate-500 mb-1 font-medium">Original</p>
//                   <div className="text-slate-600 bg-slate-50 p-2 rounded text-sm select-none">
//                     {sub.original}
//                   </div>
//                 </div>

//                 <div>
//                   <p className="text-sm text-indigo-600 mb-1 font-medium flex items-center gap-2">
//                     {targetLang} <span className="text-[10px] bg-indigo-100 px-1.5 rounded text-indigo-700">Editable</span>
//                   </p>
//                   <textarea 
//                     className="w-full p-2 border border-slate-200 rounded-lg text-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
//                     rows={2}
//                     value={sub.translated}
//                     onChange={(e) => onSubtitleChange(sub.id, e.target.value)}
//                   />
//                 </div>
//               </div>
//             ))}
//             <div className="h-10"></div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };