/* Firebase 웹 앱 설정 (coach-pro). 이 값은 공개돼도 되는 식별 정보이고, 실제 보호는 firestore.rules가 한다. */
window.COACH_FIREBASE = {
  apiKey: "AIzaSyBayv1h5K-eI37PjIJB33oZEXoc0yXBTWs",
  authDomain: (/^coach-pro-fd68f\.(web\.app|firebaseapp\.com)$/.test(location.hostname) ? location.hostname : "coach-pro-fd68f.web.app"),
  projectId: "coach-pro-fd68f",
  storageBucket: "coach-pro-fd68f.firebasestorage.app",
  messagingSenderId: "264065515277",
  appId: "1:264065515277:web:d90fa10ae067525988ba44"
};
