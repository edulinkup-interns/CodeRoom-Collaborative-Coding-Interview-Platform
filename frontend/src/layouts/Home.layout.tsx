import Home from '@/page/Home.page';
import { Outlet, Route } from 'react-router-dom';
import LoginPage from '../page/Login.page';

export default function HomeLayout() {
  return (
    <div>
      <main >
        {/* <Outlet /> Matched route page renders here */}
        <Home />
       
      </main>
    </div>
  );
}
