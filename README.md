# サンプル（プロダクト名）

[![IMAGE ALT TEXT HERE](https://jphacks.com/wp-content/uploads/2025/05/JPHACKS2025_ogp.jpg)](https://www.youtube.com/watch?v=lA9EluZugD8)

・製品概要

konnni は、今日のタスクを「やった／まだ」を仲間と共有し、モチベーションを自然に高めることを目的としたアプリです。個人では続きにくい行動も、仲間の進捗が見えることで「自分もやろう」につながります。

・背景（製品開発のきっかけ・課題等）

多くの習慣化アプリは個人管理に寄っており、継続の原動力である「他者からのゆるい視線・共感」が弱いと感じました。そこで、見える化 × 共感 を軸に、仲間との進捗共有を中心に据えたアプリを開発しました。

・製品説明（具体的な製品の説明）

ユーザーは習慣・タスク（勉強、運動、日記など）を登録します。
その日の実行結果をワンタップで記録（達成／未達）。
グループタイムラインに各メンバーの「今日の実行状況」と短いコメントが並びます。
達成・未達の通知や、仲間からのスタンプ／コメントで緩やかな相互支援が生まれます。

・特長

共有タイムラインで「今日やったか」が一目でわかる
グループ内の実行状況を日ごとに一覧化。誰が取り組んでいるかが可視化され、心理的ハードルを下げます。
シンプルで負担のない操作
登録・記録・共有の3動作に絞り、日々の利用コストを最小化。

・解決できること

一人では続けづらいタスクを、仲間の存在で前向きに継続できます。
進捗の可視化により振り返りが容易になります。
SNSのような競争ではなく、共に続ける関係性を形成できます。

・今後の展望

リマインド機能

・注力したこと（こだわり等）

見える化 × 共感 を実現する最小限のUI。

・リポジトリ構成
├── LICENSE
    ├── README.md          <- The top-level README for developers using this project.
    ├── data
    │   ├── external       <- 外部データソースから取得したデータ（抽出前のDEAPを配置）
    │   └── processed      <- 最終的に使用するデータ（モデルの学習に使用する特徴量やラベルの入力先/出力先に指定）
    │
    ├── models             <- 学習の過程で生成された最良モデルの出力先に指定
    │
    ├── notebooks          <- Google Drive上で使用するJupyter notebooksを保存．詳細はnotebooks/README.mdを参照．
    │   └── other          <- その他のnotebookを保存．（M1の頃に試行錯誤してボツになったものなど）
    │
    ├── reports            <- Generated analysis as HTML, PDF, LaTeX, etc.
    │   ├── results        <- 実験結果（モデル性能の評価結果の出力先に指定．）
    │   └── figures        <- 実験結果を可視化した図（学習曲線の出力先に指定．）
    │
    ├── requirements.txt   <- The requirements file for reproducing the analysis environment, e.g.
    │                         generated with `pip freeze > requirements.txt`
    │
    ├── src                <- 研究で使用する全てのソースコードを配置．
    │   ├── config.py      <- 実験に関する設定値を定義．（DEAPにおける被験者数やチャンネル数など）
    │   │
    │   ├── data           <- ダウンロードやデータ定義を行うスクリプトを配置．
    │   │   └── make_label <- DEAPデータセットからラベルを定義するスクリプト
    │   │       │── 2class_fixed.py <- 5を閾値として2クラス分類のラベルを定義するスクリプト
    │   │       └── 2class_median.py <- 評価の中央値を閾値として2クラス分類のラベルを定義するスクリプト
    │   │
    │   ├── features       <- 未処理のデータを特徴量に変換するスクリプトを配置．
    │   │   ├── psd.py     <- パワースペクトル密度を特徴量に変換するスクリプト
    │   │   └── stat_energy_features.py <- 統計的特徴量とエネルギー特徴量を抽出するスクリプト
    │   │
    │   ├── models         <- モデルの学習と予測を行うスクリプトを配置．
    │   │   ├── keras      <- kerasを用いた実装（主に勾配降下法に基づいた一般的な機械学習モデルを検証するために使用）
    │   │   ├── pytorch    <- pytorchを用いた実装（主に郡知能に基づいたモデルパラーメタの最適化を検証するために使用）
    │   │   └── optimize   <- ハイパーパラメータの最適化を行うスクリプト
    │   │
    │   └── visualization  <- モデルの学習曲線や予測結果を可視化するスクリプトを配置．
    │
    └── tox.ini            <- tox file with settings for running tox; see tox.readthedocs.io


・フレームワーク・ライブラリ・モジュール

React Native (Expo)：クロスプラットフォーム開発。

firebase

・デバイス
iOS向け（Expo Go / TestFlight で動作確認）。

