'use client';

/**
 * Terminal Emulator Page
 * Interactive terminal for SOC investigations
 */

import { useState, useRef, useEffect } from 'react';
import {
    Terminal as TerminalIcon,
    Plus,
    X,
    ChevronRight,
    Copy,
    Maximize2,
    Minimize2
} from 'lucide-react';
import styles from './terminal.module.css';

const defaultCommands = [
    {
        cmd: 'help', output: `Available commands:
  help          - Show this help message
  clear         - Clear terminal
  whoami        - Display current user
  ipconfig      - Display network configuration
  nslookup      - DNS lookup
  ping          - Ping a host
  netstat       - Network statistics
  ps            - List processes
  hash          - Calculate file hash
  whois         - WHOIS lookup` },
    { cmd: 'whoami', output: 'soc-analyst@i-vector' },
    {
        cmd: 'ipconfig', output: `Windows IP Configuration

Ethernet adapter Ethernet:
   Connection-specific DNS Suffix  . : corp.local
   IPv4 Address. . . . . . . . . . . : 192.168.1.50
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1` },
    {
        cmd: 'netstat -an', output: `Active Connections

  Proto  Local Address          Foreign Address        State
  TCP    0.0.0.0:135            0.0.0.0:0              LISTENING
  TCP    0.0.0.0:445            0.0.0.0:0              LISTENING
  TCP    192.168.1.50:49721     45.33.32.156:443       ESTABLISHED
  TCP    192.168.1.50:49722     142.250.80.46:443      ESTABLISHED
  UDP    0.0.0.0:53             *:*` },
];

const mockResponses = {
    'help': defaultCommands[0].output,
    'whoami': 'soc-analyst@i-vector',
    'clear': '__CLEAR__',
    'ipconfig': defaultCommands[2].output,
    'netstat': `Active Connections

  Proto  Local Address          Foreign Address        State
  TCP    192.168.1.50:49721     45.33.32.156:443       ESTABLISHED
  TCP    192.168.1.50:49722     142.250.80.46:443      ESTABLISHED`,
    'netstat -an': defaultCommands[3].output,
    'ps': `  PID  Name             User        Memory
  4532  powershell.exe   SYSTEM      45 MB
  1244  svchost.exe      SYSTEM      12 MB
  7890  chrome.exe       jsmith      250 MB
  3344  rundll32.exe     jsmith      8 MB`,
    'nslookup evil-c2.xyz': `Server:  dns.corp.local
Address:  192.168.1.1

Non-authoritative answer:
Name:    evil-c2.xyz
Address:  45.33.32.156`,
    'ping 45.33.32.156': `Pinging 45.33.32.156 with 32 bytes of data:
Reply from 45.33.32.156: bytes=32 time=45ms TTL=128
Reply from 45.33.32.156: bytes=32 time=43ms TTL=128
Reply from 45.33.32.156: bytes=32 time=44ms TTL=128

Ping statistics for 45.33.32.156:
    Packets: Sent = 3, Received = 3, Lost = 0 (0% loss)`,
    'whois 45.33.32.156': `NetRange:       45.33.32.0 - 45.33.63.255
CIDR:           45.33.32.0/19
NetName:        LINODE-US
Organization:   Linode, LLC (LINODE)
Country:        US
RegDate:        2013-11-14`,
    'hash d41d8cd98f00b204e9800998ecf8427e': `MD5:    d41d8cd98f00b204e9800998ecf8427e
SHA1:   da39a3ee5e6b4b0d3255bfef95601890afd80709
SHA256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855

Verdict: MALICIOUS
Family:  Emotet`,
};

