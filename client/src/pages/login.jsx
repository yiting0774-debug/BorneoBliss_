// import React, { useState } from 'react';
// import axios from 'axios';
// import Logo from '../assets/Logo.png';
// import Bg from '../assets/loginBackground.jpg';
// import Loading from '../components/loading';
// import { useTranslation } from 'react-i18next';

// export default function Login() {
//   const { t } = useTranslation();
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [login, setLogin] = useState(false);
//   const [remember, setRemember] = useState(false);
//   const [term, setTerm] = useState(false);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     // Input validations first
//     if (!username || !password) {
//       setError('Please enter both username and password.');
//       return;
//     }

//     if (!term) {
//       setError('You must agree to the Terms of Service.');
//       return;
//     }

//     setLoading(true);
//     setError('');

//     try {
//       const res = await axios.post('http://localhost:5174/login', {
//         username,
//         password
//       }, {
//         withCredentials: true // ✅ include cookies for session
//       });

//       if (res.data.success) {
//         // Assuming the backend response includes the user role
//         const { username, role } = res.data.user; // Get role from response

//         // Store user data in sessionStorage or localStorage
//         sessionStorage.setItem('user', JSON.stringify({ username, role }));

//         // Set the role in the state or directly handle UI based on role
//         if (role === 'admin') {
//           sessionStorage.setItem('user_role', 'admin');
//         } else {
//           sessionStorage.setItem('user_role', 'user');
//         }

//         setLogin(true);

//         if (remember) {
//           localStorage.setItem('rememberedUser', JSON.stringify({ username, role }));
//         } else {
//           localStorage.removeItem('rememberedUser');
//         }

//         setUsername('');
//         setPassword('');
//         setRemember(false);
//       } else {
//         setError(res.data.message || 'Invalid login credentials');
//       }
//     } catch (err) {
//       setError('Invalid login credentials.');
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className="relative w-screen h-screen bg-cover bg-no-repeat bg-center"
//       style={{ backgroundImage: `url(${Bg})` }}
//     >
//       <div className="flex justify-center items-center w-full h-full">
//         {loading ? (
//           <Loading />
//         ) : !login ? (
//           <div className="relative w-full max-w-lg aspect-[3/3.5] flex items-center justify-center">
//             <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-gray-300 via-white to-gray-300 shadow-inner shadow-gray-500"></div>
//             <div className="relative z-10 w-[90%] h-[90%] rounded-[2.5rem] p-8 shadow-[0_0_20px_rgba(0,0,0,0.3)] bg-white/30 backdrop-blur-[8px] border border-white/60 flex flex-col justify-center">
//               <div className="absolute inset-4 rounded-[2rem] border border-white/30 shadow-inner"></div>

//               <div className="flex justify-center">
//                 <img src={Logo} alt="Logo" className="w-16 h-16 rounded mt-4" />
//               </div>

//               <form onSubmit={handleLogin} className="flex flex-col z-20 px-6 py-6">
//                 <h3 className="text-center text-xl font-semibold mb-6">{t('welcome_back')}</h3>

//                 {error && (
//                   <div className="text-red-600 text-center mb-4">{error}</div>
//                 )}

//                 {/* Username */}
//                 <div className="flex flex-col gap-1 mb-4">
//                   <label htmlFor="txtUsername" className="text-sm font-medium">
//                     {t('username')}
//                   </label>
//                   <input
//                     type="text"
//                     id="txtUsername"
//                     placeholder="Enter username"
//                     maxLength="20"
//                     className="w-full p-2 border border-black rounded bg-white"
//                     value={username}
//                     required
//                     onChange={(e) => setUsername(e.target.value)}
//                   />
//                 </div>

//                 {/* Password */}
//                 <div className="flex flex-col gap-1 mb-4">
//                   <label htmlFor="txtPassword" className="text-sm font-medium">
//                     {t('password')}
//                   </label>
//                   <input
//                     type="password"
//                     id="txtPassword"
//                     placeholder="Enter password"
//                     maxLength="20"
//                     className="w-full p-2 border border-black rounded bg-white"
//                     value={password}
//                     required
//                     onChange={(e) => setPassword(e.target.value)}
//                   />
//                 </div>

//                 {/* Remember & Forgot */}
//                 <div className="flex justify-between items-center mb-3 text-sm">
//                   <label className="flex items-center gap-1">
//                     <input
//                       type="checkbox"
//                       checked={remember}
//                       onChange={() => setRemember(!remember)}
//                     />
//                     <span className="font-semibold">{t('remember_me')}</span>
//                   </label>
//                   <a href="/forgot" className="text-black font-semibold hover:underline">
//                     {t('forgot_password')}
//                   </a>
//                 </div>

//                 {/* Terms of Service */}
//                 <div className="text-sm mb-4">
//                   <label className="flex items-center gap-2">
//                     <input
//                       type="checkbox"
//                       checked={term}
//                       onChange={() => setTerm(!term)}
//                     />
//                     <span>
//                       {t('login_agreement')}{' '}
//                       <a href="#" className="text-black underline">
//                         {t('tos')}
//                       </a>
//                     </span>
//                   </label>
//                 </div>

