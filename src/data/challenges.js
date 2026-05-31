export const challenges = [
  {
    id: 1,
    title: "はじめてのBase64",
    category: "Crypto",
    difficulty: "easy",
    points: 50,
    description: "以下の文字列をデコードしてフラグを見つけよう。\n\nFkFHe3diZWxjb21lX3RvX0hBQ0tGTEFHfQ==",
    hints: [
      "Base64はアルファベット・数字・記号で構成されるエンコード方式です",
      "ブラウザのコンソール（F12）で atob('文字列') を実行してみよう",
    ],
    flag: "FLAG{welcome_to_HACKFLAG}",
    solvedCount: 128,
  },
  {
    id: 2,
    title: "隠された文字",
    category: "Forensics",
    difficulty: "easy",
    points: 75,
    description: "このページのソースコードの中にフラグが隠されている。\n\n<!-- FLAG{inspect_the_source} -->",
    hints: [
      "ブラウザの開発者ツール（F12）を開いてみよう",
      "HTMLのコメント <!-- --> の中を探してみよう",
    ],
    flag: "FLAG{inspect_the_source}",
    solvedCount: 95,
  },
  {
    id: 3,
    title: "シーザー暗号",
    category: "Crypto",
    difficulty: "medium",
    points: 120,
    description: "古代ローマの将軍も使った暗号で暗号化されている。解読せよ。\n\nIODJ{fdhvdu憂bflskhu}",
    hints: [
      "シーザー暗号はアルファベットを一定数ずらす暗号です",
      "ROT3（3文字ずらし）を試してみよう",
    ],
    flag: "FLAG{caesar_cipher}",
    solvedCount: 47,
  },
  {
    id: 4,
    title: "QRコードの謎",
    category: "Forensics",
    difficulty: "medium",
    points: 150,
    description: "次のURLにアクセスするとQRコードが表示される。スマホのカメラで読み取ってフラグを手に入れよう。\n\nhttps://api.qrserver.com/v1/create-qr-code/?size=200x200&data=FLAG{qr_master}",
    hints: [
      "スマホのカメラアプリでQRコードを読み取れます",
      "QRコードの内容がそのままフラグになっています",
    ],
    flag: "FLAG{qr_master}",
    solvedCount: 62,
  },
  {
    id: 5,
    title: "バイナリの壁",
    category: "Crypto",
    difficulty: "hard",
    points: 300,
    description: "01000110 01001100 01000001 01000111 01111011 01100010 01101001 01101110 01100001 01110010 01111001 01111101",
    hints: [
      "0と1の羅列はバイナリ（2進数）です",
      "8ビットで1文字を表しています",
      "各8ビットをASCIIコードに変換しよう",
    ],
    flag: "FLAG{binary}",
    solvedCount: 23,
  },
];

export const categories = ["すべて", "Crypto", "Forensics", "Web", "Pwn"];
export const difficulties = { easy: "初級", medium: "中級", hard: "上級" };
export const difficultyColors = {
  easy: "#4caf50",
  medium: "#ff9800",
  hard: "#f44336",
};
