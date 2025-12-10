export const initialCards = [
  // 基礎 - セットアップとコンセプト
  ['基礎', 'Tailwind CSSとは何ですか？', 'ユーティリティファーストのCSSフレームワークで、事前定義されたクラスを組み合わせてスタイリングを行います。', 'https://tailwindcss.com/docs/utility-first'],
  ['基礎', 'Tailwindのインストール方法は？', 'npm install -D tailwindcss postcss autoprefixer && npx tailwindcss init', 'https://tailwindcss.com/docs/installation'],
  ['基礎', 'tailwind.config.jsの役割は？', 'Tailwindのカスタマイズ設定ファイル。テーマ、プラグイン、コンテンツパスなどを定義します。', 'https://tailwindcss.com/docs/configuration'],
  ['基礎', 'contentプロパティの設定は？', 'Tailwindが使用されているファイルのパスを指定。例: ["./src/**/*.{js,jsx,ts,tsx}"]', 'https://tailwindcss.com/docs/content-configuration'],
  ['基礎', '@tailwindディレクティブとは？', 'CSSファイルに記述してTailwindのスタイルを読み込む。@tailwind base; @tailwind components; @tailwind utilities;', 'https://tailwindcss.com/docs/functions-and-directives'],
  
  // レイアウト - Display
  ['レイアウト', 'flexコンテナの作り方は？', 'class="flex"でFlexboxコンテナを作成します。', 'https://tailwindcss.com/docs/display#flex'],
  ['レイアウト', 'gridコンテナの作り方は？', 'class="grid"でGridコンテナを作成します。', 'https://tailwindcss.com/docs/display#grid'],
  ['レイアウト', '要素を非表示にするには？', 'class="hidden"で要素を非表示にします。', 'https://tailwindcss.com/docs/display#hidden'],
  ['レイアウト', 'インラインブロック要素にするには？', 'class="inline-block"を使用します。', 'https://tailwindcss.com/docs/display#inline-block'],
  ['レイアウト', 'ブロック要素にするには？', 'class="block"を使用します。', 'https://tailwindcss.com/docs/display#block'],
  
  // レイアウト - Flexbox
  ['レイアウト', 'flex要素を中央揃えにするには？', 'class="flex items-center justify-center"を使用します。', 'https://tailwindcss.com/docs/justify-content'],
  ['レイアウト', 'flex要素を縦方向に配置するには？', 'class="flex flex-col"を使用します。', 'https://tailwindcss.com/docs/flex-direction'],
  ['レイアウト', 'flex要素の折り返しを有効にするには？', 'class="flex flex-wrap"を使用します。', 'https://tailwindcss.com/docs/flex-wrap'],
  ['レイアウト', 'flex要素間にスペースを均等配置するには？', 'class="flex justify-between"または"justify-around"を使用します。', 'https://tailwindcss.com/docs/justify-content'],
  ['レイアウト', 'flex要素を右寄せにするには？', 'class="flex justify-end"を使用します。', 'https://tailwindcss.com/docs/justify-content'],
  
  // レイアウト - Grid
  ['レイアウト', '3カラムのグリッドを作るには？', 'class="grid grid-cols-3"を使用します。', 'https://tailwindcss.com/docs/grid-template-columns'],
  ['レイアウト', 'グリッドの間隔を設定するには？', 'class="gap-4"でグリッドアイテム間の間隔を設定します。', 'https://tailwindcss.com/docs/gap'],
  ['レイアウト', 'グリッドアイテムを2列分広げるには？', 'class="col-span-2"を使用します。', 'https://tailwindcss.com/docs/grid-column'],
  ['レイアウト', 'レスポンシブなグリッドカラムは？', 'class="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"のように指定します。', 'https://tailwindcss.com/docs/grid-template-columns'],
  ['レイアウト', 'グリッドの自動配置は？', 'class="grid-flow-row"または"grid-flow-col"を使用します。', 'https://tailwindcss.com/docs/grid-auto-flow'],
  
  // スペーシング - Padding & Margin
  ['スペーシング', 'パディングを全方向に設定するには？', 'class="p-4"を使用します。数値は4の倍数（4=1rem）です。', 'https://tailwindcss.com/docs/padding'],
  ['スペーシング', '上下のパディングだけ設定するには？', 'class="py-4"を使用します。', 'https://tailwindcss.com/docs/padding'],
  ['スペーシング', '左右のパディングだけ設定するには？', 'class="px-4"を使用します。', 'https://tailwindcss.com/docs/padding'],
  ['スペーシング', 'マージンを全方向に設定するには？', 'class="m-4"を使用します。', 'https://tailwindcss.com/docs/margin'],
  ['スペーシング', '要素を中央揃えにするマージンは？', 'class="mx-auto"を使用します。', 'https://tailwindcss.com/docs/margin'],
  ['スペーシング', '負のマージンを設定するには？', 'class="-m-4"のようにマイナス記号を付けます。', 'https://tailwindcss.com/docs/margin'],
  ['スペーシング', 'スペースユーティリティとは？', 'class="space-x-4"で子要素間に水平スペースを設定します。', 'https://tailwindcss.com/docs/space'],
  
  // サイジング
  ['サイジング', '幅を100%にするには？', 'class="w-full"を使用します。', 'https://tailwindcss.com/docs/width'],
  ['サイジング', '固定幅を設定するには？', 'class="w-64"のように指定します（64=16rem）。', 'https://tailwindcss.com/docs/width'],
  ['サイジング', '高さを画面全体にするには？', 'class="h-screen"を使用します。', 'https://tailwindcss.com/docs/height'],
  ['サイジング', '最小幅を設定するには？', 'class="min-w-0"や"min-w-full"を使用します。', 'https://tailwindcss.com/docs/min-width'],
  ['サイジング', '最大幅を設定するには？', 'class="max-w-md"や"max-w-screen-lg"を使用します。', 'https://tailwindcss.com/docs/max-width'],
  
  // タイポグラフィ
  ['タイポグラフィ', 'フォントサイズを設定するには？', 'class="text-sm"、"text-base"、"text-lg"などを使用します。', 'https://tailwindcss.com/docs/font-size'],
  ['タイポグラフィ', 'フォントの太さを変更するには？', 'class="font-bold"、"font-semibold"、"font-light"などを使用します。', 'https://tailwindcss.com/docs/font-weight'],
  ['タイポグラフィ', 'テキストを中央揃えにするには？', 'class="text-center"を使用します。', 'https://tailwindcss.com/docs/text-align'],
  ['タイポグラフィ', 'テキストの色を変更するには？', 'class="text-blue-500"のように指定します。', 'https://tailwindcss.com/docs/text-color'],
  ['タイポグラフィ', '行間を設定するには？', 'class="leading-relaxed"や"leading-tight"を使用します。', 'https://tailwindcss.com/docs/line-height'],
  ['タイポグラフィ', '文字間隔を設定するには？', 'class="tracking-wide"や"tracking-tight"を使用します。', 'https://tailwindcss.com/docs/letter-spacing'],
  ['タイポグラフィ', 'テキストを大文字にするには？', 'class="uppercase"を使用します。', 'https://tailwindcss.com/docs/text-transform'],
  ['タイポグラフィ', 'テキストを切り詰めるには？', 'class="truncate"で1行に切り詰め、省略記号を表示します。', 'https://tailwindcss.com/docs/text-overflow'],
  
  // 背景
  ['背景', '背景色を設定するには？', 'class="bg-blue-500"のように指定します。', 'https://tailwindcss.com/docs/background-color'],
  ['背景', 'グラデーション背景を作るには？', 'class="bg-gradient-to-r from-blue-500 to-purple-500"を使用します。', 'https://tailwindcss.com/docs/background-image'],
  ['背景', '背景画像を設定するには？', 'tailwind.config.jsでカスタム背景画像を定義するか、任意のCSSを使用します。', 'https://tailwindcss.com/docs/background-image'],
  ['背景', '背景の不透明度を変更するには？', 'class="bg-opacity-50"を使用します。', 'https://tailwindcss.com/docs/background-color'],
  
  // ボーダー
  ['ボーダー', 'ボーダーを追加するには？', 'class="border"でデフォルトの1pxボーダーを追加します。', 'https://tailwindcss.com/docs/border-width'],
  ['ボーダー', 'ボーダーの色を変更するには？', 'class="border-blue-500"を使用します。', 'https://tailwindcss.com/docs/border-color'],
  ['ボーダー', '角を丸くするには？', 'class="rounded"や"rounded-lg"を使用します。', 'https://tailwindcss.com/docs/border-radius'],
  ['ボーダー', '完全な円形にするには？', 'class="rounded-full"を使用します。', 'https://tailwindcss.com/docs/border-radius'],
  ['ボーダー', '特定の辺だけボーダーを付けるには？', 'class="border-t"、"border-r"、"border-b"、"border-l"を使用します。', 'https://tailwindcss.com/docs/border-width'],
  
  // エフェクト
  ['エフェクト', 'シャドウを追加するには？', 'class="shadow"、"shadow-md"、"shadow-lg"などを使用します。', 'https://tailwindcss.com/docs/box-shadow'],
  ['エフェクト', '不透明度を変更するには？', 'class="opacity-50"を使用します（0-100）。', 'https://tailwindcss.com/docs/opacity'],
  ['エフェクト', 'ぼかし効果を追加するには？', 'class="blur"や"blur-sm"を使用します。', 'https://tailwindcss.com/docs/blur'],
  ['エフェクト', 'ドロップシャドウを追加するには？', 'class="drop-shadow-lg"を使用します。', 'https://tailwindcss.com/docs/drop-shadow'],
  
  // トランジション & アニメーション
  ['アニメーション', 'トランジションを追加するには？', 'class="transition"でデフォルトのトランジションを追加します。', 'https://tailwindcss.com/docs/transition-property'],
  ['アニメーション', 'トランジションの時間を設定するには？', 'class="duration-300"や"duration-500"を使用します。', 'https://tailwindcss.com/docs/transition-duration'],
  ['アニメーション', 'イージング関数を設定するには？', 'class="ease-in"、"ease-out"、"ease-in-out"を使用します。', 'https://tailwindcss.com/docs/transition-timing-function'],
  ['アニメーション', 'スピンアニメーションを追加するには？', 'class="animate-spin"を使用します。', 'https://tailwindcss.com/docs/animation'],
  ['アニメーション', 'パルスアニメーションを追加するには？', 'class="animate-pulse"を使用します。', 'https://tailwindcss.com/docs/animation'],
  ['アニメーション', 'バウンスアニメーションを追加するには？', 'class="animate-bounce"を使用します。', 'https://tailwindcss.com/docs/animation'],
  
  // トランスフォーム
  ['トランスフォーム', '要素を拡大縮小するには？', 'class="scale-110"や"scale-75"を使用します。', 'https://tailwindcss.com/docs/scale'],
  ['トランスフォーム', '要素を回転させるには？', 'class="rotate-45"や"rotate-90"を使用します。', 'https://tailwindcss.com/docs/rotate'],
  ['トランスフォーム', '要素を移動させるには？', 'class="translate-x-4"や"translate-y-2"を使用します。', 'https://tailwindcss.com/docs/translate'],
  ['トランスフォーム', '要素を傾けるには？', 'class="skew-x-12"や"skew-y-6"を使用します。', 'https://tailwindcss.com/docs/skew'],
  
  // レスポンシブデザイン
  ['レスポンシブ', 'レスポンシブブレークポイントは？', 'sm(640px)、md(768px)、lg(1024px)、xl(1280px)、2xl(1536px)', 'https://tailwindcss.com/docs/responsive-design'],
  ['レスポンシブ', 'モバイルで非表示、デスクトップで表示するには？', 'class="hidden md:block"を使用します。', 'https://tailwindcss.com/docs/responsive-design'],
  ['レスポンシブ', 'レスポンシブなテキストサイズは？', 'class="text-sm md:text-base lg:text-lg"のように指定します。', 'https://tailwindcss.com/docs/responsive-design'],
  ['レスポンシブ', 'カスタムブレークポイントの追加方法は？', 'tailwind.config.jsのtheme.screensで定義します。', 'https://tailwindcss.com/docs/screens'],
  
  // 状態バリアント
  ['状態', 'ホバー時のスタイルを設定するには？', 'class="hover:bg-blue-500"のようにhover:プレフィックスを使用します。', 'https://tailwindcss.com/docs/hover-focus-and-other-states'],
  ['状態', 'フォーカス時のスタイルを設定するには？', 'class="focus:ring-2"のようにfocus:プレフィックスを使用します。', 'https://tailwindcss.com/docs/hover-focus-and-other-states'],
  ['状態', 'アクティブ時のスタイルを設定するには？', 'class="active:scale-95"のようにactive:プレフィックスを使用します。', 'https://tailwindcss.com/docs/hover-focus-and-other-states'],
  ['状態', '無効状態のスタイルを設定するには？', 'class="disabled:opacity-50"を使用します。', 'https://tailwindcss.com/docs/hover-focus-and-other-states'],
  ['状態', 'グループホバーを使うには？', '親に"group"、子に"group-hover:text-blue-500"を指定します。', 'https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-parent-state'],
  
  // ダークモード
  ['ダークモード', 'ダークモードを有効にするには？', 'tailwind.config.jsでdarkMode: "class"または"media"を設定します。', 'https://tailwindcss.com/docs/dark-mode'],
  ['ダークモード', 'ダークモード時のスタイルを設定するには？', 'class="dark:bg-gray-800"のようにdark:プレフィックスを使用します。', 'https://tailwindcss.com/docs/dark-mode'],
  ['ダークモード', 'ダークモードの切り替え方法は？', 'classモードの場合、htmlタグに"dark"クラスを追加/削除します。', 'https://tailwindcss.com/docs/dark-mode'],
  
  // ポジショニング
  ['ポジショニング', '絶対配置にするには？', 'class="absolute"を使用します。親要素は"relative"にします。', 'https://tailwindcss.com/docs/position'],
  ['ポジショニング', '固定配置にするには？', 'class="fixed"を使用します。', 'https://tailwindcss.com/docs/position'],
  ['ポジショニング', '相対配置にするには？', 'class="relative"を使用します。', 'https://tailwindcss.com/docs/position'],
  ['ポジショニング', 'スティッキー配置にするには？', 'class="sticky top-0"を使用します。', 'https://tailwindcss.com/docs/position'],
  ['ポジショニング', '要素を右上に配置するには？', 'class="absolute top-0 right-0"を使用します。', 'https://tailwindcss.com/docs/top-right-bottom-left'],
  ['ポジショニング', 'z-indexを設定するには？', 'class="z-10"や"z-50"を使用します。', 'https://tailwindcss.com/docs/z-index'],
  
  // カスタマイズ
  ['カスタマイズ', 'カスタムカラーを追加するには？', 'tailwind.config.jsのtheme.extend.colorsで定義します。', 'https://tailwindcss.com/docs/customizing-colors'],
  ['カスタマイズ', 'カスタムスペーシングを追加するには？', 'tailwind.config.jsのtheme.extend.spacingで定義します。', 'https://tailwindcss.com/docs/customizing-spacing'],
  ['カスタマイズ', 'カスタムフォントを追加するには？', 'tailwind.config.jsのtheme.extend.fontFamilyで定義します。', 'https://tailwindcss.com/docs/font-family'],
  ['カスタマイズ', 'プラグインを追加するには？', 'tailwind.config.jsのpluginsセクションで追加します。', 'https://tailwindcss.com/docs/plugins'],
  ['カスタマイズ', '@applyディレクティブとは？', 'CSSファイル内でTailwindクラスを再利用できます。例: @apply flex items-center;', 'https://tailwindcss.com/docs/reusing-styles'],
  
  // フォーム
  ['フォーム', 'インプットのスタイリングは？', 'class="border rounded px-3 py-2 focus:outline-none focus:ring-2"を使用します。', 'https://tailwindcss.com/docs/border-width'],
  ['フォーム', 'ボタンのスタイリングは？', 'class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"を使用します。', 'https://tailwindcss.com/docs/background-color'],
  ['フォーム', 'フォーカスリングを追加するには？', 'class="focus:ring-2 focus:ring-blue-500"を使用します。', 'https://tailwindcss.com/docs/ring-width'],
  ['フォーム', 'プレースホルダーのスタイルを変更するには？', 'class="placeholder:text-gray-400"を使用します。', 'https://tailwindcss.com/docs/hover-focus-and-other-states#placeholder-text'],
  
  // ユーティリティ
  ['ユーティリティ', 'カーソルを変更するには？', 'class="cursor-pointer"や"cursor-not-allowed"を使用します。', 'https://tailwindcss.com/docs/cursor'],
  ['ユーティリティ', 'ユーザー選択を無効にするには？', 'class="select-none"を使用します。', 'https://tailwindcss.com/docs/user-select'],
  ['ユーティリティ', 'ポインターイベントを無効にするには？', 'class="pointer-events-none"を使用します。', 'https://tailwindcss.com/docs/pointer-events'],
  ['ユーティリティ', 'オーバーフローを制御するには？', 'class="overflow-hidden"、"overflow-auto"、"overflow-scroll"を使用します。', 'https://tailwindcss.com/docs/overflow'],
  ['ユーティリティ', 'スクロールバーを非表示にするには？', 'class="scrollbar-hide"（プラグイン必要）またはカスタムCSSを使用します。', 'https://tailwindcss.com/docs/overflow'],
  
  // コンテナ
  ['コンテナ', 'コンテナクラスとは？', 'class="container"でレスポンシブな最大幅コンテナを作成します。', 'https://tailwindcss.com/docs/container'],
  ['コンテナ', 'コンテナを中央揃えにするには？', 'class="container mx-auto"を使用します。', 'https://tailwindcss.com/docs/container'],
  ['コンテナ', 'コンテナにパディングを追加するには？', 'class="container mx-auto px-4"を使用します。', 'https://tailwindcss.com/docs/container'],
];
