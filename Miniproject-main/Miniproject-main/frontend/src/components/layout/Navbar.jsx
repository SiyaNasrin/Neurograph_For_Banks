import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, ShieldCheck, ChevronDown, LogOut, Settings, FileText, Moon, Sun } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { UserProfileMenu } from '../UserProfileMenu';
import { Logo } from '../ui/Logo';

const Navbar = () => {
    const { graphData, setSelectedNode } = useDashboard();
    const [searchQuery, setSearchQuery] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef(null);
    const searchRef = useRef(null);

    // Filtered nodes based on search query
    const filteredNodes = React.useMemo(() => {
        if (!searchQuery.trim() || !graphData?.nodes) return [];
        const query = searchQuery.toLowerCase();
        return graphData.nodes.filter(node => 
            (node.accountNumber && node.accountNumber.toLowerCase().includes(query)) ||
            (node.user && node.user.toLowerCase().includes(query)) ||
            (node.id && node.id.toLowerCase().includes(query))
        ).slice(0, 8); // Limit to 8 suggestions
    }, [searchQuery, graphData]);

    const handleSelectAccount = (node) => {
        setSelectedNode(node);
        setSearchQuery('');
        setShowDropdown(false);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="h-20 bg-neuro-bg/80 backdrop-blur-md border-b border-neuro-border fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 font-sans transition-colors duration-300">
            {/* Left: Logo (Image) */}
            <div className="flex items-center gap-4">
                <Logo className="h-14 w-14" />
                <span className="text-3xl tracking-[0.2em] text-neuro-text font-batman mt-2 uppercase">NEUROGRAPH</span>
            </div>

            {/* Center: Search */}
            <div className="flex-1 max-w-xl mx-12 relative" ref={searchRef}>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-neuro-muted group-focus-within:text-neuro-accent transition-colors" />
                    </div>
                    <input
                        type="text"
                        value={searchQuery}
                        onFocus={() => setShowDropdown(true)}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setShowDropdown(true);
                        }}
                        className="block w-full pl-10 pr-3 py-2.5 border border-neuro-border rounded-xl leading-5 bg-neuro-bg/50 text-neuro-text placeholder-neuro-muted focus:outline-none focus:border-neuro-accent/50 focus:bg-neuro-card transition-all sm:text-sm font-medium shadow-inner"
                        placeholder="Search Account Transaction Id"
                    />
                </div>

                {/* Search Dropdown */}
                {showDropdown && searchQuery.trim() !== '' && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-neuro-card border border-neuro-border rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                        {filteredNodes.length > 0 ? (
                            <div className="max-h-80 overflow-y-auto py-2">
                                {filteredNodes.map((node) => (
                                    <button
                                        key={node.id}
                                        onClick={() => handleSelectAccount(node)}
                                        className="w-full px-4 py-3 flex items-center justify-between hover:bg-neuro-accent/10 hover:text-neuro-accent transition-colors group border-b border-neuro-border/30 last:border-0"
                                    >
                                        <div className="flex flex-col items-start">
                                            <span className="text-sm font-bold text-white group-hover:text-neuro-accent transition-colors">
                                                {node.user}
                                            </span>
                                            <span className="text-[10px] text-neuro-muted font-mono tracking-wider">
                                                Acc: {node.accountNumber || node.id}
                                            </span>
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                                                node.risk > 80 ? 'bg-neuro-danger/10 text-neuro-danger border-neuro-danger/30' :
                                                node.risk > 50 ? 'bg-neuro-warning/10 text-neuro-warning border-neuro-warning/30' :
                                                'bg-neuro-success/10 text-neuro-success border-neuro-success/30'
                                            }`}>
                                                Risk: {Math.round(node.risk || 0)}
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="p-8 text-center">
                                <Search className="h-8 w-8 text-neuro-muted mx-auto mb-2 opacity-20" />
                                <p className="text-sm text-neuro-muted">No accounts found Matching "{searchQuery}"</p>
                            </div>
                        )}
                        <div className="bg-neuro-lighter/20 px-4 py-2 border-t border-neuro-border flex justify-between items-center">
                            <span className="text-[10px] text-neuro-muted italic uppercase tracking-widest">Global Graph Search</span>
                            <span className="text-[10px] text-neuro-accent font-bold">ESC to close</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-6">
                {/* Notifications Bell */}
                <button
                    onClick={() => window.location.href = '/notifications'}
                    className="relative p-2 rounded-xl text-neuro-muted hover:text-neuro-accent hover:bg-neuro-accent/10 transition-all group"
                    title="Notifications"
                >
                    <Bell className="h-5 w-5" />
                    <div className="absolute top-2 right-2.5 h-2 w-2 bg-neuro-danger rounded-full border-2 border-neuro-bg"></div>
                </button>

                {/* Profile */}
                <div className="relative" ref={profileRef}>
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="h-10 w-10 rounded-full bg-neuro-card border border-white/10 overflow-hidden flex items-center justify-center hover:border-neuro-accent/50 hover:shadow-[0_0_10px_rgba(59,130,246,0.2)] transition-all"
                    >
                        <svg className="w-6 h-6 text-neuro-muted hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                    </button>

                    {isProfileOpen && (
                        <UserProfileMenu onClose={() => setIsProfileOpen(false)} />
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
