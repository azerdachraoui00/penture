import { Suspense, createContext, lazy, useEffect, useState } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import axios from 'axios';

import ECommerce from './pages/Dashboard/ECommerce';
import SignIn from './pages/Authentication/SignIn';
import SignUp from './pages/Authentication/SignUp';
import Loader from './common/Loader';
import routes from './routes';
import DefaultLayout from './layout/DefaultLayout';

interface UserData {
  _id : "" , 
  img : "" , 
  Fullname : "" , 
  compte : {
  } 
  isAdmin : boolean  , 
  isBlocked : boolean
}

export const UserDataContext = createContext<UserData | null>(null);

function App() {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem('accessToken');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!accessToken) {
          throw new Error('Access token not found');
        }
        const config = {
          headers: {
            'Authorization': accessToken,
          }
        };
        const response = await axios.get(`${process.env.API_URL}/getuserbutoken`, config);
console.log("setdata" , response.data)
        setUserData(response.data || null);

      } catch (error) {
        console.error('Error fetching user data:', error);
        localStorage.removeItem('accessToken');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [accessToken, navigate]);

  // If still loading, render loading spinner
  if (loading) {
    return <Loader />;
  }

  return (
    <UserDataContext.Provider value={userData}>
      <Toaster
        position="top-right"
        reverseOrder={false}
        containerClassName="overflow-auto"
      />
      <Routes>
        <Route path="/auth/signin" element={<SignIn />} />
        <Route path="/auth/signup" element={<SignUp />} />
        <Route path="/dashboard/ecommerce" element={<ECommerce />} />
        <Route element={<DefaultLayout />}>
          {routes.map((route, index) => (
            <Route
              key={index}
              path={route.path}
              element={(
                <Suspense fallback={<Loader />}>
                  <route.component />
                </Suspense>
              )}
            />
          ))}
        </Route>
        <Route path="/" element={<SignIn />} /> 
        <Route path='*' element={<SignIn/>}/>

      </Routes>
    </UserDataContext.Provider>
  );
}

export default App;
