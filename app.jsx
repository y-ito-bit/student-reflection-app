const { useState, useEffect, useRef } = React;

const questions = [
  { id: 1, text: "自ら取り組みを行う意義を見出す", category: "主体性" },
  { id: 2, text: "自らやることを決める", category: "主体性" },
  { id: 3, text: "自らの考えていることを話す", category: "主体性" },
  { id: 4, text: "仲間や他者への発言や行動に責任を持つ", category: "主体性" },
  { id: 5, text: "疑問やつまずきを自ら解決しようとする", category: "主体性" },
  { id: 6, text: "地域や社会の「これまで」や「現状」を調べる", category: "課題発見" },
  { id: 7, text: "当事者や対象者の声を聞く", category: "課題発見" },
  { id: 8, text: "調べたことや対象者の声から課題を分析する", category: "課題発見" },
  { id: 9, text: "分析に基づいて取り組む問題を見出す", category: "課題発見" },
  { id: 10, text: "報告、連絡、相談など基礎的なコミュニケーションを実践する", category: "対話力" },
  { id: 11, text: "仲間と信頼関係を築くためのコミュニケーションをとる", category: "対話力" },
  { id: 12, text: "地域や当事者と信頼関係を築くためのコミュニケーションをとる", category: "対話力" },
  { id: 13, text: "メンター、教務課、地域の応援してくれる方と信頼関係を築くためのコミュニケーションをとる", category: "対話力" },
  { id: 14, text: "地域や当事者と話し合い、自分たちと相手が納得できる合意をつくる", category: "対話力" },
  { id: 15, text: "課題に対して効果をあげている先行例などを調べる", category: "計画・実行" },
  { id: 16, text: "課題に対して考えうる取り組みの仮説をたてる", category: "計画・実行" },
  { id: 17, text: "仮説に基づき取組みや到達点を提案する、プレゼンする", category: "計画・実行" },
  { id: 18, text: "取組みを実現するためのスケジュールをたてる", category: "計画・実行" },
  { id: 19, text: "取組みを実現するため関係者から資源をひきだす", category: "計画・実行" },
  { id: 20, text: "実行した行動に対して振り返り、改善や中止を行う", category: "計画・実行" },
  { id: 21, text: "活動や成果についてブログやSNSなどを通じて発信する", category: "計画・実行" },
  { id: 22, text: "メンバーの個別の事情や状況について話を聴き、尊重する", category: "チームワーク" },
  { id: 23, text: "メンバーの悩みや不安、行動をサポートする", category: "チームワーク" },
  { id: 24, text: "チームに意見や行動が生まれるような雰囲気、環境をつくる", category: "チームワーク" },
  { id: 25, text: "メンバーやチームに問題が起きた際にそれらを解決するような働きかけをする", category: "チームワーク" },
  { id: 26, text: "チームの中で自分の貢献の仕方や役割を見出し、行動することができる", category: "チームワーク" }
];

const categories = ["主体性", "課題発見", "対話力", "計画・実行", "チームワーク"];

function App() {
  const [screen, setScreen] = useState('login'); // login, quiz, result, chat
  const [user, setUser] = useState({ name: '', passcode: '' });
  const [answers, setAnswers] = useState({});
  const [weakCategoryId, setWeakCategoryId] = useState('');

  // ログイン画面
  const renderLogin = () => (
    <div className="flex flex-col items-center justify-center flex-1 p-6 slide-in-right">
      <div className="glass-panel p-8 rounded-3xl shadow-xl w-full max-w-md space-y-6 text-center">
        <div className="w-20 h-20 bg-pink-100 rounded-full mx-auto flex items-center justify-center mb-4">
          <span className="text-3xl">✨</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-800">学生活動振り返り</h1>
        <p className="text-sm text-gray-500">デモ版：ローカル保存で動作します</p>
        
        <div className="space-y-4 pt-4">
          <input
            type="text"
            placeholder="お名前を入力"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all bg-white/50"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />
          <input
            type="password"
            placeholder="パスコード (任意の数字)"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all bg-white/50"
            value={user.passcode}
            onChange={(e) => setUser({ ...user, passcode: e.target.value })}
          />
          <button 
            onClick={() => { if(user.name) setScreen('quiz') }}
            className="w-full bg-gradient-to-r from-pink-400 to-purple-400 text-white font-bold py-3 rounded-btn hover:from-pink-500 hover:to-purple-500 shadow-lg mt-4"
          >
            振り返りをはじめる
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="app-container">
      {screen === 'login' && renderLogin()}
      {screen === 'quiz' && <QuizScreen setScreen={setScreen} answers={answers} setAnswers={setAnswers} />}
      {screen === 'result' && <ResultScreen setScreen={setScreen} answers={answers} setWeakCategoryId={setWeakCategoryId} />}
      {screen === 'chat' && <ChatScreen setScreen={setScreen} weakCategoryId={weakCategoryId} userName={user.name} />}
    </div>
  );
}

