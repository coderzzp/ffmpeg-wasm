'use client';

import { useState, useEffect, useRef } from 'react';
import { useFFmpeg } from '@/hooks/use-ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { 
  Upload, FileVideo, Music, Film, Scissors, Download, 
  Loader2, Zap, Shield, Cpu, ChevronRight, Play, Terminal
} from 'lucide-react';
import clsx from 'clsx';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#030711] text-white selection:bg-blue-500/30">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/20 blur-[100px] rounded-full opacity-50"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-white/10 bg-[#030711]/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">FFmpeg<span className="text-blue-400">.wasm</span></span>
          </div>
          <div className="flex items-center space-x-6 text-sm font-medium text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="https://github.com/ffmpegwasm/ffmpeg.wasm" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section with Tool */}
        <section className="pt-20 pb-32 px-6">
          <div className="max-w-5xl mx-auto text-center mb-16 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span>Serverless Video Processing</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
              Professional Video Tools <br />
              <span className="text-white">Right in Your Browser</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Convert, compress, and edit videos locally using WebAssembly. 
              No file uploads to servers. 100% Private.
            </p>
          </div>

          {/* The Main Tool Interface */}
          <div className="max-w-4xl mx-auto">
            <div className="glass-panel rounded-2xl p-1 md:p-2 tech-border">
              <div className="bg-[#0B1121] rounded-xl border border-white/5 p-6 md:p-8 min-h-[400px] flex flex-col">
                <FFmpegTool />
              </div>
            </div>
            {/* Decorative Elements under the tool */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-blue-500/5 blur-3xl -z-10"></div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-6 border-t border-white/5 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Why use Browser-based FFmpeg?</h2>
              <p className="text-gray-400">Powered by WebAssembly technology for superior performance and privacy.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Shield className="w-6 h-6 text-green-400" />}
                title="100% Private"
                description="Files never leave your device. All processing happens locally in your browser sandbox."
              />
              <FeatureCard 
                icon={<Zap className="w-6 h-6 text-yellow-400" />}
                title="Lightning Fast"
                description="No upload or download wait times. Instant processing for small to medium files."
              />
              <FeatureCard 
                icon={<Cpu className="w-6 h-6 text-blue-400" />}
                title="Local Computing"
                description="Leverages your computer's CPU power directly through WebAssembly technology."
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 bg-[#030711]">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} FFmpeg Web Tools. Built with Next.js & FFmpeg.wasm.</p>
        </div>
      </footer>
    </div>
  );
}

// Feature Card Component
function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors group">
      <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-white">{title}</h3>
      <p className="text-gray-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

