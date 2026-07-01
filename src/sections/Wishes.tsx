import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageSquare } from 'lucide-react';
import { useScrollReveal, revealVariants } from '../hooks/useScrollReveal';

interface Wish {
  id: string;
  name: string;
  message: string;
  status: string;
  timestamp: string;
}

const Wishes: React.FC = () => {
  const { ref, controls } = useScrollReveal();
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [formData, setFormData] = useState({ name: '', message: '', status: 'Hadir' });

  useEffect(() => {
    const saved = localStorage.getItem('khitanan_wishes');
    if (saved) {
      try {
        setWishes(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing wishes', e);
      }
    } else {
      // Dummy data
      setWishes([
        {
          id: '1',
          name: 'Keluarga Besar Budi',
          message: 'Selamat dikhitan Ubay. Semoga menjadi anak yang sholeh dan berbakti kepada orang tua.',
          status: 'Hadir',
          timestamp: new Date().toISOString()
        }
      ]);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;

    const newWish: Wish = {
      id: Date.now().toString(),
      ...formData,
      timestamp: new Date().toISOString()
    };

    const updatedWishes = [newWish, ...wishes];
    setWishes(updatedWishes);
    localStorage.setItem('khitanan_wishes', JSON.stringify(updatedWishes));
    setFormData({ name: '', message: '', status: 'Hadir' });
  };

  return (
    <section ref={ref} className="py-20 px-6 bg-white">
      <motion.div 
        variants={revealVariants}
        initial="hidden"
        animate={controls}
        className="max-w-3xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-emerald-900 font-bold mb-4">Ucapan & Doa</h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-4"></div>
          <p className="text-gray-600">Tinggalkan pesan untuk ananda Ubay Abizar</p>
        </div>

        <div className="bg-cream/50 rounded-2xl p-6 md:p-8 shadow-inner border border-emerald-900/5 mb-10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Nama Lengkap"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-900/50 bg-white"
                required
              />
            </div>
            <div>
              <textarea
                placeholder="Tulis Ucapan & Doa..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-900/50 bg-white min-h-[100px] resize-y"
                required
              />
            </div>
            <div>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-900/50 bg-white appearance-none"
              >
                <option value="Hadir">Hadir</option>
                <option value="Insya Allah Hadir">Insya Allah Hadir</option>
                <option value="Berhalangan">Berhalangan</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-900 text-white font-semibold py-3 rounded-xl shadow-md hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Kirim Ucapan
            </button>
          </form>
        </div>

        {/* Timeline */}
        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          {wishes.map((wish) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass p-5 rounded-2xl border border-gray-100"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-900/10 flex items-center justify-center shrink-0">
                  <MessageSquare size={18} className="text-emerald-900" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{wish.name}</h4>
                  <div className="flex items-center gap-2 mt-1 mb-2">
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full ${
                      wish.status === 'Hadir' ? 'bg-green-100 text-green-700' :
                      wish.status === 'Insya Allah Hadir' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {wish.status}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(wish.timestamp).toLocaleDateString('id-ID', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">{wish.message}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Wishes;
