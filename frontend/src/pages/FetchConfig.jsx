import React, { useState } from 'react';
import { getConfiguration } from '../api';
import Card from '../components/Card';
import Grid from '../components/Grid';
import { Search, Loader2, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const FetchConfig = () => {
  const [configId, setConfigId] = useState('');
  const [matrix, setMatrix] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFetch = async (e) => {
    e.preventDefault();
    if (!configId.trim()) {
      toast.error('Please enter a Configuration ID');
      return;
    }

    setLoading(true);
    setError(null);
    setMatrix(null);

    try {
      const { data } = await getConfiguration(configId);
      setMatrix(data);
      toast.success('Configuration loaded successfully!');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to fetch configuration';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card title="Fetch Configuration">
        <form onSubmit={handleFetch} className="space-y-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="configId" className="text-sm font-semibold text-slate-600 px-1">
              Configuration ID
            </label>
            <div className="relative group">
              <input
                type="text"
                id="configId"
                value={configId}
                onChange={(e) => setConfigId(e.target.value)}
                placeholder="Enter ID (e.g., config-001)"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-primary-400 focus:bg-white transition-all duration-200 group-hover:border-slate-200 shadow-sm"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={20} />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-base font-bold shadow-lg shadow-primary-500/20 active:scale-[0.98]"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
            {loading ? 'Searching...' : 'Fetch Configuration'}
          </button>
        </form>

        {error && (
          <div className="mt-8 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600">
            <AlertCircle size={20} />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {matrix && (
          <div className="mt-10 animate-in zoom-in-95 duration-500">
            <div className="flex items-center justify-between mb-4 px-1">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Configuration Matrix</h3>
              <span className="text-xs bg-primary-100 text-primary-700 font-bold px-2 py-1 rounded-md">
                {matrix.length} × {matrix[0]?.length || 0}
              </span>
            </div>
            <Grid matrix={matrix} />
          </div>
        )}
      </Card>
    </div>
  );
};

export default FetchConfig;
