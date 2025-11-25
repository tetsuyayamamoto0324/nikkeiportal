// lib/store.ts
import { configureStore, createSlice } from "@reduxjs/toolkit";

// ① 画面全体で共有したい「UI用の状態」を用意する
const uiSlice = createSlice({
  name: "ui", // この状態グループの名前（なんでもOK）
  initialState: {
    navTitle: "トップニュース", // ヘッダーに出すタイトル（あとで使う）
  },
  reducers: {
    // navTitle を書き換えるための「関数（アクション）」定義
    setNavTitle: (state, action) => {
      state.navTitle = action.payload;
    },
  },
});

// ② コンポーネント側から使うために export しておく
export const { setNavTitle } = uiSlice.actions;

// ③ Redux の「store 本体」を作る
export const store = configureStore({
  reducer: {
    ui: uiSlice.reducer, // ui という名前で uiSlice を登録
  },
});

// ④ TypeScript 用の型（後で useSelector/useDispatch で使う）
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
