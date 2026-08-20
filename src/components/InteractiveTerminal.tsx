import React, { useState, useRef, useEffect } from 'react';
import { 
  Terminal as TerminalIcon, 
  CornerDownLeft, 
  Trash2, 
  Maximize2, 
  Minimize2, 
  HelpCircle,
  Copy,
  Check
} from 'lucide-react';
import { terminalCommands, akashProfile } from '../data/portfolioData';

interface InteractiveTerminalProps {
  onOpenResume: () => void;
  onCopyEmail: () => void;
}

interface CommandLog {
  id: string;
  command: string;
  output: string;
  timestamp: string;
  type: 'success' | 'error' | 'info';
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  onOpenResume,
  onCopyEmail,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      id: 'welcome-log',
      command: 'init',
      output: `Akash CLI [Version 3.0.0] - Software Developer Console
Type "help" to see available commands or click quick action buttons below.
Akash (20 y/o • 3 Years Experience • akash.c585868@gmail.com)`,
      timestamp: new Date().toLocaleTimeString(),
      type: 'info'
    }
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const quickPills = ['help', 'about', 'skills', 'projects', 'experience', 'email', 'resume', 'hire'];

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const executeCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    // Add to history
    setCommandHistory(prev => [...prev, cmdStr]);
    setHistoryIndex(-1);

    if (trimmed === 'clear' || trimmed === 'cls') {
      setLogs([]);
      setInputVal('');
      return;
    }

    if (trimmed === 'resume') {
      onOpenResume();
      setLogs(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          command: cmdStr,
          output: 'Opening Akash\'s interactive resume modal...',
          timestamp: new Date().toLocaleTimeString(),
          type: 'success'
        }
      ]);
      setInputVal('');
      return;
    }

    if (trimmed === 'email' || trimmed === 'copy email') {
      onCopyEmail();
      setLogs(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          command: cmdStr,
          output: `Akash's Email: ${akashProfile.email} (Copied to clipboard!)`,
          timestamp: new Date().toLocaleTimeString(),
          type: 'success'
        }
      ]);
      setInputVal('');
      return;
    }

    const match = terminalCommands.find(c => c.command === trimmed);
    let outputText = '';
    let type: 'success' | 'error' | 'info' = 'success';

    if (match) {
      outputText = typeof match.output === 'function' ? match.output() : match.output;
    } else if (trimmed.startsWith('sudo')) {
      outputText = `[ADMIN ACCESS] Akash is ready to contribute to your engineering team! Reach out at ${akashProfile.email}`;
    } else if (trimmed.startsWith('whoami')) {
      outputText = 'guest@akash-developer-portfolio:~$ You are exploring Akash\'s interactive terminal.';
    } else {
      outputText = `Command not found: "${trimmed}". Type "help" for a list of valid commands.`;
      type = 'error';
    }

    setLogs(prev => [
      ...prev,
      {
        id: Math.random().toString(),
        command: cmdStr,
        output: outputText,
        timestamp: new Date().toLocaleTimeString(),
        type
      }
    ]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIndex + 1 < commandHistory.length ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInputVal(commandHistory[commandHistory.length - 1 - nextIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(commandHistory[commandHistory.length - 1 - nextIdx] || '');
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  return (
    <section id="terminal" className="py-24 relative bg-[#0A0A0A] border-t border-[#1C1C1C]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#222222]">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#4ADE80] font-semibold mb-2 block">
              [ 06 / COMMAND LINE INTERFACE ]
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#F5F5F5] tracking-tighter uppercase">
              TERMINAL ENGINE
            </h2>
          </div>
          <p className="text-[#888888] text-sm md:text-base max-w-md mt-4 md:mt-0 font-normal">
            Query background, credentials, and technical statistics directly via interactive shell commands.
          </p>
        </div>

        {/* Terminal Window Container */}
        <div className="rounded-xl border border-[#262626] bg-[#0E0E0E] shadow-2xl overflow-hidden">
          
          {/* Header Bar */}
          <div className="px-5 py-3.5 bg-[#141414] border-b border-[#262626] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#333333] cursor-pointer" onClick={() => setLogs([])} title="Clear Screen" />
              <div className="w-3 h-3 bg-[#333333]" />
              <div className="w-3 h-3 bg-[#333333]" />
              <span className="ml-3 text-xs font-mono text-[#888888] uppercase tracking-wider flex items-center gap-2">
                <TerminalIcon className="w-3.5 h-3.5 text-[#4ADE80]" />
                AKASH@DEV-CONSOLE: ~ (BASH)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setLogs([])}
                className="px-2.5 py-1 text-[#888888] hover:text-[#F5F5F5] bg-[#1C1C1C] hover:bg-[#282828] text-[10px] flex items-center gap-1.5 font-mono uppercase tracking-wider transition-colors border border-[#262626]"
                title="Clear terminal"
              >
                <Trash2 className="w-3 h-3" />
                <span>CLEAR</span>
              </button>
            </div>
          </div>

          {/* Quick Command Pills */}
          <div className="px-5 py-3 bg-[#111111] border-b border-[#262626] flex items-center gap-2 overflow-x-auto text-xs font-mono">
            <span className="text-[#888888] text-[10px] uppercase tracking-wider shrink-0 font-bold">EXEC:</span>
            {quickPills.map((pill) => (
              <button
                key={pill}
                onClick={() => executeCommand(pill)}
                className="px-3 py-1 rounded-full bg-[#181818] hover:bg-[#F5F5F5] hover:text-[#0A0A0A] text-[#888888] text-[10px] uppercase tracking-wider font-bold transition-all border border-[#262626] shrink-0"
              >
                {pill}
              </button>
            ))}
          </div>

          {/* Terminal Output Body */}
          <div
            className="p-6 font-mono text-xs text-[#CCCCCC] min-h-[300px] max-h-[420px] overflow-y-auto space-y-4 cursor-text"
            onClick={() => inputRef.current?.focus()}
          >
            {logs.map((log) => (
              <div key={log.id} className="space-y-1">
                <div className="flex items-center gap-2 text-[#888888]">
                  <span className="text-[#4ADE80] font-bold">akash@portfolio:~$</span>
                  <span className="text-[#F5F5F5] font-semibold">{log.command}</span>
                  <span className="text-[10px] text-[#666666] ml-auto">{log.timestamp}</span>
                </div>
                <div className={`whitespace-pre-wrap pl-4 leading-relaxed ${
                  log.type === 'error' ? 'text-rose-400' : log.type === 'info' ? 'text-[#4ADE80]' : 'text-[#CCCCCC]'
                }`}>
                  {log.output}
                </div>
              </div>
            ))}

            {/* Input Line */}
            <div className="flex items-center gap-2 pt-2 border-t border-[#1A1A1A]">
              <span className="text-[#4ADE80] font-bold shrink-0">akash@portfolio:~$</span>
              <input
                ref={inputRef}
                type="text"
                id="terminal-input"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type command (help, skills, contact)..."
                className="flex-1 bg-transparent text-[#F5F5F5] font-mono text-xs focus:outline-none placeholder-[#555555]"
                autoComplete="off"
                spellCheck="false"
              />
              <button
                onClick={() => executeCommand(inputVal)}
                className="p-1.5 bg-[#181818] text-[#888888] hover:text-[#4ADE80] transition-colors border border-[#262626]"
                title="Execute command"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </div>

            <div ref={logsEndRef} />
          </div>

          {/* Terminal Footer */}
          <div className="px-5 py-2.5 bg-[#141414] border-t border-[#262626] flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#888888]">
            <span>Tip: ↑ / ↓ to navigate command history</span>
            <span className="text-[#4ADE80] font-bold">READY</span>
          </div>

        </div>

      </div>
    </section>
  );
};
