"use client";

import { useStore } from "@/store/useStore";
import { 
  History, 
  Bookmark, 
  Settings, 
  Sun, 
  Moon, 
  LayoutDashboard,
  PlusCircle,
  Search
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const { theme, toggleTheme, history, vault } = useStore();

  return (
    <div className="flex flex-col h-screen w-64 border-r bg-card/50 backdrop-blur-xl">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
          IF
        </div>
        <h1 className="font-bold text-lg tracking-tight">InsightFlow BI</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 space-y-6">
        <div>
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2">Navigation</label>
          <div className="mt-2 space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg bg-accent text-accent-foreground font-medium">
              <LayoutDashboard size={18} />
              Dashboard
            </button>
            <button 
              onClick={() => useStore.getState().clearDataset()}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent/50 text-muted-foreground hover:text-foreground transition-colors"
            >
              <PlusCircle size={18} />
              New Analysis
            </button>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between px-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">History</label>
            <History size={14} className="text-muted-foreground" />
          </div>
          <div className="mt-2 space-y-1">
            {history.length === 0 ? (
              <p className="text-xs text-muted-foreground px-2 italic">No recent queries</p>
            ) : (
              history.map((item, i) => (
                <button key={i} className="w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-accent/50 truncate text-muted-foreground hover:text-foreground transition-colors">
                  {item.query}
                </button>
              ))
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between px-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Insight Vault</label>
            <Bookmark size={14} className="text-muted-foreground" />
          </div>
          <div className="mt-2 space-y-1">
            {vault.length === 0 ? (
              <p className="text-xs text-muted-foreground px-2 italic">Save insights to view here</p>
            ) : (
              vault.map((item, i) => (
                <button key={i} className="w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-accent/50 truncate text-muted-foreground hover:text-foreground transition-colors">
                  {item.title}
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="p-4 border-t space-y-2">
        <button 
          onClick={toggleTheme}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-accent transition-colors text-sm font-medium"
        >
          <div className="flex items-center gap-3">
            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
            {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
          </div>
          <div className={cn(
            "w-8 h-4 rounded-full relative transition-colors bg-muted",
            theme === 'dark' && "bg-primary"
          )}>
            <div className={cn(
              "absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white transition-transform",
              theme === 'dark' && "translate-x-4"
            )} />
          </div>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent transition-colors text-sm font-medium">
          <Settings size={18} />
          Settings
        </button>
      </div>
    </div>
  );
}
