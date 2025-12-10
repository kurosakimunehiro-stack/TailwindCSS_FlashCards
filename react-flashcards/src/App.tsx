import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, CheckCircle, Circle, BookOpen } from 'lucide-react';
import { getAllCards, updateMastered, resetAllMastered, updateNote } from './db/queries';

interface DisplayCard {
  id: number;
  category: string;
  question: string;
  answer: string;
  reference_url: string | null;
  note: string;
  mastered: boolean;
}

export default function FlashcardApp() {
  const [cards, setCards] = useState<DisplayCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // データベースからカードを読み込む
  useEffect(() => {
    const loadCards = async () => {
      const dbCards = await getAllCards();
      const displayCards: DisplayCard[] = dbCards.map(card => ({
        id: card.id,
        category: card.category,
        question: card.question,
        answer: card.answer,
        reference_url: card.reference_url,
        note: card.note || '',
        mastered: card.mastered === 1
      }));
      setCards(displayCards);
      setIsLoading(false);
    };
    loadCards();
  }, []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('すべて');
  const [noteText, setNoteText] = useState('');
  const [isEditingNote, setIsEditingNote] = useState(false);

  const categories = ['すべて', ...Array.from(new Set(cards.map(c => c.category)))];
  
  const filteredCards = selectedCategory === 'すべて' 
    ? cards 
    : cards.filter(c => c.category === selectedCategory);

  const currentCard = filteredCards[currentIndex];
  const progress = (cards.filter(c => c.mastered).length / cards.length) * 100;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((currentIndex + 1) % filteredCards.length);
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setCurrentIndex((currentIndex - 1 + filteredCards.length) % filteredCards.length);
  };

  const toggleMastered = async () => {
    const newMastered = !currentCard.mastered;
    await updateMastered(currentCard.id, newMastered);
    setCards(cards.map(c => 
      c.id === currentCard.id ? { ...c, mastered: newMastered } : c
    ));
  };

  const resetProgress = async () => {
    await resetAllMastered();
    setCards(cards.map(c => ({ ...c, mastered: false })));
  };

  const handleNoteUpdate = async () => {
    await updateNote(currentCard.id, noteText);
    setCards(cards.map(c => 
      c.id === currentCard.id ? { ...c, note: noteText } : c
    ));
    setIsEditingNote(false);
  };

  // カードが変わったときにノートテキストを更新
  useEffect(() => {
    if (currentCard) {
      setNoteText(currentCard.note);
      setIsEditingNote(false);
    }
  }, [currentCard]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">読み込み中...</p>
        </div>
      </div>
    );
  }

  if (filteredCards.length === 0) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">このカテゴリーにカードがありません</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Tailwind CSS 学習
          </h1>
          <p className="text-gray-600">フラッシュカードで効率的に学習しましょう</p>
        </div>

        {/* 進捗バー */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">学習進捗</span>
            <span className="text-sm font-medium text-indigo-600">
              {cards.filter(c => c.mastered).length} / {cards.length} 完了
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-indigo-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* カテゴリー選択 */}
        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* フラッシュカード */}
        <div className="relative mb-6" style={{ perspective: '1000px' }}>
          <div
            onClick={handleFlip}
            className={`relative w-full h-80 md:h-96 cursor-pointer transition-transform duration-500`}
            style={{
              transformStyle: 'preserve-3d',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
            }}
          >
            {/* 表面 - 質問 */}
            <div
              className="absolute w-full h-full bg-white rounded-2xl shadow-xl p-8 flex flex-col justify-center items-center"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              <span className="text-sm font-semibold text-indigo-600 mb-4 px-3 py-1 bg-indigo-50 rounded-full">
                {currentCard.category}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-4">
                {currentCard.question}
              </h2>
              <p className="text-sm text-gray-500 mt-4">クリックして答えを表示</p>
            </div>

            {/* 裏面 - 答え */}
            <div
              className="absolute w-full h-full bg-indigo-600 rounded-2xl shadow-xl p-8 flex flex-col justify-center items-center"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}
            >
              {/* 参照リンク - 左上 */}
              {currentCard.reference_url && (
                <a
                  href={currentCard.reference_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 left-4 p-2 bg-indigo-700 hover:bg-indigo-800 rounded-full transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <BookOpen className="w-5 h-5 text-white" />
                </a>
              )}
              
              <span className="text-sm font-semibold text-white mb-4 px-3 py-1 bg-indigo-700 rounded-full">
                答え
              </span>
              <p className="text-lg md:text-xl text-white text-center leading-relaxed whitespace-pre-line">
                {currentCard.answer}
              </p>
            </div>
          </div>
        </div>

        {/* コントロールボタン */}
        <div className="flex justify-center items-center gap-4 mb-6">
          <button
            onClick={handlePrevious}
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={toggleMastered}
            className={`px-6 py-3 rounded-full font-medium transition-all flex items-center gap-2 ${
              currentCard.mastered
                ? 'bg-green-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            {currentCard.mastered ? (
              <>
                <CheckCircle className="w-5 h-5" />
                理解済み
              </>
            ) : (
              <>
                <Circle className="w-5 h-5" />
                学習中
              </>
            )}
          </button>

          <button
            onClick={handleNext}
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* ノート欄 */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold text-gray-800">ノート</h3>
            {!isEditingNote ? (
              <button
                onClick={() => setIsEditingNote(true)}
                className="px-3 py-1 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
              >
                編集
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleNoteUpdate}
                  className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                >
                  更新
                </button>
                <button
                  onClick={() => {
                    setNoteText(currentCard.note);
                    setIsEditingNote(false);
                  }}
                  className="px-3 py-1 text-sm bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
                >
                  キャンセル
                </button>
              </div>
            )}
          </div>
          {!isEditingNote ? (
            <div className="min-h-[80px] p-3 bg-gray-50 rounded border text-gray-700 whitespace-pre-wrap">
              {currentCard.note || 'ノートを追加するには「編集」をクリックしてください'}
            </div>
          ) : (
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="w-full min-h-[80px] p-3 border rounded resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="ノートを入力してください..."
            />
          )}
        </div>

        {/* カード位置表示 */}
        <div className="text-center mb-4">
          <span className="text-sm text-gray-600">
            {currentIndex + 1} / {filteredCards.length}
          </span>
        </div>

        {/* リセットボタン */}
        <div className="text-center">
          <button
            onClick={resetProgress}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 flex items-center gap-2 mx-auto transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            進捗をリセット
          </button>
        </div>
      </div>
    </div>
  );
}