import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout title="홈">홈 화면</MainLayout>} />
        <Route path="/transactions" element={<MainLayout title="소비 관리">소비 관리 화면</MainLayout>} />
        <Route path="/statistics" element={<MainLayout title="소비 분석">소비 분석 화면</MainLayout>} />
        <Route path="/ai-analysis" element={<MainLayout title="AI 분석">AI 분석 화면</MainLayout>} />
        <Route path="/budget" element={<MainLayout title="예산 관리">예산 관리 화면</MainLayout>} />
        <Route path="/living-expenses" element={<MainLayout title="자취 생활비">자취 생활비 화면</MainLayout>} />
        <Route path="/savings" element={<MainLayout title="저축 목표">저축 목표 화면</MainLayout>} />
        <Route path="/settings" element={<MainLayout title="설정">설정 화면</MainLayout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;