// 質問画面
function QuizScreen({ setScreen, answers, setAnswers }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const handleAnswer = (value) => {
    if (animating) return;
    setAnswers(prev => ({ ...prev, [questions[currentIndex].id]: value }));
    setAnimating(true);
    
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(v => v + 1);
        setAnimating(false);
      } else {
        setScreen('result');
      }
    }, 400); // アニメーション待機
  };

  const progress = ((currentIndex) / questions.length) * 100;

  return (
    <div className="flex flex-col flex-1 p-6 relative">
      <div className="w-full bg-white/50 rounded-full h-2 mb-8 mt-4 shadow-inner">
        <div className="bg-gradient-to-r from-pink-400 to-purple-400 h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div className="flex-1 flex flex-col justify-center items-center">
        <div key={currentIndex} className={`w-full max-w-md ${animating ? 'slide-out-left' : 'slide-in-right'}`}>
          <div className="glass-panel p-8 rounded-3xl shadow-lg mb-8 text-center min-h-[200px] flex flex-col justify-center">
            <span className="text-xs font-bold text-purple-400 mb-2">{questions[currentIndex].category}</span>
            <h2 className="text-xl font-bold text-gray-800 leading-relaxed">
              {questions[currentIndex].text}
            </h2>
          </div>
          
          <div className="space-y-3">
            {[
              { val: 5, label: "とてもよくできている" },
              { val: 4, label: "できている" },
              { val: 3, label: "どちらともいえない" },
              { val: 2, label: "あまりできていない" },
              { val: 1, label: "まったくできていない" }
            ].map(opt => (
              <button 
                key={opt.val}
                onClick={() => handleAnswer(opt.val)}
                className="option-btn text-gray-700"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="text-center text-gray-400 mt-6 font-bold">
        {currentIndex + 1} <span className="text-sm font-normal">/ {questions.length}</span>
      </div>
    </div>
  );
}

// 結果画面
function ResultScreen({ setScreen, answers, setWeakCategoryId }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  
  // カテゴリごとの平均点を計算
  const catScores = categories.map(cat => {
    const qs = questions.filter(q => q.category === cat);
    const sum = qs.reduce((acc, q) => acc + (answers[q.id] || 0), 0);
    return sum / qs.length;
  });

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) chartInstance.current.destroy();
      
      const ctx = chartRef.current.getContext('2d');
      chartInstance.current = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: categories,
          datasets: [{
            label: 'あなたのスキルバランス',
            data: catScores,
            backgroundColor: 'rgba(236, 72, 153, 0.2)', // Pink-500
            borderColor: 'rgba(236, 72, 153, 1)',
            borderWidth: 2,
            pointBackgroundColor: 'rgba(168, 85, 247, 1)', // Purple-500
            pointRadius: 4,
          }]
        },
        options: {
          scales: {
            r: {
              angleLines: { color: 'rgba(0,0,0,0.1)' },
              grid: { color: 'rgba(0,0,0,0.05)' },
              pointLabels: { font: { family: 'Kosugi Maru', size: 12 }, color: '#4b5563' },
              ticks: { min: 0, max: 5, stepSize: 1, display: false }
            }
          },
          plugins: { legend: { display: false } }
        }
      });
    }
  }, []);

  // 弱みの特定
  let minScore = Math.min(...catScores);
  let weakIndex = catScores.indexOf(minScore);
  const weakCat = categories[weakIndex];

  return (
    <div className="flex flex-col flex-1 p-6 slide-in-right overflow-y-auto chat-scroll">
      <h2 className="text-2xl font-bold text-center text-gray-800 mt-4 mb-2">振り返り結果</h2>
      <p className="text-center text-gray-500 text-sm mb-6">あなたの活動の傾向と強み・弱み</p>
      
      <div className="glass-panel p-6 rounded-3xl shadow-lg mb-6 flex justify-center">
        <canvas ref={chartRef} width="400" height="400" className="max-w-full h-auto"></canvas>
      </div>

      <div className="glass-panel p-6 rounded-3xl shadow-lg mb-8 bg-purple-50/50">
        <h3 className="text-lg font-bold text-purple-700 mb-2">🎓 ミニフィードバック</h3>
        <p className="text-gray-700 leading-relaxed text-sm">
          お疲れ様でした！全体的に良く取り組めていますね。<br/>
          特に<strong>{categories[catScores.indexOf(Math.max(...catScores))]}</strong>が得意なようです。<br/><br/>
          一方で、<strong>{weakCat}</strong>に関して少し課題を感じているかもしれません。
          この部分を補うために、AI相談ボットと一緒に少し深掘り（リフレクション）してみましょうか？
        </p>
      </div>

      <button 
        onClick={() => {
          setWeakCategoryId(weakCat);
          setScreen('chat');
        }}
        className="w-full bg-gradient-to-r from-purple-400 to-indigo-400 text-white font-bold py-4 rounded-btn hover:from-purple-500 hover:to-indigo-500 shadow-xl mb-4"
      >
        内省チャットへ進む
      </button>
    </div>
  );
}

