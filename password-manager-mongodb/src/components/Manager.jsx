import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { useRef, useState, useEffect } from 'react';
import { Bounce } from 'react-toastify/unstyled';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const passwordref = useRef();
  const [form, setForm] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setPasswordArray] = useState([])

const getpasswords= async() => {
  let req= await fetch("http://127.0.0.1:3000/")
   let passwords = await req.json();
    if (passwords) {
      setPasswordArray(passwords)
      console.log(passwords)
    }
}

  useEffect(() => {
    getpasswords();
  }, [])

  const copyText = (Text) => {
    toast('Copied to clipboard!', {
      position: "top-right",
      autoClose: 2000,
      theme: "colored",
    });
    navigator.clipboard.writeText(Text)
  }

  const savepassword = async () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
      let passwordToSave = { ...form };
      if (!form.id) {
        passwordToSave.id = uuidv4();
      }
      // Delete old password if editing
      if (form.id) {
        await fetch("http://127.0.0.1:3000/", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ id: form.id })
        });
      }
      // Save new password
      await fetch("http://127.0.0.1:3000/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(passwordToSave)
      });
      toast('Password Saved!', {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
      setForm({ site: "", username: "", password: "" });
      getpasswords(); // Fetch updated list
    } else {
      toast('Error! : Password Not Saved', {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
    }
  }

  const deletepassword = async (id) => {
    let c = confirm("Do you really want to Delete this Password?");
    if (c) {
      await fetch("http://127.0.0.1:3000/", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id })
      });
      toast('Password Deleted!', {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
      getpasswords(); // Fetch updated list
    }
  }

  const editpassword = (id) => {
    console.log("editing the password with id",id)
    setForm({...passwordArray.filter(item => item.id === id)[0],id:id})
    setPasswordArray(passwordArray.filter(item => item.id !== id))

  }

  const handalchange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        toastClassName="rounded-xl shadow-lg font-sans text-base bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400 text-white"
        bodyClassName="px-4 py-2"
        progressClassName="bg-teal-400"
      />
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100 py-8 px-2">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <h1 className='text-4xl font-extrabold text-indigo-600 text-center mb-2 font-sans'>Pass<span className='text-teal-500'>Flow</span></h1>
            <p className='text-lg text-gray-600 text-center mb-6'>Your Own Password Manager</p>
            {/* No custom eye icon, just use default browser password field */}
            <div className="flex flex-col gap-4">
              <input className="rounded-lg border border-indigo-300 py-2 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-400 font-sans text-base" type="text" name='site' id='site' placeholder='Website URL' value={form.site} onChange={handalchange} />
              <input className="rounded-lg border border-indigo-300 py-2 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-400 font-sans text-base" type="text" name='username' id='username' placeholder='Username' value={form.username} onChange={handalchange} />
              <input ref={passwordref} className="rounded-lg border border-indigo-300 py-2 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-400 font-sans text-base" type="password" name='password' id='password' placeholder='Password' value={form.password} onChange={handalchange} autoComplete="new-password" />
              <button type="button" onClick={savepassword} className='bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200 shadow-md'>
                Save Password
              </button>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className='text-2xl font-bold text-indigo-600 mb-4 font-sans'>Your Passwords</h2>
            {passwordArray.length === 0 && <div className="text-gray-500 text-center py-8">No Passwords to show</div>}
            {passwordArray.length !== 0 &&
              <div className="space-y-4">
                {passwordArray.map((item, index) => (
                  <div key={item.id} className="flex flex-col md:flex-row md:items-center justify-between bg-indigo-50 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex-1 mb-2 md:mb-0">
                      <div className="font-semibold text-indigo-700 truncate">
                        <a
                          href={item.site}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline hover:text-indigo-500 transition"
                          title={item.site}
                        >
                          {item.site}
                        </a>
                      </div>
                      <div className="text-gray-700 truncate">{item.username}</div>
                      <div className="text-gray-700 truncate">{"*".repeat(item.password.length)}</div>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => copyText(item.site)} className="bg-white border border-indigo-300 rounded-full p-2 hover:bg-indigo-100 transition" title="Copy Site">
                        <img src="copy.svg" alt="copy" className="w-5 h-5" />
                      </button>
                      <button onClick={() => copyText(item.username)} className="bg-white border border-indigo-300 rounded-full p-2 hover:bg-indigo-100 transition" title="Copy Username">
                        <img src="copy.svg" alt="copy" className="w-5 h-5" />
                      </button>
                      <button onClick={() => copyText(item.password)} className="bg-white border border-indigo-300 rounded-full p-2 hover:bg-indigo-100 transition" title="Copy Password">
                        <img src="copy.svg" alt="copy" className="w-5 h-5" />
                      </button>
                      <button onClick={() => editpassword(item.id)} className="bg-teal-500 hover:bg-teal-600 text-white rounded-full p-2 transition" title="Edit">
                        <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="#fff" /><path d="M20.71 7.04a1 1 0 0 0 0-1.41L18.37 3.3a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.84z" fill="#fff" /></svg>
                      </button>
                      <button onClick={() => deletepassword(item.id)} className="bg-red-500 hover:bg-red-600 text-white rounded-full p-2 transition" title="Delete">
                        <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="2" rx="1" fill="#fff" /><rect x="9" y="4" width="6" height="2" rx="1" fill="#fff" /><rect x="5" y="8" width="14" height="12" rx="2" fill="#fff" /><path d="M10 11v5M14 11v5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" /></svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            }
          </div>
        </div>
      </div>
    </>
  )
}

export default Manager