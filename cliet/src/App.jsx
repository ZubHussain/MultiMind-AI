import './App.css'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import LandigPage from './pages/LandigPage'
import DashBoard from './pages/DashBoard'
import CommunityPage from './pages/CommunityPage'
import ArticleWriter from './pages/ArticleWriter'
import BackgroundRemoval from './pages/BackgroundRemoval'
import ImageGenerator from './pages/ImageGenerator'
import BlogTitleGenerator from './pages/BlogTitleGenerator'
import ResumeReviewer from './pages/ResumeReviewer'
import CodeReviewer from './pages/CodeReviewer'
import ProtectedRoute from './components/ProtectedRoute'



function App() {

  return (
     <div>
       <Routes>
        <Route path='/' element={<LandigPage/>}/>
        <Route path='/ai' element={<ProtectedRoute><Home/></ProtectedRoute>} />
        <Route path='/ai/dashboard' element={<ProtectedRoute><DashBoard/></ProtectedRoute>} />
        <Route path='/ai/community' element={<ProtectedRoute><CommunityPage/></ProtectedRoute>} />
        <Route path='/ai/article-writer' element={<ProtectedRoute><ArticleWriter/></ProtectedRoute>} />
        <Route path='/ai/background-removal' element={<ProtectedRoute><BackgroundRemoval/></ProtectedRoute>} />
        <Route path='/ai/image-generation' element={<ProtectedRoute><ImageGenerator/></ProtectedRoute>} />
        <Route path='/ai/blog-title-generator' element={<ProtectedRoute><BlogTitleGenerator/></ProtectedRoute>} />
        <Route path='/ai/code-reviewer' element={<ProtectedRoute><CodeReviewer/></ProtectedRoute>} />
        <Route path='/ai/resume-reviewer' element={<ProtectedRoute><ResumeReviewer/></ProtectedRoute>} />
       </Routes>
    </div>
  )
}

export default App