// チャット・リフレクション画面
function ChatScreen({ setScreen, weakCategoryId, userName }) {
  const [messages, setMessages] = useState([
    { isAi: true, text: `こんにちは、${userName || 'ゲスト'}さん！先ほどの振り返りで「${weakCategoryId}」の部分に課題を感じていたようですね。具体的にどんな時に難しさを感じましたか？` }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { isAi: false, text: input }]);
    const currentInput = input;
    setInput('');
    
    // AIのダミー返答
    setTimeout(() => {
      const dummyReplies = [
        "なるほど、そういった状況だったのですね。",
        "それは誰かに相談してみましたか？",
        "その経験から、次はどうすれば良くなると思いますか？",
        "素晴らしい気づきですね！"
      ];
      const reply = dummyReplies[Math.floor(Math.random() * dummyReplies.length)];
      setMessages(prev => [...prev, { isAi: true, text: reply }]);
    }, 1000);
  };

  const handleExportMail = () => {
    const text = messages.map(m => `[${m.isAi ? 'AI' : userName}]: ${m.text}`).join('\n\n');
    const mailto = `mailto:?subject=活動リフレクションの記録&body=${encodeURIComponent(text)}`;
    window.location.href = mailto;
  };

  return (
    <div className="flex flex-col h-screen slide-in-right">
      <div className="p-4 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between shadow-sm z-10">
        <button onClick={() => setScreen('result')} className="text-gray-400 hover:text-gray-600">
          ◀ 戻る
        </button>
        <h2 className="font-bold text-gray-700 text-center">内省チャット</h2>
        <button onClick={handleExportMail} className="text-xs font-bold text-pink-500 border border-pink-200 bg-pink-50 px-3 py-1 rounded-full hover:bg-pink-100">
          メール送信
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 chat-scroll bg-gray-50/30">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.isAi ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-[75%] p-4 rounded-2xl text-sm ${
              m.isAi 
                ? 'bg-white border border-gray-100 text-gray-700 rounded-tl-none shadow-sm' 
                : 'bg-gradient-to-br from-pink-400 to-purple-400 text-white rounded-tr-none shadow-md'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex items-center gap-2 max-w-md mx-auto">
          <input
            type="text"
            className="flex-1 px-4 py-3 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-300 transition-all text-sm"
            placeholder="メッセージを入力..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            className="bg-purple-500 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-purple-600 shadow-md transition-all"
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
