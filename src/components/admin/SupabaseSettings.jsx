import React, { useState, useEffect } from 'react';
import { Database, CheckCircle2, Copy, Shield, Sparkles, Key, Globe, AlertCircle, RefreshCw } from 'lucide-react';
import { isSupabaseConfigured, saveSupabaseCredentials, clearSupabaseCredentials } from '../../lib/supabase';

export default function SupabaseSettings() {
  const [url, setUrl] = useState('');
  const [key, setKey] = useState('');
  const [isConfigured, setIsConfigured] = useState(false);
  const [saveToast, setSaveToast] = useState('');

  useEffect(() => {
    const savedUrl = localStorage.getItem('philipii_supabase_url') || import.meta.env.VITE_SUPABASE_URL || '';
    const savedKey = localStorage.getItem('philipii_supabase_key') || import.meta.env.VITE_SUPABASE_ANON_KEY || '';
    setUrl(savedUrl);
    setKey(savedKey);
    setIsConfigured(isSupabaseConfigured());
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    if (!url.trim() || !key.trim()) return;

    saveSupabaseCredentials(url, key);
    setIsConfigured(true);
    setSaveToast('Supabase credentials saved successfully!');
    setTimeout(() => setSaveToast(''), 3000);
  };

  const handleDisconnect = () => {
    clearSupabaseCredentials();
    setUrl('');
    setKey('');
    setIsConfigured(false);
    setSaveToast('Disconnected from Supabase. Reverted to local store.');
    setTimeout(() => setSaveToast(''), 3000);
  };

  const copySqlSchema = () => {
    const sqlText = `-- Philipii's Clothing SQL Schema
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock_quantity INT NOT NULL DEFAULT 10,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);`;
    navigator.clipboard.writeText(sqlText);
    setSaveToast('SQL schema copied to clipboard!');
    setTimeout(() => setSaveToast(''), 3000);
  };

  return (
    <div className="max-w-3xl space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-zinc-800 space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
          <Database size={14} /> Database Integration Settings
        </div>
        <h2 className="font-serif text-2xl font-bold text-white">Supabase Cloud Database Sync</h2>
        <p className="text-xs text-zinc-400">
          Philipii's Clothing currently runs smoothly in local mode and is 100% prepared for your Supabase Cloud Database integration.
        </p>
      </div>

      {/* Status Card */}
      <div className={`p-5 rounded-2xl border flex items-center justify-between gap-4 ${
        isConfigured 
          ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
          : 'bg-amber-950/40 border-amber-500/30 text-amber-300'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
            isConfigured ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
          }`}>
            <Database size={20} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">
              {isConfigured ? 'Connected to Live Supabase Account' : 'Running in Local Persistence Mode'}
            </h4>
            <p className="text-xs text-zinc-300">
              {isConfigured 
                ? 'All dresses, stock counts, and orders will sync automatically with your cloud database.'
                : 'All store data is safely saved in local storage. Connect Supabase anytime by entering your keys below.'
              }
            </p>
          </div>
        </div>

        {isConfigured && (
          <button
            onClick={handleDisconnect}
            className="text-xs text-rose-300 hover:text-rose-100 bg-rose-950 border border-rose-500/30 px-3 py-1.5 rounded-lg shrink-0"
          >
            Disconnect
          </button>
        )}
      </div>

      {saveToast && (
        <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 size={16} /> {saveToast}
        </div>
      )}

      {/* Settings Form */}
      <form onSubmit={handleSave} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
        <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
          <Key className="text-amber-400" size={18} /> Supabase Project API Credentials
        </h3>

        <div className="space-y-4">
          <div className="form-group">
            <label className="flex items-center gap-1.5">
              <Globe size={14} className="text-zinc-500" /> Supabase Project URL *
            </label>
            <input
              type="url"
              placeholder="https://your-project-ref.supabase.co"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="form-input w-full font-mono text-xs"
            />
          </div>

          <div className="form-group">
            <label className="flex items-center gap-1.5">
              <Shield size={14} className="text-zinc-500" /> Supabase Anon Key *
            </label>
            <textarea
              rows={2}
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="form-input w-full font-mono text-xs resize-none"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="btn-gold text-xs py-3 px-6 font-bold flex items-center gap-2"
          >
            <CheckCircle2 size={16} />
            <span>Connect & Save Supabase Credentials</span>
          </button>
        </div>
      </form>

      {/* SQL Setup Helper Card */}
      <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-serif text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="text-amber-400" size={16} /> Database Table Setup Script (`supabase_schema.sql`)
          </h4>
          <button
            onClick={copySqlSchema}
            className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
          >
            <Copy size={13} /> Copy SQL Schema
          </button>
        </div>
        <p className="text-xs text-zinc-400 leading-relaxed">
          The file <code className="text-amber-300 font-mono bg-zinc-950 px-1.5 py-0.5 rounded">supabase_schema.sql</code> is already generated in the project root. When your Supabase account is ready, simply open the Supabase SQL Editor and execute it to create all tables for <strong className="text-white">products, product_images, orders, and order_items</strong> automatically.
        </p>
      </div>
    </div>
  );
}
