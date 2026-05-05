import { motion } from "motion/react";
import { TrendingUp, Bell, Users, Eye, BarChart3, Globe2, MessageCircle, Activity, ArrowRight, ShieldCheck, Zap } from "lucide-react";

const Logo = () => (
  <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-tr from-[#0a0a0a] to-[#1a1a1a] flex items-center justify-center border-2 border-slate-700 mx-auto shadow-[0_0_40px_rgba(52,211,153,0.15)] mb-8">
    <div className="absolute inset-0 rounded-full border border-slate-600/50 m-1"></div>
    <div className="flex items-center text-slate-100 font-sans tracking-tighter">
      <span className="text-5xl md:text-6xl font-light">C</span>
      <div className="relative flex flex-col items-center ml-[-4px]">
        <span className="text-5xl md:text-6xl font-medium">K</span>
        <div className="absolute -right-8 top-0 flex items-end gap-[3px] h-full pb-2">
          <div className="w-[3px] h-3 bg-slate-300 rounded-sm"></div>
          <div className="w-[3px] h-5 bg-slate-300 rounded-sm"></div>
          <div className="w-[3px] h-7 bg-slate-300 rounded-sm"></div>
          <div className="w-[3px] h-10 bg-emerald-400 rounded-sm shadow-[0_0_8px_rgba(52,211,153,0.8)] relative">
             <div className="absolute w-[1px] h-14 bg-emerald-400 -top-2 left-1/2 -translate-x-1/2 opacity-70"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const StatCard = ({ title, value, subText, icon: Icon, delay = 0 }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-[#121212] border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-emerald-500/30 transition-colors"
  >
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <Icon size={80} />
    </div>
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2.5 bg-emerald-500/10 rounded-lg text-emerald-400">
        <Icon size={20} />
      </div>
      <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</h3>
    </div>
    <div className="flex items-baseline gap-2 mb-1">
      <span className="text-4xl font-mono font-bold text-white tracking-tight">{value}</span>
    </div>
    <p className="text-emerald-400/80 text-sm font-medium">{subText}</p>
  </motion.div>
);

const PricingCard = ({ title, format, price, features, delay = 0, isPopular = false }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className={`bg-[#121212] border ${isPopular ? 'border-emerald-500/50 shadow-[0_0_30px_rgba(52,211,153,0.1)]' : 'border-slate-800'} rounded-2xl p-8 relative flex flex-col h-full`}
  >
    {isPopular && (
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-black text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-full">
        Хит продаж
      </div>
    )}
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <div className="text-slate-400 text-sm font-mono mb-6 pb-6 border-b border-slate-800">{format}</div>
    <div className="text-3xl font-mono font-bold text-emerald-400 mb-8">{price}</div>
    <ul className="space-y-4 mb-8 flex-grow">
      {features.map((feature: string, idx: number) => (
        <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm">
          <ShieldCheck className="text-emerald-500 shrink-0 mt-0.5" size={18} />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <a
      href="#contact"
      className={`w-full py-3 px-4 rounded-xl font-bold text-center transition-all ${isPopular ? 'bg-emerald-500 text-black hover:bg-emerald-400' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
    >
      Выбрать тариф
    </a>
  </motion.div>
);

export default function App() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-emerald-500/30">
      {/* Background Glows */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-emerald-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute top-[40%] -right-[20%] w-[40%] h-[60%] bg-blue-600/5 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation */}
        <nav className="flex justify-between items-center py-6">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <TrendingUp className="text-emerald-400" />
            <span className="text-white">Crypto<span className="text-emerald-400">Prime</span></span>
          </div>
          <a
            href="#contact"
            onClick={scrollToContact}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Сотрудничество
          </a>
        </nav>

        {/* Hero Section */}
        <section className="pt-20 pb-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <Logo />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 text-emerald-400 text-xs font-mono mb-6 uppercase tracking-widest backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Открыт набор рекламодателей
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 max-w-4xl mx-auto heading-tight">
              Качественный трафик для <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                вашего криптопроекта
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto font-light">
              CryptoPrime — один из самых вовлеченных каналов в нише трейдинга и инвестирования. Захватите внимание аудитории, которая готова инвестировать.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#contact"
                onClick={scrollToContact}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-500 text-black font-bold text-lg hover:bg-emerald-400 hover:scale-105 transition-all shadow-[0_0_20px_rgba(52,211,153,0.3)] flex items-center justify-center gap-2"
              >
                Разместить рекламу <ArrowRight size={20} />
              </a>
            </div>
          </motion.div>
        </section>

        {/* Stats Section from Screenshots */}
        <section className="pb-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Статистика канала</h2>
            <p className="text-slate-400 text-lg">Прозрачные цифры, которым доверяют рекламодатели</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Аудитория"
              value="28.4K"
              subText="+119 за неделю"
              icon={Users}
              delay={0.1}
            />
            <StatCard
              title="Вовлеченность"
              value="97.8%"
              subText="Уведомления включены"
              icon={Bell}
              delay={0.2}
            />
            <StatCard
              title="Охваты"
              value="5.7K"
              subText="Средний просмотр поста"
              icon={Eye}
              delay={0.3}
            />
            <StatCard
              title="Локализация"
              value="92%"
              subText="Русскоязычная аудитория"
              icon={Globe2}
              delay={0.4}
            />
          </div>
        </section>

        {/* Audience / Why Us Section */}
        <section className="pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Почему стоит выбрать <span className="text-emerald-400">CryptoPrime?</span></h2>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                      <Activity size={20} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">Растущая статистика</h3>
                    <p className="text-slate-400">Постоянный приток новых заинтересованных подписчиков и органический рост.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                      <BarChart3 size={20} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">Аномально высокий ERR</h3>
                    <p className="text-slate-400">97.8% подписчиков не выключают уведомления. Ваш пост точно заметят в первые минуты.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                      <Zap size={20} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">Горячая аудитория</h3>
                    <p className="text-slate-400">Трейдеры, инвесторы и крипто-энтузиасты, лояльные к рекомендациям канала.</p>
                  </div>
                </li>
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-b from-[#111] to-[#0a0a0a] rounded-3xl p-8 border border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[80px] rounded-full"></div>
              <div className="mb-8 flex items-end justify-between">
                <div>
                  <div className="text-sm text-slate-400 mb-1">Просмотры постов (7 дней)</div>
                  <div className="text-3xl font-mono text-white">15.0K <span className="text-emerald-400 text-lg">↑ Максимум</span></div>
                </div>
              </div>
              {/* Fake Graph */}
              <div className="h-48 w-full flex items-end gap-2 pb-4 border-b border-slate-800">
                <div className="w-1/6 bg-emerald-500/20 h-[30%] rounded-t-sm relative group"><div className="absolute inset-0 bg-emerald-400/40 opacity-0 group-hover:opacity-100 transition-opacity"></div></div>
                <div className="w-1/6 bg-emerald-500/40 h-[40%] rounded-t-sm relative group"><div className="absolute inset-0 bg-emerald-400/60 opacity-0 group-hover:opacity-100 transition-opacity"></div></div>
                <div className="w-1/6 bg-emerald-400 h-[85%] rounded-t-sm shadow-[0_0_15px_rgba(52,211,153,0.5)] relative group z-10"><div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">Пик</div></div>
                <div className="w-1/6 bg-emerald-500/30 h-[25%] rounded-t-sm relative group"><div className="absolute inset-0 bg-emerald-400/50 opacity-0 group-hover:opacity-100 transition-opacity"></div></div>
                <div className="w-1/6 bg-emerald-500/20 h-[20%] rounded-t-sm relative group"><div className="absolute inset-0 bg-emerald-400/40 opacity-0 group-hover:opacity-100 transition-opacity"></div></div>
                <div className="w-1/6 bg-emerald-500/10 h-[15%] rounded-t-sm relative group"><div className="absolute inset-0 bg-emerald-400/30 opacity-0 group-hover:opacity-100 transition-opacity"></div></div>
              </div>
              <div className="flex justify-between mt-4 text-xs font-mono text-slate-500">
                <span>Апр 29</span>
                <span>Мая 1</span>
                <span>Мая 3</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="pb-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Форматы размещения</h2>
            <p className="text-slate-400 text-lg">Гибкие тарифы для любых маркетинговых задач</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <PricingCard
              title="Базовый"
              format="День закреп / 24ч в ленте"
              price="150$"
              features={[
                "Сутки закрепления в топе канала",
                "24 часа нахождения в ленте",
                "Гарантированный первичный охват",
                "Базовая поддержка менеджера"
              ]}
              delay={0.1}
            />
            <PricingCard
              title="Стандарт"
              format="3 дня публикации / 24ч закреп"
              price="300$"
              isPopular={true}
              features={[
                "Сутки закрепления в топе",
                "Трое суток нахождения в ленте",
                "Увеличенные просмотры поста",
                "Помощь с оформлением поста"
              ]}
              delay={0.2}
            />
            <PricingCard
              title="Долгосрочный"
              format="От 1 месяца / 15 постов"
              price="500$"
              features={[
                "15 рекламных публикаций",
                "Без удаления из ленты канала",
                "Индивидуальный график",
                "Максимальная лояльность аудитории"
              ]}
              delay={0.3}
            />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="pb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-emerald-900/20 border border-emerald-500/30 rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto backdrop-blur-sm relative overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/20 blur-[100px] rounded-full pointer-events-none"></div>
            
            <MessageCircle className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Готовы к сотрудничеству?</h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Свяжитесь со мной напрямую в Telegram, чтобы забронировать свободные даты и обсудить детали вашего проекта.
            </p>
            
            <div className="flex flex-col items-center">
              <div className="inline-flex items-center gap-4 px-8 py-5 rounded-2xl bg-slate-900 border border-emerald-500/50 text-white font-mono text-2xl shadow-[0_0_30px_rgba(52,211,153,0.15)] select-all cursor-text text-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-emerald-400">
                  <path fillRule="evenodd" clipRule="evenodd" d="M22.0233 4.2929C22.2575 3.44754 21.463 2.652 20.6174 2.88372L2.61741 7.81057C1.72793 8.05404 1.6369 9.28723 2.47644 9.66447L7.49969 11.9213L16.2736 6.34757C16.6575 6.10376 17.0628 6.51322 16.8214 6.89943L10.603 16.8485L10.2319 20.9161C10.1388 21.9367 11.4589 22.3789 12.1154 21.554L15.3409 17.5015L19.4678 19.3562C20.2526 19.7088 21.134 19.2662 21.3533 18.4411L24.0233 4.2929H22.0233Z" fill="currentColor"/>
                </svg>
                <span>@tgdsinst</span>
              </div>
              <p className="mt-3 text-emerald-400/80 font-medium text-sm">
                Скопируйте юзернейм для связи в Telegram
              </p>
            </div>
            <p className="mt-6 text-sm text-slate-400">
              Быстрый ответ в рабочие часы (10:00 - 20:00 МСК)
            </p>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-slate-800 text-center text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} CryptoPrime.</p>
          <p>Разработано специально для канала CryptoPrime</p>
        </footer>

      </div>
    </div>
  );
}