export default function TerminalPage() {
    const [tabs, setTabs] = useState([{ id: 1, name: 'Terminal 1', history: [] }]);
    const [activeTab, setActiveTab] = useState(1);
    const [currentInput, setCurrentInput] = useState('');
    const [isFullscreen, setIsFullscreen] = useState(false);
    const inputRef = useRef(null);
    const outputRef = useRef(null);

    const currentTerminal = tabs.find(t => t.id === activeTab);

    useEffect(() => {
        if (outputRef.current) {
            outputRef.current.scrollTop = outputRef.current.scrollHeight;
        }
    }, [currentTerminal?.history]);

    const handleCommand = (e) => {
        if (e.key === 'Enter' && currentInput.trim()) {
            const cmd = currentInput.trim().toLowerCase();
            let output = mockResponses[cmd];

            if (!output) {
                // Check partial matches
                const partialMatch = Object.keys(mockResponses).find(k => cmd.startsWith(k.split(' ')[0]));
                if (partialMatch && !mockResponses[cmd]) {
                    output = `'${cmd}': command not found or invalid arguments. Type 'help' for available commands.`;
                } else {
                    output = `'${cmd}': command not found. Type 'help' for available commands.`;
                }
            }

            if (output === '__CLEAR__') {
                setTabs(tabs.map(t =>
                    t.id === activeTab ? { ...t, history: [] } : t
                ));
            } else {
                setTabs(tabs.map(t =>
                    t.id === activeTab ? {
                        ...t,
                        history: [...t.history, { cmd: currentInput, output }]
                    } : t
                ));
            }

            setCurrentInput('');
        }
    };

    const addTab = () => {
        const newId = Math.max(...tabs.map(t => t.id)) + 1;
        setTabs([...tabs, { id: newId, name: `Terminal ${newId}`, history: [] }]);
        setActiveTab(newId);
    };

    const closeTab = (id) => {
        if (tabs.length === 1) return;
        const newTabs = tabs.filter(t => t.id !== id);
        setTabs(newTabs);
        if (activeTab === id) {
            setActiveTab(newTabs[0].id);
        }
    };

    const copyOutput = () => {
        const text = currentTerminal?.history.map(h => `$ ${h.cmd}\n${h.output}`).join('\n\n');
        navigator.clipboard.writeText(text);
    };

    return (
        <div className={`${styles.page} ${isFullscreen ? styles.fullscreen : ''}`}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Terminal</h1>
                    <p>Interactive command-line interface for investigations</p>
                </div>
                <div className={styles.headerActions}>
                    <button className={styles.iconBtn} onClick={copyOutput} title="Copy output">
                        <Copy size={18} />
                    </button>
                    <button
                        className={styles.iconBtn}
                        onClick={() => setIsFullscreen(!isFullscreen)}
                        title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                    >
                        {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                    </button>
                </div>
            </header>

            <div className={styles.terminalContainer}>
                {/* Tabs */}
                <div className={styles.tabBar}>
                    {tabs.map(tab => (
                        <div
                            key={tab.id}
                            className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <TerminalIcon size={14} />
                            <span>{tab.name}</span>
                            {tabs.length > 1 && (
                                <button
                                    className={styles.closeTab}
                                    onClick={(e) => { e.stopPropagation(); closeTab(tab.id); }}
                                >
                                    <X size={12} />
                                </button>
                            )}
                        </div>
                    ))}
                    <button className={styles.addTab} onClick={addTab}>
                        <Plus size={16} />
                    </button>
                </div>

                {/* Terminal Output */}
                <div className={styles.terminalOutput} ref={outputRef} onClick={() => inputRef.current?.focus()}>
                    <div className={styles.welcomeMessage}>
                        <pre>{`
  ___       __     _______ _____ _____ ____  ____  
 |_ _|_____|  |   |       |     |     |    ||    | 
  | ||_____|  |   |___|   |   --|_   _|  | ||  _  |
 |___|     |__|   |_______|_____|_____|____||_____|
                                                    
 I-VECTOR SOC Simulator - Terminal v1.0
 Type 'help' for available commands
            `}</pre>
                    </div>

                    {currentTerminal?.history.map((item, i) => (
                        <div key={i} className={styles.historyItem}>
                            <div className={styles.commandLine}>
                                <span className={styles.prompt}>soc-analyst@i-vector</span>
                                <span className={styles.promptSeparator}>:</span>
                                <span className={styles.promptPath}>~</span>
                                <span className={styles.promptSymbol}>$</span>
                                <span className={styles.command}>{item.cmd}</span>
                            </div>
                            <pre className={styles.output}>{item.output}</pre>
                        </div>
                    ))}

                    {/* Input Line */}
                    <div className={styles.inputLine}>
                        <span className={styles.prompt}>soc-analyst@i-vector</span>
                        <span className={styles.promptSeparator}>:</span>
                        <span className={styles.promptPath}>~</span>
                        <span className={styles.promptSymbol}>$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            className={styles.input}
                            value={currentInput}
                            onChange={(e) => setCurrentInput(e.target.value)}
                            onKeyDown={handleCommand}
                            autoFocus
                            spellCheck={false}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