// Main Tool Component
function FFmpegTool() {
  const { ffmpeg, loaded, isLoading, load, messageRef } = useFFmpeg();
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [outputURL, setOutputURL] = useState<string | null>(null);
  const [outputType, setOutputType] = useState<'video' | 'audio' | 'image'>('video');
  const [outputFileName, setOutputFileName] = useState<string>('');

  // Auto load ffmpeg on mount
  useEffect(() => {
    load();
  }, []);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setFile(files[0]);
      setOutputURL(null);
      setProgress(0);
    }
  };

  const processVideo = async (action: 'mp4' | 'gif' | 'mp3' | 'compress') => {
    if (!loaded || !file) return;
    setProcessing(true);
    setProgress(0);
    setOutputURL(null);

    try {
      await ffmpeg.writeFile(file.name, await fetchFile(file));
      let outName = '';
      let cmd: string[] = [];
      let type: 'video' | 'audio' | 'image' = 'video';

      switch (action) {
        case 'mp4':
          outName = 'output.mp4';
          cmd = ['-i', file.name, '-c:v', 'libx264', '-preset', 'ultrafast', outName];
          type = 'video';
          break;
        case 'gif':
          outName = 'output.gif';
          cmd = ['-i', file.name, '-vf', 'fps=15,scale=320:-1:flags=lanczos', '-c:v', 'gif', outName];
          type = 'image';
          break;
        case 'mp3':
          outName = 'output.mp3';
          cmd = ['-i', file.name, '-vn', '-acodec', 'libmp3lame', '-q:a', '2', outName];
          type = 'audio';
          break;
        case 'compress':
          outName = 'compressed.mp4';
          cmd = ['-i', file.name, '-vcodec', 'libx264', '-crf', '28', '-preset', 'ultrafast', outName];
          type = 'video';
          break;
      }

      ffmpeg.on('progress', ({ progress }) => {
        setProgress(Math.round(progress * 100));
      });

      await ffmpeg.exec(cmd);
      const data = await ffmpeg.readFile(outName);
      const url = URL.createObjectURL(new Blob([(data as Uint8Array).buffer], { type: getMimeType(outName) }));
      
      setOutputURL(url);
      setOutputType(type);
      setOutputFileName(outName);
    } catch (error) {
      console.error(error);
    } finally {
      setProcessing(false);
    }
  };

  const getMimeType = (filename: string) => {
    if (filename.endsWith('.mp4')) return 'video/mp4';
    if (filename.endsWith('.gif')) return 'image/gif';
    if (filename.endsWith('.mp3')) return 'audio/mpeg';
    return 'application/octet-stream';
  };

  if (!loaded) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 py-12 space-y-6">
        {isLoading ? (
          <>
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-4 border-blue-500/20"></div>
              <div className="absolute inset-0 rounded-full border-4 border-t-blue-500 animate-spin"></div>
            </div>
            <p className="text-gray-400 animate-pulse">Loading FFmpeg Core...</p>
          </>
        ) : (
          <button 
            onClick={load}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          >
            Initialize Engine
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8 h-full">
      {/* Upload Area */}
      {!file && (
        <div className="h-full flex-1 flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-xl hover:border-blue-500/50 hover:bg-blue-500/5 transition-all cursor-pointer relative group py-12">
          <input 
            type="file" 
            onChange={handleUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            accept="video/*,audio/*"
          />
          <div className="p-4 rounded-full bg-white/5 group-hover:scale-110 transition-transform mb-4">
            <Upload className="w-8 h-8 text-blue-400" />
          </div>
          <p className="text-lg font-medium text-white group-hover:text-blue-300 transition-colors">Drop video file here</p>
          <p className="text-sm text-gray-500">or click to browse</p>
        </div>
      )}

      {/* Active File Interface */}
      {file && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
            <div className="flex items-center space-x-4">
              <div className="p-2 rounded bg-blue-500/20 text-blue-400">
                <FileVideo className="w-6 h-6" />
              </div>
              <div>
                <p className="font-medium text-white">{file.name}</p>
                <p className="text-xs text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            <button 
              onClick={() => { setFile(null); setOutputURL(null); }}
              className="text-xs text-gray-500 hover:text-white underline"
            >
              Change File
            </button>
          </div>

          {/* Toolbar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <ToolButton 
              icon={<FileVideo className="w-4 h-4" />} 
              label="To MP4" 
              onClick={() => processVideo('mp4')}
              disabled={processing}
            />
            <ToolButton 
              icon={<Film className="w-4 h-4" />} 
              label="To GIF" 
              onClick={() => processVideo('gif')}
              disabled={processing}
            />
            <ToolButton 
              icon={<Music className="w-4 h-4" />} 
              label="Extract Audio" 
              onClick={() => processVideo('mp3')}
              disabled={processing}
            />
            <ToolButton 
              icon={<Scissors className="w-4 h-4" />} 
              label="Compress" 
              onClick={() => processVideo('compress')}
              disabled={processing}
            />
          </div>

          {/* Progress & Logs */}
          {(processing || progress > 0) && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs uppercase tracking-wider text-gray-500 font-medium">
                <span>{processing ? 'Processing...' : 'Complete'}</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-200"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="bg-black/50 rounded p-2 font-mono text-[10px] text-gray-500 h-12 overflow-y-auto scrollbar-hide">
                <p ref={messageRef}></p>
              </div>
            </div>
          )}

          {/* Output */}
          {outputURL && (
            <div className="mt-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex flex-col md:flex-row items-center gap-4 animate-in zoom-in-95">
              <div className="flex-1">
                <h4 className="text-green-400 font-medium flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4" /> Processing Complete
                </h4>
                <p className="text-sm text-gray-400">Your file is ready for download</p>
              </div>
              <a 
                href={outputURL} 
                download={outputFileName}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white text-sm font-medium rounded-lg transition-colors shadow-[0_0_15px_rgba(22,163,74,0.3)]"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ToolButton({ icon, label, onClick, disabled }: { icon: React.ReactNode, label: string, onClick: () => void, disabled: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex flex-col items-center justify-center p-3 gap-2 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-blue-500/30 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
    >
      <div className="text-gray-400 group-hover:text-blue-400 transition-colors">{icon}</div>
      <span className="text-xs font-medium text-gray-300 group-hover:text-white">{label}</span>
    </button>
  );
}
