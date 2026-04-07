/* ===========================
   EZS — Firebase Configuration
   =========================== */

// TODO: Firebase 프로젝트 생성 후 아래 값을 실제 값으로 교체하세요.
// Firebase Console → 프로젝트 설정 → 일반 → 웹 앱 추가(</>)에서 복사

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Firebase 초기화
firebase.initializeApp(firebaseConfig);

// Firestore
const db = firebase.firestore();

// Auth
const auth = firebase.auth();

// Storage (조건부 초기화 — 모든 페이지에서 필요하지 않을 수 있음)
let storage = null;
if (typeof firebase.storage === 'function') {
    storage = firebase.storage();
}
