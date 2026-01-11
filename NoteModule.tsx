
import React, { useState } from 'react';
import { Note } from '../types';

interface NoteModuleProps {
  notes: Note[];
  onAdd: (note: Omit<Note, 'id' | 'updatedAt'>) => void;
  onDelete: (id: string) => void;
}

const NoteModule: React.FC<NoteModuleProps> = ({ notes, onAdd, onDelete }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    tags: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      title: formData.title,
      content: formData.content,
      tags: formData.tags.split(',').map(t => t.trim()).filter(t => t !== '')
    });
    setFormData({ title: '', content: '', tags: '' });
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Personal Notes</h2>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-6 rounded-lg shadow-lg shadow-amber-200 transition-all flex items-center"
        >
          <i className={`fas ${isAdding ? 'fa-times' : 'fa-pen'} mr-2`}></i>
          {isAdding ? 'Close' : 'New Note'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-amber-100 shadow-sm space-y-4 animate-in zoom-in-95 duration-200">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Title</label>
            <input
              required
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
              placeholder="Give your note a name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Content</label>
            <textarea
              required
              rows={4}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
              placeholder="Start writing..."
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Tags (comma separated)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
              placeholder="work, personal, ideas..."
            />
          </div>
          <button type="submit" className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-800 transition-colors">
            Save Note
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {notes.map(note => (
          <div key={note.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col group">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg text-slate-800 leading-tight">{note.title}</h3>
              <button 
                onClick={() => onDelete(note.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 transition-all p-1"
              >
                <i className="fas fa-trash-alt"></i>
              </button>
            </div>
            <p className="text-slate-600 text-sm whitespace-pre-wrap flex-1 mb-6">
              {note.content}
            </p>
            <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {note.tags.map(tag => (
                  <span key={tag} className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-[10px] text-slate-400 font-medium">
                {new Date(note.updatedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
        {notes.length === 0 && !isAdding && (
          <div className="col-span-full py-20 text-center text-slate-400">
            <i className="fas fa-sticky-note text-5xl mb-4 opacity-20"></i>
            <p className="italic">Your canvas is empty. Start by creating a new note.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NoteModule;