//                 {/* Submit Button */}
//                 <button
//                   type="submit"
//                   className="bg-black text-white py-2 px-6 rounded hover:opacity-90 mx-auto mt-4 w-1/3 cursor-pointer"
//                   disabled={loading}
//                 >
//                   {t('login')}
//                 </button>
//               </form>
//             </div>
//           </div>
//         ) : (
//           <h2 className="text-center text-2xl font-semibold text-white">
//             {t('welcome')}, {username}!
//           </h2>
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import axios from 'axios';
import Logo from '../assets/Logo.png';
import Bg from '../assets/loginBackground.jpg';
import Loading from '../components/loading';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [login, setLogin] = useState(false);
  const [remember, setRemember] = useState(false);
  const [term, setTerm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    if (!term) {
      setError('You must agree to the Terms of Service.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await axios.post('http://localhost:5174/login', {
        username,
        password
      }, {
        withCredentials: true
      });

      if (res.data.success) {
        const user = res.data.user;
        const role = res.data.role;

        sessionStorage.setItem('user', JSON.stringify({ user, role }));
        sessionStorage.setItem('user_id', user.user_id);

        let redirectPath = sessionStorage.getItem('redirect_after_login');
        const params = new URLSearchParams(window.location.search);
        if (!redirectPath && params.get('redirect')) {
          redirectPath = params.get('redirect');
        }

        setLogin(true);

        if (remember) {
          localStorage.setItem('rememberedUser', JSON.stringify({ username, role }));
        } else {
          localStorage.removeItem('rememberedUser');
        }

        setUsername('');
        setPassword('');
        setRemember(false);

        setTimeout(() => {
          sessionStorage.removeItem('redirect_after_login');
          sessionStorage.removeItem('open_cart_after_login');

          if (redirectPath) {
            navigate(redirectPath);
          } else if (role === 'admin') {
            sessionStorage.setItem('user_role', 'admin');
            navigate('/admin/dashboard');
          } else {
            sessionStorage.setItem('user_role', 'user');
            navigate('/');
          }
        }, 3000);
      } else {
        setError(res.data.message || 'Invalid login credentials');
      }

    } catch (err) {
      setError('Invalid login credentials.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative w-screen h-screen bg-cover bg-no-repeat bg-center"
      style={{ backgroundImage: `url(${Bg})` }}
    >
      <div className="flex justify-center items-center w-full h-full">
        {loading ? (
          <Loading />
        ) : !login ? (
          <div className="relative w-full max-w-lg aspect-[3/3.5] flex items-center justify-center">
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-gray-300 via-white to-gray-300 shadow-inner shadow-gray-500"></div>
            <div className="relative z-10 w-[90%] h-[90%] rounded-[2.5rem] p-8 shadow-[0_0_20px_rgba(0,0,0,0.3)] bg-white/30 backdrop-blur-[8px] border border-white/60 flex flex-col justify-center">
              <div className="absolute inset-4 rounded-[2rem] border border-white/30 shadow-inner"></div>

              <div className="flex justify-center">
                <img src={Logo} alt="Logo" className="w-16 h-16 rounded mt-4" />
              </div>

              <form onSubmit={handleLogin} className="flex flex-col z-20 px-6 py-6">
                <h3 className="text-center text-xl font-semibold mb-6">{t('welcome_back')}</h3>

                {error && (
                  <div className="text-red-600 text-center mb-4">{error}</div>
                )}

                <div className="flex flex-col gap-1 mb-4">
                  <label htmlFor="txtUsername" className="text-sm font-medium">
                    {t('username')}
                  </label>
                  <input
                    type="text"
                    id="txtUsername"
                    placeholder="Enter username"
                    maxLength="20"
                    className="w-full p-2 border border-black rounded bg-white"
                    value={username}
                    required
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-1 mb-4">
                  <label htmlFor="txtPassword" className="text-sm font-medium">
                    {t('password')}
                  </label>
                  <input
                    type="password"
                    id="txtPassword"
                    placeholder="Enter password"
                    maxLength="20"
                    className="w-full p-2 border border-black rounded bg-white"
                    value={password}
                    required
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div className="flex justify-between items-center mb-3 text-sm">
                  <label className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={() => setRemember(!remember)}
                    />
                    <span className="font-semibold">{t('remember_me')}</span>
                  </label>
                  <a href="/forgot" className="text-black font-semibold hover:underline">
                    {t('forgot_password')}
                  </a>
                </div>

                <div className="text-sm mb-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={term}
                      onChange={() => setTerm(!term)}
                    />
                    <span>
                      {t('login_agreement')}{' '}
                      <a href="#" className="text-black underline">
                        {t('tos')}
                      </a>
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="bg-black text-white py-2 px-6 rounded hover:opacity-90 mx-auto mt-4 w-1/3 cursor-pointer"
                  disabled={loading}
                >
                  {t('login')}
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="text-center text-2xl font-semibold text-white">
            {t('welcome')}, {JSON.parse(sessionStorage.getItem('user'))?.user?.name}!
          </div>
        )}
      </div>
    </div>
  );
}