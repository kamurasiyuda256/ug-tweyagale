import React, { useState, useEffect } from 'react';
import { X, Upload, Sparkles, AlertCircle, Crown, Star } from 'lucide-react';
import { Button } from './Button';
import { analyzeVideoContent } from '../services/geminiService';
import { VideoContent, VideoTier } from '../types';

interface UploadModalProps {
  onClose: () => void;
  onUpload: (video: VideoContent) => void;
  currentUser: string;
}

export const UploadModal: React.FC<UploadModalProps> = ({ onClose, onUpload, currentUser }) => {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tier, setTier] = useState<VideoTier>('ORDINARY');
  const [price, setPrice] = useState(5500);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Update price when tier changes
  useEffect(() => {
    if (tier === 'ORDINARY') {
      setPrice(5500);
    } else {
      setPrice(11000);
    }
  }, [tier]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleAiAnalyze = async () => {
    if (!file) {
      setError("Please select a video file first.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await analyzeVideoContent(file);
      if (result) {
        setTitle(result.title);
        setDescription(result.description);
      }
    } catch (err) {
      setError("Failed to analyze video. Please try again or fill manually.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !file) {
      setError("Please fill in all required fields.");
      return;
    }

    const newVideo: VideoContent = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      thumbnailUrl: `https://picsum.photos/seed/${Math.random()}/640/360`, // Mock thumbnail
      videoUrl: URL.createObjectURL(file), // Local preview URL
      isLocked: true,
      tier,
      price,
      author: currentUser,
      tags: [tier === 'VIP' ? 'VIP' : 'Ordinary', 'Exclusive'],
      views: 0,
      sales: 0,
      uploadDate: new Date().toISOString()
    };

    onUpload(newVideo);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-800 rounded-2xl w-full max-w-lg border border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Upload className="w-5 h-5 text-indigo-400" />
            Upload Content
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto custom-scrollbar">
          {error && (
            <div className="mb-6 bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-lg flex items-center gap-3">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* File Input */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Video File</label>
              <div className="relative group">
                <input 
                  type="file" 
                  accept="video/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${file ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-600 group-hover:border-slate-500 bg-slate-900'}`}>
                  {file ? (
                    <div className="flex items-center justify-center gap-2 text-indigo-300">
                      <span className="font-medium truncate max-w-[200px]">{file.name}</span>
                      <span className="text-xs bg-indigo-500/20 px-2 py-1 rounded">{(file.size / (1024 * 1024)).toFixed(1)} MB</span>
                    </div>
                  ) : (
                    <div className="text-slate-400">
                      <Upload className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Drag and drop or click to browse</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* AI Action */}
            <div className="flex justify-end">
              <Button 
                type="button" 
                variant="ghost" 
                onClick={handleAiAnalyze}
                disabled={!file}
                isLoading={isAnalyzing}
                className="text-indigo-300 hover:text-indigo-200 hover:bg-indigo-500/10"
              >
                <Sparkles className="w-4 h-4" />
                Auto-Generate Details with AI
              </Button>
            </div>

            {/* Group Selection */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">Select Group & Price</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setTier('ORDINARY')}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                    tier === 'ORDINARY' 
                      ? 'border-indigo-500 bg-indigo-500/10 text-white' 
                      : 'border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <Star className="w-6 h-6" />
                  <span className="font-semibold">Ordinary Group</span>
                  <span className="text-sm opacity-80">5,500 UGX</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setTier('VIP')}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                    tier === 'VIP' 
                      ? 'border-amber-500 bg-amber-500/10 text-white' 
                      : 'border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <Crown className="w-6 h-6 text-amber-500" />
                  <span className="font-semibold">VIP Group</span>
                  <span className="text-sm opacity-80">11,000 UGX</span>
                </button>
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder-slate-600"
                placeholder="e.g., Exclusive Footage"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder-slate-600 resize-none"
                placeholder="Tell your fans what this video is about..."
              />
            </div>

            <div className="pt-4 flex gap-3">
              <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Publish to {tier === 'VIP' ? 'VIP' : 'Ordinary'} Group
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};