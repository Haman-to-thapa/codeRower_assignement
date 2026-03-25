import React, { useState } from 'react';
import { updateRemark } from '../api';
import Card from '../components/Card';
import { Save, Loader2, FileText, Hash } from 'lucide-react';
import toast from 'react-hot-toast';

const UpdateRemark = () => {
  const [configId, setConfigId] = useState('');
  const [remark, setRemark] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!configId.trim()) {
      toast.error('Please enter a Configuration ID');
      return;
    }
    if (!remark.trim()) {
      toast.error('Please enter a remark');
      return;
    }

    setLoading(true);

    try {
      await updateRemark(configId, { remark });
      toast.success('Remark updated successfully!');
      setRemark(''); // Clear remark after success
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update remark';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card title="Update Configuration Remark">
        <form onSubmit={handleSubmit} className="space-y-6">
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
                placeholder="Enter ID"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-primary-400 focus:bg-white transition-all duration-200 group-hover:border-slate-200 shadow-sm"
              />
              <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={20} />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="remark" className="text-sm font-semibold text-slate-600 px-1">
              New Remark
            </label>
            <div className="relative group">
              <textarea
                id="remark"
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                placeholder="Type your remark here..."
                rows="4"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-primary-400 focus:bg-white transition-all duration-200 group-hover:border-slate-200 shadow-sm resize-none"
              />
              <FileText className="absolute left-4 top-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={20} />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-base font-bold shadow-lg shadow-primary-500/20 active:scale-[0.98]"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
            {loading ? 'Updating...' : 'Update Remark'}
          </button>
        </form>
      </Card>
    </div>
  );
};

export default UpdateRemark;
